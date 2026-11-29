export const DAYS: Record<string, { short: string; color: string }> = {
  poniedziałek: { short: "pon", color: "#6C83AE" },
  wtorek: { short: "wt", color: "#409889" },
  środa: { short: "śr", color: "#82622F" },
  czwartek: { short: "czw", color: "#7A4A63" },
  piątek: { short: "pt", color: "#B45309" },
};

export const dayColor = (day: string) => DAYS[day]?.color ?? "#1E3A5F";