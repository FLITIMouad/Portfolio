// Special sentinel: useTerminal recognizes { __clear: true } and wipes the
// output buffer instead of appending a new entry.
const clear = {
  name: "clear",
  category: "Terminal",
  description: "Clear terminal output",
  run: () => ({ __clear: true }),
};

export default [clear];
