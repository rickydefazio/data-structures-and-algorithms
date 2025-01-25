// A string is good if there are no repeated characters.

// Given a string s​​​​​, return the number of good substrings of length three in s​​​​​​.

// Note that if there are multiple occurrences of the same substring, every occurrence should be counted.

// A substring is a contiguous sequence of characters in a string.

function countGoodSubstrings(string) {
  let count = 0;
  let left = 0;

  for (let right = 0; right < string.length; right++) {
    if (right - left + 1 > 3) {
      left++;
    }

    if (right - left + 1 === 3) {
      const substring = string.slice(left, right + 1);
      let isUnique = new Set(substring).size === 3;
      if (isUnique) count++;
    }
  }

  return count;
}

console.log(countGoodSubstrings('xyzzaz')); // 1
console.log(countGoodSubstrings('aababcabc')); // 4
