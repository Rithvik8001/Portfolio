// Static copy for the /rithix page. Shared by the HTML page, /rithix.md and
// the chat UI's quick questions. Keep ids stable: they are analytics keys.
export const RITHIX_INTRO: readonly string[] = [
  "Rithix is the AI assistant on Rithvik Pallamreddy's portfolio. It answers questions about Rithvik's work experience, education, projects, skills, interests and availability for full stack engineering roles.",
  "Its answers come only from the facts on this site, so it won't invent details or answer unrelated questions. For the full picture, the home and about pages cover the same ground.",
];

export const RITHIX_EXAMPLE_QUESTIONS = [
  { id: "technologies", text: "What technologies do you work with?" },
  { id: "projects", text: "Tell me about your recent projects" },
  { id: "contact", text: "How can I contact you for work?" },
  { id: "experience", text: "Where do you work right now?" },
  { id: "education", text: "What did you study?" },
] as const;

/** The subset shown as quick-reply buttons in the chat UI. */
export const RITHIX_QUICK_QUESTIONS = RITHIX_EXAMPLE_QUESTIONS.slice(0, 3);
