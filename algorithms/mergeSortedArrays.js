function mergeSortedArrays(sortedArray1, sortedArray2) {
  let index1 = 0; // Index for traversing sortedArray1
  let index2 = 0; // Index for traversing sortedArray2

  let mergedArray = []; // Array to store the merged result

  // Merge elements from both arrays while there are elements in both
  while (index1 < sortedArray1.length && index2 < sortedArray2.length) {
    if (sortedArray1[index1] <= sortedArray2[index2]) {
      mergedArray.push(sortedArray1[index1]);
      index1++;
    } else {
      mergedArray.push(sortedArray2[index2]);
      index2++;
    }
  }

  // Add any remaining elements from sortedArray1
  while (index1 < sortedArray1.length) {
    mergedArray.push(sortedArray1[index1]);
    index1++;
  }

  // Add any remaining elements from sortedArray2
  while (index2 < sortedArray2.length) {
    mergedArray.push(sortedArray2[index2]);
    index2++;
  }

  return mergedArray;
}
