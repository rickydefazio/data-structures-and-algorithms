// Example 4: Given an integer array nums and an integer k, find the sum of the subarray with the largest sum whose length is k

function findBestSubArray(nums, k) {
  let maxSum = -Infinity;
  let currentSum = 0;

  for (let i = 0; i < k; i++) {
    currentSum += nums[i];
  }

  maxSum = currentSum;

  for (let right = k; right < nums.length; right++) {
    currentSum += nums[right] - nums[right - k];

    maxSum = Math.max(maxSum, currentSum);
  }

  return maxSum;
}
