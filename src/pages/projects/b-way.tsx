import { StandardCasePage } from "@/components/case/StandardCasePage";
import { bWay } from "@/content/cases/b-way";

export function BWayProject() {
  return <StandardCasePage slug="b-way" content={bWay} service="packaging-design" />;
}
