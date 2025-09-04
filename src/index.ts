import { RootElement, stringifyMDX } from "@sitepins/mdx-parser";

const input = {
  type: "root",
  children: [
    {
      children: [
        {
          type: "text",
          text: "“We’re bullish on AI Mode. It’s already the most-used answer engine worldwide, and we don’t see that changing anytime soon. Generative answers in a conversational interface represent a fundamentally better method of information r",
          italic: true,
        },
      ],
      type: "p",
    },
  ],
} as RootElement;

(function () {
  const output = stringifyMDX(
    input,
    {
      label: "rich text",
      name: "templates",
      type: "rich-text",
    },
    (s) => s
  );
  console.log(JSON.stringify(output, null, 2));
})();
