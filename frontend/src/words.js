const ones = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
  "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

const below100 = (n) =>
  n < 20 ? ones[n] : tens[Math.floor(n / 10)] + (n % 10 ? " " + ones[n % 10] : "");

const below1000 = (n) => {
  const h = Math.floor(n / 100);
  const r = n % 100;
  return [h ? ones[h] + " hundred" : "", r ? below100(r) : ""].filter(Boolean).join(" ");
};

export const rupeesInWords = (num) => {
  const whole = Math.floor(Math.abs(num));
  if (whole === 0) return "zero rupees";

  let n = whole;
  const crore = Math.floor(n / 10000000); n %= 10000000;
  const lakh = Math.floor(n / 100000); n %= 100000;
  const thousand = Math.floor(n / 1000); n %= 1000;

  const parts = [];
  if (crore) parts.push(below1000(crore) + " crore");
  if (lakh) parts.push(below100(lakh) + " lakh");
  if (thousand) parts.push(below100(thousand) + " thousand");
  if (n) parts.push(below1000(n));

  return (num < 0 ? "minus " : "") + parts.join(" ") + (whole === 1 ? " rupee" : " rupees");
};