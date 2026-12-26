import { defineTool } from "@lovable.dev/mcp-js";
import { about } from "@/content/about";
import { localize } from "@/i18n/text";
import { EMAIL, LINKEDIN, PERSON_NAME, SITE_URL, personSchema } from "@/lib/seo";
import { readOnly, reply } from "../reply";

const c = localize(about, "en");
const profile = {
  name: PERSON_NAME,
  title: personSchema.jobTitle,
  location: "Buenos Aires, Argentina (remote)",
  bio: personSchema.description,
  facts: c.facts,
  focus: c.skills.list,
  education: c.education.list,
  links: { site: SITE_URL, linkedin: LINKEDIN, email: EMAIL },
};

export default defineTool({
  name: "get_profile",
  title: "Get profile",
  description: "Return Sebastián Jara's public bio, role, location, skills and education.",
  inputSchema: {},
  annotations: readOnly,
  handler: () => reply(profile),
});
