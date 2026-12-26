import { defineTool } from "@lovable.dev/mcp-js";
import { readOnly, reply } from "../reply";

const stack = [
  {
    group: "Design & UX",
    tools: [
      "Photoshop",
      "Illustrator",
      "InDesign",
      "After Effects",
      "Figma",
      "Canva",
      "Claude Design",
    ],
  },
  {
    group: "Build & Code",
    tools: ["Shopify", "Shopify Liquid", "HTML/CSS", "Webflow"],
  },
  {
    group: "Scale & Automate",
    tools: ["HubSpot", "Email Automation", "Make"],
  },
  {
    group: "AI Models",
    tools: ["Claude", "Claude Co-Work", "Gemini"],
  },
];

export default defineTool({
  name: "get_stack",
  title: "Get tech stack",
  description: "Return the tools and technologies Sebastián works with, grouped by discipline.",
  inputSchema: {},
  annotations: readOnly,
  handler: () => reply({ stack }),
});
