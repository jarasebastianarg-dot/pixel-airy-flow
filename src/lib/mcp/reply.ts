/** Answer of a tool: the same data as text and as structured content */
export const reply = <T extends Record<string, unknown>>(data: T) => ({
  content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }],
  structuredContent: data,
});

export const readOnly = { readOnlyHint: true, idempotentHint: true, openWorldHint: false };
