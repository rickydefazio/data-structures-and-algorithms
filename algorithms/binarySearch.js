function binarySearch(sortedArray, targetValue) {
  let low = 0;
  let high = sortedArray.length - 1;

  while (low <= high) {
    let middle = Math.floor((low + high) / 2);
    let middleValue = sortedArray[middle];

    if (middleValue === targetValue) return middle;
    else if (middleValue > targetValue) {
      high = middle - 1; // Narrow search to the left half
    } else {
      low = middle + 1; // Narrow search to the right half
    }
  }

  return -1;
}
