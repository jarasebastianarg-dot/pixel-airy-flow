import { defineTool } from "@lovable.dev/mcp-js";
import { projects } from "../projects";
import { readOnly, reply } from "../reply";

export default defineTool({
  name: "list_projects",
  title: "List projects",
  description: "List Sebastián's portfolio projects with client, role, contribution and result.",
  inputSchema: {},
  annotations: readOnly,
  handler: () => reply({ projects }),
});
