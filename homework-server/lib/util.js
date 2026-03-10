// Helper function to sum up the digits of a number
function sumDigits(number) {
    return number
      .toString()
      .split('')
      .reduce((sum, digit) => sum + parseInt(digit, 10), 0);
}

module.exports = sumDigits;