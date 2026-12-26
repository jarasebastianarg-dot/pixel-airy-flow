import { defineTool } from "@lovable.dev/mcp-js";
import { absoluteUrl } from "@/lib/seo";
import { services } from "@/lib/services";
import { readOnly, reply } from "../reply";

const capabilities = services.map((s) => ({
  title: s.en.name,
  description: s.en.intro,
  includes: s.en.deliverables,
  price: { from: s.fixedPrice !== false, ...s.en.price },
  tools: s.tools,
  url: absoluteUrl(`/services/${s.slug}`),
}));

export default defineTool({
  name: "list_capabilities",
  title: "List capabilities",
  description: "List the services Sebastián offers, with what they include, price and timing.",
  inputSchema: {},
  annotations: readOnly,
  handler: () => reply({ capabilities }),
});
