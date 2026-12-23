// A pangram is a sentence where every letter of the English alphabet appears at least once.

// Given a string sentence containing only lowercase English letters, return true if sentence is a pangram, or false otherwise.

 

// Example 1:

// Input: sentence = "thequickbrownfoxjumpsoverthelazydog"
// Output: true
// Explanation: sentence contains at least one of every letter of the English alphabet.

// Example 2:

// Input: sentence = "leetcode"
// Output: false
 

// Constraints:

// 1 <= sentence.length <= 1000
// sentence consists of lowercase English letters.

function checkIfPangram(sentence) {
    const alpha = "abcdefghijklmnopqrstuvwxyz";
    const sentenceSet = new Set(sentence);
    for (const char of alpha) {
        if (!sentenceSet.has(char)) {
            return false;
        }
    }
    return true;
}

// Time Complexity: O(n), where n is the length of the sentence.
// Space Complexity: O(1), since the size of the set is constant (26).

// Example Usage:
console.log(checkIfPangram("thequickbrownfoxjumpsoverthelazydog")); // true
console.log(checkIfPangram("leetcode")); // false
