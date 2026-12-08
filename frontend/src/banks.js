const files = import.meta.glob("./assets/banks/*.{png,jpg,jpeg,svg,webp}", {
  eager: true,
  import: "default",
});

// order matters: specific names before general ones
const BANKS = [
  { file: "iob", match: ["iob", "indian overseas"] },
  { file: "indian", match: ["indian bank", "indian"] },
  { file: "cityunion", match: ["city union", "cityunion"] },
  { file: "sbi", match: ["sbi", "state bank"] },
  { file: "hdfc", match: ["hdfc"] },
  { file: "icici", match: ["icici"] },
  { file: "canara", match: ["canara"] },
  { file: "axis", match: ["axis"] },
  { file: "kotak", match: ["kotak"] },
  { file: "tmb", match: ["tmb", "tamilnad mercantile","Tamilnad Mercantile Bank"] },
  { file: "pnb", match: ["pnb", "punjab national"] },
  { file: "union", match: ["union bank"] },
  { file: "postoffice", match: ["post office", "postoffice", "india post", "ippb", "po savings"] },
];

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

export const bankLogo = (name) => {
  const n = norm(name);
  const bank = BANKS.find((b) => b.match.some((m) => n.includes(norm(m))));
  if (!bank) return null;
  const key = Object.keys(files).find((p) => p.includes(`/${bank.file}.`));
  return key ? files[key] : null;
};