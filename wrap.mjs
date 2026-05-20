export function wrap(text, width, measure = s => [...s].length) {
  if (!Number.isFinite(width) || width <= 0) throw new RangeError("width");
  const words = text.trim().split(/\s+/u).filter(Boolean);
  const cost = [0], prev = [];
  for (let i = 1; i <= words.length; i++) {
    cost[i] = Infinity;
    let line = "";
    for (let j = i - 1; j >= 0; j--) {
      line = words[j] + (line ? " " + line : "");
      const size = measure(line);
      if (!Number.isFinite(size) || size < 0) throw new RangeError("measurement");
      if (size > width) break;
      const penalty = cost[j] + (width - size) ** 2;
      if (penalty < cost[i]) {
        cost[i] = penalty;
        prev[i] = j;
      }
    }
    if (!Number.isFinite(cost[i])) throw new RangeError("word exceeds width");
  }
  const lines = [];
  for (let i = words.length; i > 0; i = prev[i]) {
    lines.push(words.slice(prev[i], i).join(" "));
  }
  return lines.reverse();
}
