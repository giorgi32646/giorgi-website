import { Seo } from "../components/Seo";
import { pageByPath } from "../../lib/seo";
import { CaseStudiesSection } from "../components/CaseStudiesSection";

export function CaseStudiesPage() {
  return (
    <div style={{ paddingTop: "72px" }}>
      <Seo page={pageByPath("/case-studies")!} />
      <CaseStudiesSection asPageTitle />
    </div>
  );
}
