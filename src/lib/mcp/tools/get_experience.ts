import { defineTool } from "@lovable.dev/mcp-js";
import { about } from "@/content/about";
import { localize } from "@/i18n/text";
import { readOnly, reply } from "../reply";

const experience = localize(about.experience.jobs, "en").map((job) => ({
  role: job.role,
  company: job.company,
  period: job.period,
  highlights: job.points,
}));

export default defineTool({
  name: "get_experience",
  title: "Get experience",
  description:
    "Return Sebastián's professional experience timeline with role, company and highlights.",
  inputSchema: {},
  annotations: readOnly,
  handler: () => reply({ experience }),
});
