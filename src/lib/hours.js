const EAT_OFFSET_MINUTES = 3 * 60;
export const OPEN_MINUTES = 7 * 60;
export const CLOSE_MINUTES = 18 * 60;

/** Current wall-clock time in Addis Ababa (EAT, UTC+3). */
export function eatNow() {
  const now = new Date();
  return new Date(now.getTime() + now.getTimezoneOffset() * 60000 + EAT_OFFSET_MINUTES * 60000);
}

export function getOpenStatus(date = eatNow()) {
  const day = date.getDay();
  const minutes = date.getHours() * 60 + date.getMinutes();
  const open = day >= 1 && day <= 6 && minutes >= OPEN_MINUTES && minutes < CLOSE_MINUTES;
  return { open, day, minutes };
}

/** Today's date in Addis Ababa as yyyy-mm-dd, used for the date input minimum. */
export function eatTodayValue(date = eatNow()) {
  const y = date.getFullYear();
  const m = `${date.getMonth() + 1}`.padStart(2, "0");
  const d = `${date.getDate()}`.padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function isSunday(value) {
  if (!value) return false;
  const [y, m, d] = value.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay() === 0;
}

export const TIME_SLOTS = Array.from({ length: 23 }, (_, index) => {
  const minutes = OPEN_MINUTES + index * 30;
  const hour24 = Math.floor(minutes / 60);
  const minute = minutes % 60;
  const suffix = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return {
    value: `${`${hour24}`.padStart(2, "0")}:${`${minute}`.padStart(2, "0")}`,
    label: `${hour12}:${`${minute}`.padStart(2, "0")} ${suffix}`,
  };
});

export function slotLabel(value) {
  return TIME_SLOTS.find((slot) => slot.value === value)?.label ?? value;
}