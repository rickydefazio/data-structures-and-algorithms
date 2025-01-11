function isSubsequence(subsequence, sequence) {
  let subsequenceIndex = 0;
  let sequenceIndex = 0;

  while (
    subsequenceIndex < subsequence.length &&
    sequenceIndex < sequence.length
  ) {
    if (subsequence[subsequenceIndex] === sequence[sequenceIndex]) {
      subsequenceIndex++;
    }
    sequenceIndex++;
  }

  return subsequenceIndex === subsequence.length;
}
