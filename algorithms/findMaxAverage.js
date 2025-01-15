// You are given an integer array nums consisting of n elements, and an integer k.

// Find a contiguous subarray whose length is equal to k that has the maximum average value and return this value. Any answer with a calculation error less than 10-5 will be accepted.

function findMaxAverage(nums, k) {
  let currentSum = 0;
  let maxSum = 0;

  for (let i = 0; i < k; i++) {
    currentSum += nums[i];
  }

  maxSum = currentSum;

  for (let right = k; right < nums.length; right++) {
    currentSum += nums[right] - nums[right - k];
    maxSum = Math.max(maxSum, currentSum);
  }

  return maxSum / k;
}
