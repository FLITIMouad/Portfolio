import React from "react";

const TerminalPrompt = ({
  input,
  cwd,
  onChange,
  onSubmit,
  onHistoryUp,
  onHistoryDown,
  onTabComplete,
  onClear,
  onEscape,
  inputRef,
}) => {
  const handleKeyDown = (e) => {
    switch (e.key) {
      case "Enter":
        e.preventDefault();
        onSubmit();
        break;
      case "ArrowUp":
        e.preventDefault();
        onHistoryUp();
        break;
      case "ArrowDown":
        e.preventDefault();
        onHistoryDown();
        break;
      case "Tab":
        if (e.shiftKey || !input.trim()) return;
        e.preventDefault();
        onTabComplete();
        break;
      case "Escape":
        // Empty input: let Escape bubble so the modal's own close-on-Escape
        // handles it. Non-empty input: just clear the line, like a shell.
        if (input) {
          e.preventDefault();
          e.stopPropagation();
          onEscape();
        }
        break;
      case "l":
      case "L":
        if (e.ctrlKey) {
          e.preventDefault();
          onClear();
        }
        break;
      default:
        break;
    }
  };

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-emerald-400 shrink-0">mouad@portfolio</span>
      <span className="text-secondary shrink-0">:~{cwd === "~" ? "" : `/${cwd}`}$</span>
      <input
        ref={inputRef}
        type="text"
        value={input}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        autoComplete="off"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck="false"
        aria-label="Terminal command input"
        className="flex-1 min-w-[80px] bg-transparent outline-none border-none text-white-100 font-mono caret-[#915EFF]"
      />
    </div>
  );
};

export default TerminalPrompt;
