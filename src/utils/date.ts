// 2026년 본4 실습 일정
// 1주차 시작: 2026-04-27 (월)
// 14주차 종료: 2026-07-31 (금)
// 15~18주차: 종합선택실습2 (2026-08-03 ~ 08-28)
export const TOTAL_WEEKS = 18;
export const PRACTICE_END = new Date(2026, 6, 31); // 2026-07-31

/** 주차(1~18) → 해당 주 월요일 Date */
export function weekStart(w: number): Date {
  return new Date(2026, 3, 27 + (w - 1) * 7); // 4/27 + (w-1)주
}

/** 주차 → 월~금 날짜 범위 */
export function weekDates(w: number) {
  const s = weekStart(w);
  const e = new Date(s);
  e.setDate(e.getDate() + 4);
  return { s, e };
}

/** Date → "M/D" 짧은 포맷 */
export function fmtD(d: Date) {
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

/** Date → "YYYY.MM.DD" 풀 포맷 */
export function fmtFull(d: Date) {
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}

/** 현재 시점의 주차. 실습 전이면 null, 종료 후이면 null */
export function curWeek(): number | null {
  const n = new Date();
  const start = weekStart(1);
  const endDate = weekDates(TOTAL_WEEKS).e;
  endDate.setHours(23, 59, 59, 999);
  if (n < start || n > endDate) return null;
  for (let w = TOTAL_WEEKS; w >= 1; w--) {
    if (n >= weekStart(w)) return w;
  }
  return null;
}

/** 실습 종료(7/31)까지 며칠 남았나 */
export function dDay() {
  const n = new Date();
  n.setHours(0, 0, 0, 0);
  const t = new Date(PRACTICE_END);
  t.setHours(0, 0, 0, 0);
  return Math.ceil((t.getTime() - n.getTime()) / 864e5);
}

export function weekendAfter(w: number) {
  const e = weekDates(w).e;
  const sat = new Date(e); sat.setDate(sat.getDate() + 1);
  const sun = new Date(e); sun.setDate(sun.getDate() + 2);
  return { sat, sun };
}

export function isCurrentWeekend(sat: Date, sun: Date) {
  const now = new Date();
  const satStart = new Date(sat); satStart.setHours(0, 0, 0, 0);
  const sunEnd = new Date(sun); sunEnd.setHours(23, 59, 59, 999);
  return now >= satStart && now <= sunEnd;
}
