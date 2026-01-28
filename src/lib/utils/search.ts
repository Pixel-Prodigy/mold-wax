export function normalizeQuery(input: string) {
  return input.trim().toLowerCase();
}

export function includesAllTokens(haystack: string, tokens: string[]) {
  const h = haystack.toLowerCase();
  return tokens.every((t) => h.includes(t));
}

