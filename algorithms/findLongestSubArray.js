/**
  Given an array of positive integers nums and an integer k, find the length of the longest subarray whose sum is less than or equal to k. This is the problem we have been talking about above. We will now formally solve it.
 */

function findLongestSubArray(nums, k) {
  let left = 0;
  let currentSum = 0;
  let maxLongestSubArray = 0;

  for (let right = 0; right < nums.length; right++) {
    currentSum += nums[right];

    while (currentSum > k) {
      currentSum -= nums[left];
      left++;
    }

    maxLongestSubArray = Math.max(maxLongestSubArray, right - left + 1);
  }

  return maxLongestSubArray;
}
