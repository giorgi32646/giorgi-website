import { useEffect, useRef } from "react";

interface Streak {
  x: number;
  y: number;
  z: number;
  color: string;
  width: number;
}

interface Drop {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
}

const STREAK_COLORS = ["#f4ecff", "#f4ecff", "#ffd9b0", "#d36cf2", "#b555c6", "#5b63ff", "#ff4a6e"];
const ROAD_HALF = 4;
const CAMERA_HEIGHT = 1.1;
const FAR_Z = 90;

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

export interface DriveTelemetry {
  speed: number;
}

export function NightDriveCanvas({ onTelemetry }: { onTelemetry?: (t: DriveTelemetry) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const telemetryRef = useRef(onTelemetry);
  telemetryRef.current = onTelemetry;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);

    let w = 0;
    let h = 0;
    let horizon = 0;
    let focal = 0;
    let vpBase = 0;
    let vp = 0;
    let steerTarget = 0;
    let steer = 0;
    let speed = 1;
    let targetBoost = 0;
    let travel = 0;
    let lastScroll = window.scrollY;
    let raf = 0;
    let last = performance.now();
    let visible = true;
    let telemetryTick = 0;
    const skyline = document.createElement("canvas");

    const streaks: Streak[] = [];
    const drops: Drop[] = [];

    const spawnStreak = (s?: Streak, far = false): Streak => {
      const side = Math.random() < 0.5 ? -1 : 1;
      const item = s ?? ({} as Streak);
      item.x = side * rand(ROAD_HALF + 0.5, ROAD_HALF + 7);
      item.y = rand(-4.5, CAMERA_HEIGHT - 0.3);
      item.z = far ? rand(FAR_Z * 0.6, FAR_Z) : rand(2, FAR_Z);
      item.color = pick(STREAK_COLORS);
      item.width = rand(0.4, 1.4);
      return item;
    };

    const spawnDrop = (d?: Drop): Drop => {
      const item = d ?? ({} as Drop);
      item.x = rand(-0.2 * w, w * 1.1);
      item.y = rand(-h, 0);
      item.len = rand(8, 22);
      item.speed = rand(700, 1200);
      item.alpha = rand(0.04, 0.16);
      return item;
    };

    const buildSkyline = () => {
      skyline.width = Math.max(1, Math.floor(w * dpr));
      skyline.height = Math.max(1, Math.floor(horizon * dpr));
      const s = skyline.getContext("2d");
      if (!s) return;
      s.setTransform(dpr, 0, 0, dpr, 0, 0);
      s.clearRect(0, 0, w, horizon);

      let x = -20;
      while (x < w + 20) {
        const bw = rand(18, 70);
        const dist = Math.abs(x + bw / 2 - vpBase) / w;
        const canyon = Math.min(1, dist * 1.9);
        const bh = horizon * (0.08 + canyon * 0.75) * rand(0.55, 1.15);
        const top = horizon - bh;
        const shade = 10 + Math.floor(rand(0, 10));
        s.fillStyle = `rgb(${shade + 6},${shade},${shade + 28})`;
        s.fillRect(x, top, bw, bh + 2);

        const winColor = pick(["224,112,255", "91,99,255", "255,220,250", "98,214,255"]);
        for (let wy = top + 6; wy < horizon - 4; wy += rand(5, 9)) {
          for (let wx = x + 3; wx < x + bw - 3; wx += rand(4, 7)) {
            if (Math.random() < 0.28) {
              s.fillStyle = `rgba(${winColor},${rand(0.08, 0.4).toFixed(2)})`;
              s.fillRect(wx, wy, 2, 2);
            }
          }
        }

        if (Math.random() < 0.1 && bh > horizon * 0.25) {
          const sign = pick(["#e070ff", "#ff4a6e", "#62d6ff", "#5b63ff", "#ff5fb0"]);
          const vertical = Math.random() < 0.5;
          const sw = vertical ? rand(4, 7) : rand(bw * 0.4, bw * 0.85);
          const sh = vertical ? rand(bh * 0.2, bh * 0.45) : rand(6, 10);
          const sx = x + rand(2, Math.max(3, bw - sw - 2));
          const sy = top + rand(6, bh * 0.4);
          s.save();
          s.shadowColor = sign;
          s.shadowBlur = 8;
          s.fillStyle = sign;
          s.globalAlpha = 0.55;
          s.fillRect(sx, sy, sw, sh);
          s.restore();
        }
        x += bw + rand(0, 6);
      }

      const haze = s.createLinearGradient(0, horizon * 0.55, 0, horizon);
      haze.addColorStop(0, "rgba(120,50,170,0)");
      haze.addColorStop(1, "rgba(120,60,170,0.22)");
      s.fillStyle = haze;
      s.fillRect(0, 0, w, horizon);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      horizon = isMobile ? h * 0.32 : h * 0.5;
      focal = h * 0.95;
      vpBase = isMobile ? w * 0.5 : w * 0.64;
      vp = vpBase;
      buildSkyline();
      drops.length = 0;
      const dropCount = isMobile ? 70 : 160;
      for (let i = 0; i < dropCount; i++) {
        const d = spawnDrop();
        d.y = rand(0, h);
        drops.push(d);
      }
    };

    const project = (x: number, y: number, z: number) => ({
      x: vp + (x / z) * focal,
      y: horizon + (y / z) * focal,
    });

    const drawSky = () => {
      const sky = ctx.createLinearGradient(0, 0, 0, horizon);
      sky.addColorStop(0, "#05031a");
      sky.addColorStop(0.5, "#120a2c");
      sky.addColorStop(0.88, "#2c1650");
      sky.addColorStop(1, "#4a2370");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, horizon + 1);

      const glow = ctx.createRadialGradient(vp, horizon, 0, vp, horizon, w * 0.55);
      glow.addColorStop(0, "rgba(230,150,255,0.3)");
      glow.addColorStop(0.25, "rgba(181,85,198,0.12)");
      glow.addColorStop(1, "rgba(63,70,220,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
    };

    const drawRoad = () => {
      const ground = ctx.createLinearGradient(0, horizon, 0, h);
      ground.addColorStop(0, "#1a0e34");
      ground.addColorStop(0.25, "#120a2c");
      ground.addColorStop(1, "#07051a");
      ctx.fillStyle = ground;
      ctx.fillRect(0, horizon, w, h - horizon);

      // Wet-asphalt reflection of the skyline
      ctx.save();
      ctx.globalAlpha = 0.14;
      ctx.globalCompositeOperation = "lighter";
      ctx.translate(vp - vpBase, horizon);
      ctx.scale(1, -0.55);
      ctx.drawImage(skyline, 0, 0, skyline.width, skyline.height, 0, -horizon, w, horizon);
      ctx.restore();

      const near = 0.9;
      const l1 = project(-ROAD_HALF, CAMERA_HEIGHT, FAR_Z);
      const l2 = project(-ROAD_HALF, CAMERA_HEIGHT, near);
      const r1 = project(ROAD_HALF, CAMERA_HEIGHT, FAR_Z);
      const r2 = project(ROAD_HALF, CAMERA_HEIGHT, near);

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (const [a, b, color] of [
        [l1, l2, "181,85,198"],
        [r1, r2, "91,99,255"],
      ] as const) {
        ctx.strokeStyle = `rgba(${color},0.06)`;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.strokeStyle = `rgba(${color},0.35)`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      const dashSpacing = 7;
      const dashLen = 2.6;
      const offset = travel % dashSpacing;
      ctx.fillStyle = "rgba(240,225,255,0.3)";
      for (const lane of [-ROAD_HALF / 3, ROAD_HALF / 3]) {
        for (let z = dashSpacing - offset; z < FAR_Z; z += dashSpacing) {
          const z0 = Math.max(near, z);
          const z1 = z + dashLen;
          const a = project(lane - 0.06, CAMERA_HEIGHT, z0);
          const b = project(lane + 0.06, CAMERA_HEIGHT, z0);
          const c = project(lane + 0.06, CAMERA_HEIGHT, z1);
          const d = project(lane - 0.06, CAMERA_HEIGHT, z1);
          ctx.globalAlpha = Math.max(0, 1 - z / FAR_Z);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.lineTo(c.x, c.y);
          ctx.lineTo(d.x, d.y);
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      // Twin light trails from the car, reflected on the road
      for (const lane of [-0.42, 0.42]) {
        const top = project(lane, CAMERA_HEIGHT, 22);
        const bottom = project(lane, CAMERA_HEIGHT, 1.9);
        const beam = ctx.createLinearGradient(0, bottom.y, 0, top.y);
        beam.addColorStop(0, "rgba(255,190,255,1)");
        beam.addColorStop(0.35, "rgba(224,112,255,0.7)");
        beam.addColorStop(1, "rgba(181,85,198,0)");
        ctx.strokeStyle = beam;
        ctx.lineCap = "round";
        for (const [lw, alpha] of [[60, 0.08], [22, 0.25], [5, 0.75]] as const) {
          ctx.globalAlpha = alpha;
          ctx.lineWidth = lw;
          ctx.beginPath();
          ctx.moveTo(bottom.x, bottom.y + 20);
          ctx.lineTo(top.x, top.y);
          ctx.stroke();
        }
      }
      ctx.restore();
    };

    const drawStreaks = (dt: number) => {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      const move = speed * 38 * dt;
      const tail = 3 + speed * 4;
      for (const s of streaks) {
        s.z -= move;
        if (s.z < 0.6) spawnStreak(s, true);
        const head = project(s.x, s.y, s.z);
        const back = project(s.x, s.y, s.z + tail);
        const fade = Math.min(1, (1 - s.z / FAR_Z) * 1.4);
        const lw = Math.min(9, (s.width * 6) / s.z + 0.4);
        ctx.strokeStyle = s.color;
        ctx.globalAlpha = fade * 0.1;
        ctx.lineWidth = lw * 3.5;
        ctx.beginPath();
        ctx.moveTo(back.x, back.y);
        ctx.lineTo(head.x, head.y);
        ctx.stroke();
        ctx.globalAlpha = fade * 0.7;
        ctx.lineWidth = lw;
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawRain = (dt: number) => {
      ctx.save();
      ctx.strokeStyle = "#cfc8e2";
      ctx.lineWidth = 1;
      const slant = 0.18 + speed * 0.05;
      for (const d of drops) {
        d.y += d.speed * dt;
        d.x -= d.speed * dt * slant;
        if (d.y > h || d.x < -40) spawnDrop(d);
        ctx.globalAlpha = d.alpha;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + d.len * slant, d.y - d.len);
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawVignette = () => {
      const v = ctx.createRadialGradient(vp, h * 0.55, h * 0.2, vp, h * 0.55, Math.max(w, h) * 0.85);
      v.addColorStop(0, "rgba(0,0,0,0)");
      v.addColorStop(1, "rgba(4,2,16,0.75)");
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, w, h);
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const scrollY = window.scrollY;
      const scrollDelta = Math.abs(scrollY - lastScroll);
      lastScroll = scrollY;
      targetBoost = Math.min(3, targetBoost * 0.92 + scrollDelta * 0.02);
      speed += (1 + targetBoost - speed) * Math.min(1, dt * 3);
      steer += (steerTarget - steer) * Math.min(1, dt * 2.5);
      vp = vpBase + steer * w * 0.06;
      travel += speed * 38 * dt;

      ctx.clearRect(0, 0, w, h);
      drawSky();
      ctx.drawImage(skyline, 0, 0, skyline.width, skyline.height, vp - vpBase, 0, w, horizon);
      drawRoad();
      drawStreaks(dt);
      drawRain(dt);
      drawVignette();

      telemetryTick += dt;
      if (telemetryRef.current && telemetryTick > 0.08) {
        telemetryTick = 0;
        telemetryRef.current({ speed });
      }

      if (visible && !reduced) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    resize();
    const streakCount = isMobile ? 110 : 240;
    for (let i = 0; i < streakCount; i++) streaks.push(spawnStreak());

    const onMouse = (e: MouseEvent) => {
      steerTarget = (e.clientX / window.innerWidth - 0.5) * 2;
    };
    const onVisibility = () => {
      visible = document.visibilityState === "visible";
      if (visible && !reduced) start();
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && document.visibilityState === "visible";
      if (visible && !reduced) start();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) frame(performance.now());
    });
    ro.observe(canvas);

    window.addEventListener("mousemove", onMouse, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    if (reduced) frame(performance.now());
    else start();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("mousemove", onMouse);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" />;
}
