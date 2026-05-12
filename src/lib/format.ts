import { format, formatDistanceToNow, parseISO } from "date-fns";

export function formatDate(iso: string, fmt = "MMM d, yyyy") {
  return format(parseISO(iso), fmt);
}

export function timeAgo(iso: string) {
  return formatDistanceToNow(parseISO(iso), { addSuffix: true });
}

export function formatNumber(n: number) {
  return n.toLocaleString("en-NG");
}

export function pct(part: number, whole: number) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}
