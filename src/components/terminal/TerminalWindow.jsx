import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import TerminalOutput from "./TerminalOutput";
import TerminalPrompt from "./TerminalPrompt";
import QuickCommands from "./QuickCommands";
import { useTerminal } from "./useTerminal";

// variant: "modal" (desktop, floating draggable window) or "page" (mobile,
// full-height route). Both share the exact same engine — only the chrome
// (rounded corners / border / close behavior) adapts.
const TerminalWindow = ({ variant = "modal", onClose }) => {
  const navigate = useNavigate();
  const handleClose = onClose || (() => navigate("/"));

  const { input, setInput, output, cwd, runCommand, navigateHistory, autocomplete, clearOutput, outputEndRef } =
    useTerminal({ onClose: handleClose });

  const inputRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const focusInput = () => inputRef.current?.focus({ preventScroll: true });

  useEffect(() => {
    focusInput();
  }, []);

  const handleSubmit = () => {
    runCommand(input);
    setInput("");
  };

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      onClick={focusInput}
      className={`flex flex-col bg-black-100 overflow-hidden ${
        variant === "modal"
          ? "rounded-xl border border-white/10 shadow-2xl shadow-black/60 w-full h-full"
          : "w-full h-full"
      }`}
    >
      {/* Title bar — also the react-draggable handle in modal variant */}
      <div className="modal-header flex items-center gap-3 px-4 py-3 bg-black-200 border-b border-white/10 shrink-0 cursor-move">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={variant === "modal" ? "Close terminal" : "Back to portfolio"}
            onClick={(e) => {
              e.stopPropagation();
              handleClose();
            }}
            className="relative after:absolute after:-inset-3 w-3 h-3 rounded-full bg-[#ff5f57] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          />
          <span aria-hidden="true" className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <span aria-hidden="true" className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        <p className="flex-1 text-center text-secondary text-[13px] font-mono truncate">
          mouad@portfolio — ~{cwd === "~" ? "" : `/${cwd}`}
        </p>
        {variant === "page" ? (
          <button type="button" className="text-sm text-white-100 px-2 py-1" onClick={handleClose}>Exit</button>
        ) : <div className="w-[52px]" aria-hidden="true" />}
      </div>

      {/* Output */}
      <div
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
        className="terminal-scroll flex-1 overflow-y-auto overflow-x-hidden px-4 py-4 font-mono text-[13px] sm:text-[14px]"
      >
        <TerminalOutput entries={output} />
        <div ref={outputEndRef} />
      </div>

      <QuickCommands onRun={runCommand} />

      <div className="px-4 py-3 border-t border-white/10 font-mono text-[13px] sm:text-[14px] shrink-0">
        <TerminalPrompt
          input={input}
          cwd={cwd}
          onChange={setInput}
          onSubmit={handleSubmit}
          onHistoryUp={() => navigateHistory("up")}
          onHistoryDown={() => navigateHistory("down")}
          onTabComplete={autocomplete}
          onClear={clearOutput}
          onEscape={() => setInput("")}
          inputRef={inputRef}
        />
      </div>
    </motion.div>
  );
};

export default TerminalWindow;
