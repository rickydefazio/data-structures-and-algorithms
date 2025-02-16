/**
 *
 * Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.
 * You must implement a solution with a linear runtime complexity and use only constant extra space.
 *
 */

/**
 * This funciton uses bitwise XOR as it's strategy for finding a number appearing once within an array of duplicates.
 * @param {Number[]} nums
 * @returns {Number} A number appearing once.
 */
function singleNumber(nums) {
  return nums.reduce((acc, cur) => (acc ^= cur));
}

console.log(singleNumber([4, 1, 2, 1, 2]));
