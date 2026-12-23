# A pangram is a sentence where every letter of the English alphabet appears at least once.

# Given a string sentence containing only lowercase English letters, return true if sentence is a pangram, or false otherwise.

 

# Example 1:

# Input: sentence = "thequickbrownfoxjumpsoverthelazydog"
# Output: true
# Explanation: sentence contains at least one of every letter of the English alphabet.

# Example 2:

# Input: sentence = "leetcode"
# Output: false
 

# Constraints:

# 1 <= sentence.length <= 1000
# sentence consists of lowercase English letters.

def checkIfPangram(sentence):
    alpha = "abcdefghijklmnopqrstuvwxyz"
    sentenceSet = set(sentence)
    for char in alpha:
        if char not in sentenceSet:
            return False
    return True

# Time Complexity: O(n)
# Space Complexity: O(1), since the size of the set is constant (26).

# Example Usage:
print(checkIfPangram("thequickbrownfoxjumpsoverthelazydog")) # True
print(checkIfPangram("leetcode")) # False
