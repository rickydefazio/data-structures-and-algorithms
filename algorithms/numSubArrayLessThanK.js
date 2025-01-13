// Given an array of integers nums and an integer k, return the number of contiguous subarrays where the product of all the elements in the subarray is strictly less than k.

function numSubArrayProductLessThanK(nums, k) {
  if (k <= 1) return 0;

  let product = 1;
  let left = 0;
  let subarrays = 0;

  for (let right = 0; right < nums.length; right++) {
    product *= nums[right];

    while (product >= k) {
      product /= nums[left];
      left++;
    }

    subarrays += right - left + 1;
  }

  return subarrays;
}

console.log(numSubArrayProductLessThanK([10, 5, 2, 6], 100)); // 8
