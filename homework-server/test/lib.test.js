const { expect } = require('chai');
const sumDigits = require('../lib/util'); // Import the function from lib

describe('Helper Function Sum Digits', () => {
  it('should correctly sum the digits of a number', () => {
    const result = sumDigits(123);
    console.log(result);
    expect(result).to.equal(6); // 1 + 2 + 3 = 6
  });
});