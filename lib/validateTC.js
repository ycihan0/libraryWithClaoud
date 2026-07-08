// TC Kimlik No doğrulama algoritması.
// Kurallar:
//  1. Tam 11 haneli
//  2. Sadece rakam
//  3. İlk hane 0 olamaz
//  4. 10. hane: (1,3,5,7,9. hane toplamı * 7 - 2,4,6,8. hane toplamı) mod 10
//  5. 11. hane: ilk 10 hanenin toplamı mod 10
export function validateTC(tc) {
  const str = String(tc ?? "").trim();

  if (!/^\d{11}$/.test(str)) return false;
  if (str[0] === "0") return false;

  const d = str.split("").map(Number);

  const oddSum = d[0] + d[2] + d[4] + d[6] + d[8]; // 1,3,5,7,9. haneler
  const evenSum = d[1] + d[3] + d[5] + d[7]; // 2,4,6,8. haneler

  // JS mod negatif olabilir; +10 %10 ile normalize ediyoruz
  const digit10 = ((oddSum * 7 - evenSum) % 10 + 10) % 10;
  if (digit10 !== d[9]) return false;

  const first10Sum = d.slice(0, 10).reduce((a, b) => a + b, 0);
  if (first10Sum % 10 !== d[10]) return false;

  return true;
}
