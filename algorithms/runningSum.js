// Given an array nums. We define a running sum of an array as runningSum[i] = sum(nums[0]…nums[i]).

// Return the running sum of nums.

function runningSum(nums) {
  let prefixSum = [nums[0]];

  for (let i = 1; i < nums.length; i++) {
    prefixSum[i] = nums[i] + prefixSum[prefixSum.length - 1];
  }

  return prefixSum;
}
