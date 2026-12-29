// Number of decimal places needed to write a number exactly, e.g. 0.25 -> 2, 1e-7 -> 7
function decimalPlaces(value) {
  let places = 0;
  while (places < 20 && Math.round(value * 10 ** places) / 10 ** places !== value) {
    places += 1;
  }
  return places;
}

// Snaps a value to the step grid, which starts at min (min, min + step, ...), and rounds away
// the floating-point noise of the multiplication (3 * 0.1 = 0.30000000000000004)
export default function snapToStep(value, step, min) {
  // Offset of the grid from 0. When min means "no limit" (-Infinity, -Number.MAX_VALUE, etc.)
  // it can't be calculated precisely, so the grid starts at 0
  const offset = Math.abs(min / step) < 1e9 ? min % step : 0;
  const snapped = offset + Math.round((value - offset) / step) * step;
  return Number(snapped.toFixed(Math.max(decimalPlaces(step), offset ? decimalPlaces(min) : 0)));
}
