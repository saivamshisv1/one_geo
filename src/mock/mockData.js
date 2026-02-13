export const CURVES = ["GR", "RHOB", "NPHI", "DT", "RT"];

function createMockRow(depth) {
  const seed = depth / 10;
  return {
    depth,
    GR: Math.round(55 + 25 * Math.sin(seed / 3) + 10 * Math.cos(seed / 8)),
    RHOB: Number((2.3 + 0.2 * Math.sin(seed / 5)).toFixed(3)),
    NPHI: Number((0.28 + 0.08 * Math.cos(seed / 6)).toFixed(3)),
    DT: Math.round(70 + 12 * Math.sin(seed / 4)),
    RT: Number((15 + 10 * Math.abs(Math.cos(seed / 7))).toFixed(2))
  };
}

export const MOCK_LOG_ROWS = Array.from({ length: 101 }, (_, index) =>
  createMockRow(1000 + index * 5)
);
