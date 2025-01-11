function insertionSort(array) {
  for (
    let currentElementIndex = 1;
    currentElementIndex < array.length;
    currentElementIndex++
  ) {
    let sortedIndex = currentElementIndex;

    while (sortedIndex > 0 && array[sortedIndex - 1] > array[sortedIndex]) {
      [array[sortedIndex - 1], array[sortedIndex]] = [
        array[sortedIndex],
        array[sortedIndex - 1]
      ];
      sortedIndex--;
    }
  }
}
