// API tarihi ("15-10-2026") -> HTML input type="date" ("2026-10-15")
export function apiDateToInput(apiDate: string): string {
  const parts = apiDate.split("-");
  if (parts.length === 3 && parts[0].length === 2) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  return apiDate;
}

// HTML input type="date" ("2026-10-15") -> API tarihi ("15-10-2026")
export function inputDateToApi(inputDate: string): string {
  const parts = inputDate.split("-");
  if (parts.length === 3 && parts[0].length === 4) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  return inputDate;
}

// Ekranda okunabilir Türkçe tarih ("15 Ekim 2026")
export function formatDate(dateStr: string): string {
  const iso = apiDateToInput(dateStr);
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) {
    return dateStr;
  }
  return parsed.toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
