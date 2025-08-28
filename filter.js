export const bannedSlurs = [
  "nigga", 
  "cholos",
  "nigger" 
];

export const bannedWords = [
  "idiota",
  "mierda",
  "puta",
  "puto",
  "estúpido",
  "carajo",
  "pelotudo",
  "tetorras",
  "negros",
  "verga"
];

export const allowedPhrases = [
  "agujero negro",
  "agujeros negros",
  "black hole",
  "hoyos negros",
  "color negro",
  "planeta negro"
];

export const insultContextPatterns = [
  /(?:eres|eres un|eres una|sois|sois un|sois una|son|son unos|son unas|sois unos)\s+[a-záéíóúüñ\- ]*\b(negro|negros|negr[oa]s?)\b/i,
  /\b(negro|negros|negr[oa]s?)\b\s*(?:de mierda|puta|idiota|imbécil|maldito|maldita)/i
];

export function normalize(text) {
  return text
    .toString()
    .normalize('NFD')                
    .replace(/[\u0300-\u036f]/g, '') 
    .toLowerCase()
    .trim();
}

export function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function containsAllowedPhrase(text) {
  const n = normalize(text);
  return allowedPhrases.some(phrase => n.includes(normalize(phrase)));
}

export function containsSlur(text) {
  const n = normalize(text);
  return bannedSlurs.some(s => {
    const re = new RegExp(`\\b${escapeRegExp(s)}\\w*\\b`, 'i');
    return re.test(n);
  });
}

export function containsGenericBannedWord(text) {
  const n = normalize(text);
  return bannedWords.some(w => {
    const re = new RegExp(`\\b${escapeRegExp(w)}\\b`, 'i');
    return re.test(n);
  });
}

export function hasInsultContext(text) {
  const n = normalize(text);
  return insultContextPatterns.some(p => p.test(n));
}

/**
 * containsBanned: devuelve true si el texto debe ser BLOQUEADO.
 * Lógica:
 * 1) Si concuerda con una frase permitida -> NOT banned (false)
 * 2) Si contiene un slur explícito -> banned (true)
 * 3) Si contiene la palabra ambigua en contexto de insulto -> banned
 * 4) Si contiene palabra grosera genérica -> banned
 */
export function containsBanned(text) {
  if (!text) return false;

  if (containsAllowedPhrase(text)) return false;
  if (containsSlur(text)) return true;
  if (hasInsultContext(text)) return true;
  if (containsGenericBannedWord(text)) return true;

  return false;
}
