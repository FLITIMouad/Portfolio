// Lightweight command-line tokenizer + "did you mean" matcher.
// No dependency — Levenshtein distance is ~20 lines, not worth a package.

export function tokenize(raw) {
  return raw.trim().split(/\s+/).filter(Boolean);
}

export function parseInput(raw) {
  const [command, ...args] = tokenize(raw);
  return {
    command: command ? command.toLowerCase() : "",
    args,
    raw: raw.trim(),
  };
}

// Classic Wagner–Fischer edit distance.
export function levenshtein(a, b) {
  const al = a.length;
  const bl = b.length;
  if (al === 0) return bl;
  if (bl === 0) return al;

  const rows = Array.from({ length: al + 1 }, () => new Array(bl + 1).fill(0));
  for (let i = 0; i <= al; i++) rows[i][0] = i;
  for (let j = 0; j <= bl; j++) rows[0][j] = j;

  for (let i = 1; i <= al; i++) {
    for (let j = 1; j <= bl; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      rows[i][j] = Math.min(
        rows[i - 1][j] + 1, // deletion
        rows[i][j - 1] + 1, // insertion
        rows[i - 1][j - 1] + cost // substitution
      );
    }
  }
  return rows[al][bl];
}

// Returns up to `limit` known names close enough to `input` to suggest,
// closest first.
export function suggest(input, candidates, limit = 2) {
  if (!input) return [];
  return candidates
    .map((name) => ({ name, distance: levenshtein(input, name) }))
    .filter(({ distance, name }) => distance <= Math.max(2, Math.ceil(name.length / 3)))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, limit)
    .map((s) => s.name);
}
