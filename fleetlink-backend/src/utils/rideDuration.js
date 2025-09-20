function calculateRideDurationHours(fromPincode, toPincode) {
  const from = parseInt(fromPincode, 10);
  const to = parseInt(toPincode, 10);
  if (isNaN(from) || isNaN(to)) return 1; // fallback
  return Math.abs(to - from) % 24;
}

module.exports = { calculateRideDurationHours };
