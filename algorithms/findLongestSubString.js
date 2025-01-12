/*
  Example 2: You are given a binary string s (a string containing only "0" and "1"). You may choose up to one "0" and flip it to a "1". What is the length of the longest substring achievable that contains only "1"?
*/

function findLongestSubString(binaryString) {
  let left = 0;
  let zeros = 0;
  let maxLength = 0;

  for (let right = 0; right < binaryString.length; right++) {
    if (binaryString[right] === '0') {
      zeros++;
    }

    while (zeros > 1) {
      if (binaryString[left] === '0') {
        zeros--;
      }

      left++;
    }

    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
}
