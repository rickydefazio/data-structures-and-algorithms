function binarySearch(sortedArray, targetValue) {
  let left = 0;
  let right = sortedArray.length - 1;

  while (left <= right) {
    let middle = Math.floor((left + right) / 2);
    let middleValue = sortedArray[middle];

    if (middleValue === targetValue) return middle;
    else if (middleValue > targetValue) {
      right = middle - 1; // Narrow search to the left half
    } else {
      left = middle + 1; // Narrow search to the right half
    }
  }

  return -1;
}
