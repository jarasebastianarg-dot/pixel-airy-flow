import { StandardCasePage } from "@/components/case/StandardCasePage";
import { elevateLocal } from "@/content/cases/elevate-local";

export function ElevateLocalProject() {
  return (
    <StandardCasePage
      slug="elevate-local"
      content={elevateLocal}
      service="brand-identity"
      // The frame of the video has small labels on its edges: this leaves them out
      coverClassName="max-h-[660px] md:scale-[1.06]"
    />
  );
}
