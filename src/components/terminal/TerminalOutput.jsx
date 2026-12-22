import React from "react";

const VARIANT_CLASS = {
  default: "text-white-100",
  heading: "text-white font-bold text-[15px]",
  muted: "text-secondary",
  error: "text-red-400",
  success: "text-emerald-400",
  accent: "text-[#c4b0ff]",
};

const LINK_CLASS =
  "text-[#c4b0ff] underline decoration-dotted underline-offset-4 hover:text-white transition-colors " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF] rounded-sm";

const OutputLine = ({ line }) => {
  const base = `whitespace-pre-wrap break-words leading-relaxed ${VARIANT_CLASS[line.variant] || VARIANT_CLASS.default}`;

  if (line.href) {
    return (
      <a
        href={line.href}
        {...(line.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(line.download ? { download: true } : {})}
        className={`${base} ${LINK_CLASS} inline-block`}
      >
        {line.text}
      </a>
    );
  }

  return <div className={base}>{line.text}</div>;
};

const TerminalEntry = ({ entry }) => (
  <div className="mb-3 last:mb-0">
    {entry.prompt && (
      <div className="flex flex-wrap gap-2">
        <span className="text-emerald-400">mouad@portfolio</span>
        <span className="text-secondary">:~$</span>
        <span className="text-white-100 break-all">{entry.command}</span>
      </div>
    )}
    <div className={entry.prompt ? "mt-1" : ""}>
      {entry.lines.map((line, i) => (
        <OutputLine key={i} line={line} />
      ))}
    </div>
  </div>
);

const TerminalOutput = React.memo(({ entries }) => (
  <>
    {entries.map((entry) => (
      <TerminalEntry key={entry.id} entry={entry} />
    ))}
  </>
));
TerminalOutput.displayName = "TerminalOutput";

export default TerminalOutput;
