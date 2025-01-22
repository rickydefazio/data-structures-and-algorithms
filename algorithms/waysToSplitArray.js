// Given an integer array nums, find the number of ways to split the array into two parts so that the first section has a sum greater than or equal to the sum of the second section. The second section should have at least one number.

function waysToSplitArray(nums) {
  let prefixSum = [nums[0]];

  for (let i = 1; i < nums.length; i++) {
    prefixSum[i] = nums[i] + prefixSum[prefixSum.length - 1];
  }

  let answer = 0;

  for (let i = 0; i < nums.length - 1; i++) {
    let leftSection = prefixSum[i];
    let rightSection = prefixSum[prefixSum.length - 1] - leftSection;

    if (leftSection >= rightSection) {
      answer++;
    }
  }

  return answer;
}

console.log(waysToSplitArray([10, 4, -8, 7]));

function waysToSplitArrayOptimized(nums) {
  let total = 0;
  let leftSection = 0;
  let answer = 0;

  for (let i = 0; i < nums.length; i++) {
    total += nums[i];
  }

  for (let i = 0; i < nums.length - 1; i++) {
    leftSection += nums[i];
    const rightSection = total - leftSection;

    if (leftSection >= rightSection) {
      answer++;
    }
  }

  return answer;
}

console.log(waysToSplitArrayOptimized([10, 4, -8, 7]));
