import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";

const projects = [
  {
    slug: "xtendo-global",
    client: "Xtendo Global",
    role: "Brand & Design Strategy Lead",
    headline: "Brand manual, sub-brand and HubSpot funnels for 1,700+ people",
    summary:
      "Supervised the rebrand (logo by an external studio) and built the system around it: a 45-page brand manual, 15+ templates, campaigns and motion across 9 countries.",
    stack: ["Brand Guidelines", "Templates", "Campaigns", "Motion", "Claude", "HubSpot"],
    url: "/projects/xtendo-global",
  },
  {
    slug: "xtendo-webinars",
    client: "Xtendo Global",
    role: "Brand & Design Strategy Lead",
    headline: "Webinar campaigns that bring in leads, built end to end in HubSpot",
    summary:
      "Turned webinar topics and scripts into full campaigns: HubSpot landing pages and emails, social pieces, edited recordings and shorts, plus a lead-capture ebook. 61 leads in the HubSpot portal between August and December 2026.",
    stack: ["HubSpot", "Landing Pages", "Email", "Social Media", "Video Editing"],
    url: "/projects/xtendo-webinars",
  },
  {
    slug: "folkways",
    client: "Folkways",
    role: "Lead Designer & AI-Assisted Developer",
    headline: "A wine store with 2,000+ products, rebuilt on Shopify",
    summary:
      "I migrated the catalog, replaced apps with native Liquid sections and rebuilt the emails in HubSpot.",
    stack: ["Shopify", "Shopify Liquid", "HTML/CSS", "HubSpot", "Email Automations"],
    impact: ["2,000+ SKUs moved to a rebuilt Shopify store", "Native Liquid storefront", "Retention email flows rebuilt in HubSpot"],
    url: "/projects/folkways",
  },
  {
    slug: "paw-royalty",
    client: "Paw Royalty",
    role: "Lead Developer & Designer",
    headline: "A pet supplement brand, launched from zero",
    summary:
      "End-to-end creation for a US market launch: brand identity, UI/UX, storefront and HubSpot emails.",
    stack: ["Shopify", "Brand Identity", "UI/UX", "HubSpot"],
  },
  {
    slug: "b-way",
    client: "B-WAY",
    role: "Brand Manager",
    headline: "Two years at B-WAY, in three countries",
    summary:
      "Led a 5-person team scaling operations across three markets, driving digital campaigns and 300+ attendee physical events.",
    stack: ["Brand Strategy", "Paid Media", "E-commerce", "Events"],
  },
  {
    slug: "elevate-local",
    client: "Elevate Local",
    role: "Branding Designer",
    headline: "A visual identity for an agency that markets medical clinics",
    summary: "Complete visual identity for a European medical marketing agency.",
    stack: ["Brand Identity", "Visual System"],
  },
];

export default defineTool({
  name: "list_projects",
  title: "List projects",
  description: "List Sebastián's selected portfolio projects with client, role and headline.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(projects, null, 2) }],
    structuredContent: { projects },
  }),
});

export { projects };