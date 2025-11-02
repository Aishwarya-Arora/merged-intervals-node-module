

const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) return [];

  const sorted = [...ranges].sort((a, b) => a[0] - b[0]);

  const merged = [sorted[0]];

  for (let i = 1; i < sorted.length; i++) {
    const [currentStart, currentEnd] = sorted[i];
    const lastMerged = merged[merged.length - 1];
    const [mergedStart, mergedEnd] = lastMerged;

    if (currentStart <= mergedEnd || currentStart - mergedEnd <= threshold) {
      lastMerged[1] = Math.max(mergedEnd, currentEnd);
    } else {
      merged.push([currentStart, currentEnd]);
    }
  }

  return merged;
};

module.exports = {
  mergeTimeRanges
};
