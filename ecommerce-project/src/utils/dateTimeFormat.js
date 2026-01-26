import dayjs from "dayjs";

export function dateFormat(timeMs, formatTemplate) {
  return dayjs(timeMs).format(formatTemplate);
}