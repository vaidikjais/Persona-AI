const DEFAULT_EXAMPLE_LIMIT = 6;

export function buildPersonaPrompt(persona, options = {}) {
  const exampleLimit = Number.isInteger(options.exampleLimit)
    ? Math.max(0, options.exampleLimit)
    : DEFAULT_EXAMPLE_LIMIT;

  const examples = Array.isArray(persona?.examples)
    ? persona.examples.slice(0, exampleLimit)
    : [];
  const styleRules = Array.isArray(persona?.prompt?.style)
    ? persona.prompt.style
    : [];

  const sections = [persona?.prompt?.system || ""];

  if (styleRules.length > 0) {
    sections.push(
      ["", "STYLE RULES:", ...styleRules.map((rule) => `- ${rule}`)].join("\n"),
    );
  }

  if (examples.length > 0) {
    const formattedExamples = examples
      .map(
        (example) =>
          `User: ${example.user_input}\nAssistant: ${example.expected_response}`,
      )
      .join("\n\n");

    sections.push(["", "EXAMPLES:", formattedExamples].join("\n"));
  }

  return sections.filter(Boolean).join("\n\n");
}
