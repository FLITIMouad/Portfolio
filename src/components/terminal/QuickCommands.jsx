import React from "react";

const QUICK_COMMANDS = [
  { label: "About", command: "about" },
  { label: "Experience", command: "experience" },
  { label: "Skills", command: "skills" },
  { label: "Projects", command: "projects" },
  { label: "Contact", command: "contact" },
];

// Recruiter-friendly shortcut buttons. They call the exact same runCommand
// used by typed input — no separate/duplicated command logic.
const QuickCommands = ({ onRun }) => (
  <div className="flex flex-wrap gap-2 px-4 py-2 border-t border-white/10 bg-black-200/60 shrink-0">
    {QUICK_COMMANDS.map((q) => (
      <button
        key={q.command}
        type="button"
        onClick={() => onRun(q.command)}
        className="text-[12px] font-mono px-3 py-1.5 rounded-full border border-white/10 text-secondary
          hover:text-white hover:border-[#915EFF]/60 hover:bg-[#915EFF]/10 transition-colors
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF] focus-visible:ring-offset-2 focus-visible:ring-offset-black-100"
      >
        {q.label}
      </button>
    ))}
  </div>
);

export default QuickCommands;
