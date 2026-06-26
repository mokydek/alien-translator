export type AlienLanguage = "galactic" | "nebula" | "xor";

export interface LanguageInfo {
  id: AlienLanguage;
  name: string;
  description: string;
  color: string;
  glowColor: string;
  icon: string;
}

export const LANGUAGES: LanguageInfo[] = [
  {
    id: "galactic",
    name: "Galactic Alpha",
    description: "The universal script of the Galactic Council",
    color: "from-purple-500 to-blue-500",
    glowColor: "rgba(181, 69, 255, 0.6)",
    icon: "✦",
  },
  {
    id: "nebula",
    name: "Nebula Script",
    description: "Ancient writing of the Nebula Wanderers",
    color: "from-cyan-400 to-teal-500",
    glowColor: "rgba(0, 212, 255, 0.6)",
    icon: "◈",
  },
  {
    id: "xor",
    name: "Ancient Xor",
    description: "Forbidden language of the Xor Civilization",
    color: "from-pink-500 to-orange-500",
    glowColor: "rgba(255, 45, 120, 0.6)",
    icon: "⟁",
  },
];

// ── GALACTIC ALPHA ──────────────────────────────────────────
const GALACTIC_EN: Record<string, string> = {
  A: "⍜", B: "⌬", C: "⋔", D: "⍙", E: "⌖", F: "⍾", G: "⊛",
  H: "⍥", I: "⌇", J: "⍟", K: "⊞", L: "⌾", M: "⍺", N: "⌿",
  O: "⊕", P: "⍫", Q: "⌰", R: "⍱", S: "⊗", T: "⌑", U: "⍻",
  V: "⌒", W: "⊘", X: "⍝", Y: "⌙", Z: "⊙",
};

const GALACTIC_RU: Record<string, string> = {
  А: "⟟", Б: "⌰", В: "⍣", Г: "⌼", Д: "⍤", Е: "⊜", Ё: "⍞",
  Ж: "⌰", З: "⍮", И: "⊝", Й: "⍯", К: "⌹", Л: "⍰", М: "⊟",
  Н: "⌺", О: "⍲", П: "⊠", Р: "⌻", С: "⍳", Т: "⊡", У: "⌸",
  Ф: "⍴", Х: "⊢", Ц: "⌷", Ч: "⍵", Ш: "⊣", Щ: "⌶", Ъ: "⍶",
  Ы: "⊤", Ь: "⌵", Э: "⍷", Ю: "⊥", Я: "⌴",
};

// ── NEBULA SCRIPT ───────────────────────────────────────────
const NEBULA_EN: Record<string, string> = {
  A: "꩜", B: "ꩻ", C: "ꩺ", D: "꩹", E: "꩸", F: "꩷", G: "ꩶ",
  H: "ꩵ", I: "ꩴ", J: "ꩳ", K: "ꩲ", L: "ꩱ", M: "ꩰ", N: "ꩯ",
  O: "ꩮ", P: "ꩭ", Q: "ꩬ", R: "ꩫ", S: "ꩪ", T: "ꩩ", U: "ꩨ",
  V: "ꩧ", W: "ꩦ", X: "ꩥ", Y: "ꩤ", Z: "ꩣ",
};

const NEBULA_EN_ALT: Record<string, string> = {
  A: "𐍈", B: "𐍉", C: "𐍊", D: "𐌰", E: "𐌱", F: "𐌲", G: "𐌳",
  H: "𐌴", I: "𐌵", J: "𐌶", K: "𐌷", L: "𐌸", M: "𐌹", N: "𐌺",
  O: "𐌻", P: "𐌼", Q: "𐌽", R: "𐌾", S: "𐌿", T: "𐍀", U: "𐍁",
  V: "𐍂", W: "𐍃", X: "𐍄", Y: "𐍅", Z: "𐍆",
};

// Use Unicode symbols that render well
const NEBULA_EN_FINAL: Record<string, string> = {
  A: "ᚨ", B: "ᛒ", C: "ᚲ", D: "ᛞ", E: "ᛖ", F: "ᚠ", G: "ᚷ",
  H: "ᚺ", I: "ᛁ", J: "ᛃ", K: "ᚲ", L: "ᛚ", M: "ᛗ", N: "ᚾ",
  O: "ᛟ", P: "ᛈ", Q: "ᛩ", R: "ᚱ", S: "ᛊ", T: "ᛏ", U: "ᚢ",
  V: "ᚹ", W: "ᚹ", X: "ᛪ", Y: "ᛃ", Z: "ᛉ",
};

const NEBULA_RU: Record<string, string> = {
  А: "᛫ᚨ", Б: "᛫ᛒ", В: "᛫ᚹ", Г: "᛫ᚷ", Д: "᛫ᛞ", Е: "᛫ᛖ", Ё: "᛫ᛟᛖ",
  Ж: "᛫ᛃ", З: "᛫ᛉ", И: "᛫ᛁ", Й: "᛫ᛃᛁ", К: "᛫ᚲ", Л: "᛫ᛚ", М: "᛫ᛗ",
  Н: "᛫ᚾ", О: "᛫ᛟ", П: "᛫ᛈ", Р: "᛫ᚱ", С: "᛫ᛊ", Т: "᛫ᛏ", У: "᛫ᚢ",
  Ф: "᛫ᚠ", Х: "᛫ᚺ", Ц: "᛫ᛏᛊ", Ч: "᛫ᛏᚺ", Ш: "᛫ᛊᚺ", Щ: "᛫ᛊᚺᛏ", Ъ: "᛫᛬",
  Ы: "᛫ᛁᛁ", Ь: "᛫ᛁ᛬", Э: "᛫ᛖ᛬", Ю: "᛫ᛃᚢ", Я: "᛫ᛃᚨ",
};

// ── ANCIENT XOR ─────────────────────────────────────────────
const XOR_EN: Record<string, string> = {
  A: "꧁", B: "꧂", C: "꧃", D: "꧄", E: "꧅", F: "꧆", G: "꧇",
  H: "꧈", I: "꧉", J: "꧊", K: "꧋", L: "꧌", M: "꧍", N: "꧎",
  O: "ꧏ", P: "꧐", Q: "꧑", R: "꧒", S: "꧓", T: "꧔", U: "꧕",
  V: "꧖", W: "꧗", X: "꧘", Y: "꧙", Z: "꧚",
};

const XOR_EN_GOOD: Record<string, string> = {
  A: "𓀀", B: "𓀁", C: "𓀂", D: "𓀃", E: "𓀄", F: "𓀅", G: "𓀆",
  H: "𓀇", I: "𓀈", J: "𓀉", K: "𓀊", L: "𓀋", M: "𓀌", N: "𓀍",
  O: "𓀎", P: "𓀏", Q: "𓀐", R: "𓀑", S: "𓀒", T: "𓀓", U: "𓀔",
  V: "𓀕", W: "𓀖", X: "𓀗", Y: "𓀘", Z: "𓀙",
};

const XOR_RU: Record<string, string> = {
  А: "⟨Α⟩", Б: "⟨Β⟩", В: "⟨Γ⟩", Г: "⟨Δ⟩", Д: "⟨Ε⟩", Е: "⟨Ζ⟩", Ё: "⟨Η⟩",
  Ж: "⟨Θ⟩", З: "⟨Ι⟩", И: "⟨Κ⟩", Й: "⟨Λ⟩", К: "⟨Μ⟩", Л: "⟨Ν⟩", М: "⟨Ξ⟩",
  Н: "⟨Ο⟩", О: "⟨Π⟩", П: "⟨Ρ⟩", Р: "⟨Σ⟩", С: "⟨Τ⟩", Т: "⟨Υ⟩", У: "⟨Φ⟩",
  Ф: "⟨Χ⟩", Х: "⟨Ψ⟩", Ц: "⟨Ω⟩", Ч: "⟨α⟩", Ш: "⟨β⟩", Щ: "⟨γ⟩", Ъ: "⟨δ⟩",
  Ы: "⟨ε⟩", Ь: "⟨ζ⟩", Э: "⟨η⟩", Ю: "⟨θ⟩", Я: "⟨ι⟩",
};

// Better XOR using geometric symbols
const XOR_EN_FINAL: Record<string, string> = {
  A: "△▽", B: "◁▷", C: "⬡⬢", D: "◆◇", E: "▲▼", F: "◀▶",
  G: "⬟⬠", H: "◈◉", I: "▪▫", J: "◐◑", K: "◒◓", L: "◔◕",
  M: "◖◗", N: "◘◙", O: "◚◛", P: "◜◝", Q: "◞◟", R: "◠◡",
  S: "◢◣", T: "◤◥", U: "◦◧", V: "◨◩", W: "◪◫", X: "◬◭", Y: "◮◯", Z: "◰◱",
};

// ── MASTER TRANSLATION MAPS ─────────────────────────────────
const ALPHABETS: Record<AlienLanguage, { en: Record<string, string>; ru: Record<string, string> }> = {
  galactic: { en: GALACTIC_EN, ru: GALACTIC_RU },
  nebula: { en: NEBULA_EN_FINAL, ru: NEBULA_RU },
  xor: { en: XOR_EN_FINAL, ru: XOR_RU },
};

export function translateText(text: string, language: AlienLanguage): string {
  const map = ALPHABETS[language];
  return text
    .split("")
    .map((char) => {
      if (char === " ") return "  ";
      if (char === "\n") return "\n";

      const upper = char.toUpperCase();

      // Check if it's a Russian letter
      if (map.ru[upper]) return map.ru[upper];
      // Check if it's an English letter
      if (map.en[upper]) return map.en[upper];

      // Digits → alien digits
      const digits: Record<string, string> = {
        "0": "⓪", "1": "①", "2": "②", "3": "③", "4": "④",
        "5": "⑤", "6": "⑥", "7": "⑦", "8": "⑧", "9": "⑨",
      };
      if (digits[char]) return digits[char];

      // Keep punctuation as-is with alien markers
      if (char === ".") return "·";
      if (char === ",") return "‚";
      if (char === "!") return "‼";
      if (char === "?") return "⁇";

      return char;
    })
    .join("");
}

export function getAlphabetTable(language: AlienLanguage) {
  const map = ALPHABETS[language];
  return { en: map.en, ru: map.ru };
}

export { ALPHABETS };
