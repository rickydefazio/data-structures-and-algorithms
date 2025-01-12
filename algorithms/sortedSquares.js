function sortedSquares(nums) {
  const squares = new Array(nums.length);

  let left = 0;
  let right = nums.length - 1;

  for (let i = nums.length - 1; i >= 0; i--) {
    if (Math.abs(nums[left]) < Math.abs(nums[right])) {
      squares[i] = nums[right] ** 2;
      right--;
    } else {
      squares[i] = nums[left] ** 2;
      left++;
    }
  }

  return squares;
}
