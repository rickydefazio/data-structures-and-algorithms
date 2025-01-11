function selectionSort(array) {
  for (
    let currentElementIndex = 0;
    currentElementIndex < array.length - 1;
    currentElementIndex++
  ) {
    let smallestElementIndex = currentElementIndex;

    for (
      let unsortedIndex = currentElementIndex + 1;
      unsortedIndex < array.length;
      unsortedIndex++
    ) {
      if (array[smallestElementIndex] > array[unsortedIndex]) {
        smallestElementIndex = unsortedIndex;
      }
    }

    [array[currentElementIndex], array[smallestElementIndex]] = [
      array[smallestElementIndex],
      array[currentElementIndex]
    ];
  }
}
