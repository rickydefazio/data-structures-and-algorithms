function twoSum(array, target = 13) {
  let leftIndex = 0;
  let rightIndex = array.length - 1;

  while (leftIndex < rightIndex) {
    let sum = array[leftIndex] + array[rightIndex];

    if (sum === target) {
      return true;
    } else if (sum < target) {
      leftIndex++;
    } else {
      rightIndex--;
    }
  }

  return false;
}
