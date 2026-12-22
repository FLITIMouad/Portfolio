import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { parseInput, suggest } from "./commandParser";
import { commandRegistry, resolveCommand, commandNames, visibleCommandNames } from "./commandRegistry";
import { projectSlugs, sectionAnchors } from "./terminalData";

const MAX_OUTPUT_ENTRIES = 200;
const HISTORY_STORAGE_KEY = "terminal_history_v1";
const BOOTED_STORAGE_KEY = "terminal_booted_v1";

let uid = 0;
const nextId = () => `t${Date.now()}_${uid++}`;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function loadHistory() {
  try {
    const raw = sessionStorage.getItem(HISTORY_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveHistory(history) {
  try {
    sessionStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history.slice(-50)));
  } catch {
    // sessionStorage unavailable (private mode, etc.) — history just won't persist.
  }
}

function welcomeLines() {
  return [
    { text: "Welcome to my interactive portfolio terminal.", variant: "accent" },
    { text: 'Type "help" to explore.' },
  ];
}

const initialState = {
  input: "",
  output: [],
  commandHistory: loadHistory(),
  historyIndex: null,
  cwd: "~",
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_INPUT":
      return { ...state, input: action.value, historyIndex: null };
    case "APPEND_OUTPUT": {
      const next = [...state.output, action.entry];
      return {
        ...state,
        output: next.length > MAX_OUTPUT_ENTRIES ? next.slice(next.length - MAX_OUTPUT_ENTRIES) : next,
      };
    }
    case "CLEAR_OUTPUT":
      return { ...state, output: [] };
    case "PUSH_COMMAND_HISTORY":
      return { ...state, commandHistory: [...state.commandHistory, action.command], historyIndex: null };
    case "HISTORY_NAV":
      return { ...state, input: action.value, historyIndex: action.index };
    case "SET_CWD":
      return { ...state, cwd: action.cwd };
    default:
      return state;
  }
}

export function useTerminal({ onClose } = {}) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const navigate = useNavigate();
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const outputEndRef = useRef(null);
  const bootRanRef = useRef(false);

  const [booted, setBooted] = useState(() => {
    try {
      return sessionStorage.getItem(BOOTED_STORAGE_KEY) === "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    saveHistory(state.commandHistory);
  }, [state.commandHistory]);

  const markBooted = useCallback(() => {
    setBooted(true);
    try {
      sessionStorage.setItem(BOOTED_STORAGE_KEY, "1");
    } catch {
      // ignore
    }
  }, []);

  const appendEntry = useCallback((entry) => dispatch({ type: "APPEND_OUTPUT", entry }), []);

  const openSection = useCallback(
    (anchorId) => {
      onClose?.();
      const scroll = () => {
        document.getElementById(anchorId)?.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
      };
      if (location.pathname === "/") {
        requestAnimationFrame(scroll);
      } else {
        navigate("/");
        setTimeout(scroll, 150);
      }
    },
    [navigate, location.pathname, onClose, reduceMotion]
  );

  const ctx = useMemo(
    () => ({
      registry: commandRegistry,
      commandHistory: state.commandHistory,
      cwd: state.cwd,
      setCwd: (cwd) => dispatch({ type: "SET_CWD", cwd }),
      openSection,
    }),
    [state.commandHistory, state.cwd, openSection]
  );

  const runCommand = useCallback(
    (raw) => {
      const trimmed = raw.trim();
      if (!trimmed) return;

      const { command, args } = parseInput(trimmed);
      dispatch({ type: "PUSH_COMMAND_HISTORY", command: trimmed });

      const def = resolveCommand(command);
      if (!def) {
        const suggestions = suggest(command, visibleCommandNames, 3);
        appendEntry({
          id: nextId(),
          prompt: true,
          command: trimmed,
          lines: [
            { text: `Command "${command}" not found.`, variant: "error" },
            ...(suggestions.length
              ? [{ text: "" }, { text: "Did you mean:" }, ...suggestions.map((s) => ({ text: `  ${s}` }))]
              : []),
            { text: "" },
            { text: 'Type "help" to see available commands.', variant: "muted" },
          ],
        });
        return;
      }

      const result = def.run(args, ctx);

      if (result && result.__clear) {
        dispatch({ type: "CLEAR_OUTPUT" });
        return;
      }

      appendEntry({
        id: nextId(),
        prompt: true,
        command: trimmed,
        lines: result || [],
      });
    },
    [ctx, appendEntry]
  );

  const setInput = useCallback((value) => dispatch({ type: "SET_INPUT", value }), []);

  const navigateHistory = useCallback(
    (direction) => {
      const { commandHistory, historyIndex } = state;
      if (!commandHistory.length) return;

      if (direction === "up") {
        const nextIndex = historyIndex === null ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        dispatch({ type: "HISTORY_NAV", value: commandHistory[nextIndex], index: nextIndex });
        return;
      }

      if (historyIndex === null) return;
      const nextIndex = historyIndex + 1;
      if (nextIndex >= commandHistory.length) {
        dispatch({ type: "HISTORY_NAV", value: "", index: null });
        return;
      }
      dispatch({ type: "HISTORY_NAV", value: commandHistory[nextIndex], index: nextIndex });
    },
    [state]
  );

  const autocomplete = useCallback(() => {
    const value = state.input;
    if (!value.trim()) return;

    const tokens = value.split(/\s+/);
    const isFirstToken = tokens.length === 1 && !value.endsWith(" ");

    if (isFirstToken) {
      const partial = tokens[0].toLowerCase();
      const matches = Array.from(new Set(commandNames.filter((n) => n.startsWith(partial))));
      if (matches.length === 1) {
        setInput(matches[0] + " ");
      } else if (matches.length > 1) {
        appendEntry({ id: nextId(), prompt: true, command: value, lines: matches.map((m) => ({ text: m })) });
      }
      return;
    }

    const [cmd, ...rest] = tokens;
    const lowerCmd = cmd.toLowerCase();
    const partial = (rest[rest.length - 1] || "").toLowerCase();

    if (lowerCmd === "project" || lowerCmd === "github") {
      const matches = projectSlugs.filter((s) => s.startsWith(partial));
      if (matches.length === 1) {
        setInput(`${lowerCmd} ${matches[0]}`);
      } else if (matches.length > 1) {
        appendEntry({ id: nextId(), prompt: true, command: value, lines: matches.map((m) => ({ text: m })) });
      }
    } else if (lowerCmd === "open") {
      const candidates = [...Object.keys(sectionAnchors), ...projectSlugs];
      const matches = candidates.filter((s) => s.startsWith(partial));
      if (matches.length === 1) {
        setInput(`open ${matches[0]}`);
      } else if (matches.length > 1) {
        appendEntry({ id: nextId(), prompt: true, command: value, lines: matches.map((m) => ({ text: m })) });
      }
    }
  }, [state.input, appendEntry, setInput]);

  const clearOutput = useCallback(() => dispatch({ type: "CLEAR_OUTPUT" }), []);

  // One-time startup sequence, gated by sessionStorage so returning
  // visitors within the same tab session aren't forced to wait again.
  useEffect(() => {
    if (bootRanRef.current) return;
    bootRanRef.current = true;

    if (booted || reduceMotion) {
      appendEntry({ id: nextId(), prompt: false, lines: welcomeLines() });
      return;
    }

    let cancelled = false;
    const steps = ["Initializing portfolio...", "Loading profile...", "Loading projects...", "Ready."];

    (async () => {
      for (const step of steps) {
        if (cancelled) return;
        appendEntry({ id: nextId(), prompt: false, lines: [{ text: step, variant: "muted" }] });
        await wait(180);
      }
      if (cancelled) return;
      appendEntry({ id: nextId(), prompt: false, lines: welcomeLines() });
      markBooted();
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    outputEndRef.current?.scrollIntoView({ block: "end" });
  }, [state.output]);

  return {
    input: state.input,
    setInput,
    output: state.output,
    cwd: state.cwd,
    runCommand,
    navigateHistory,
    autocomplete,
    clearOutput,
    outputEndRef,
  };
}
