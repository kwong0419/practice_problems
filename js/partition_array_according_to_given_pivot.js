// You are given a 0-indexed integer array nums and an integer pivot. Rearrange nums such that the following conditions are satisfied:

// Every element less than pivot appears before every element greater than pivot.
// Every element equal to pivot appears in between the elements less than and greater than pivot.
// The relative order of the elements less than pivot and the elements greater than pivot is maintained.
// More formally, consider every pi, pj where pi is the new position of the ith element and pj is the new position of the jth element. If i < j and both elements are smaller (or larger) than pivot, then pi < pj.
// Return nums after the rearrangement.

 

// Example 1:

// Input: nums = [9,12,5,10,14,3,10], pivot = 10
// Output: [9,5,3,10,10,12,14]
// Explanation: 
// The elements 9, 5, and 3 are less than the pivot so they are on the left side of the array.
// The elements 12 and 14 are greater than the pivot so they are on the right side of the array.
// The relative ordering of the elements less than and greater than pivot is also maintained. [9, 5, 3] and [12, 14] are the respective orderings.

// Example 2:

// Input: nums = [-3,4,3,2], pivot = 2
// Output: [-3,2,4,3]
// Explanation: 
// The element -3 is less than the pivot so it is on the left side of the array.
// The elements 4 and 3 are greater than the pivot so they are on the right side of the array.
// The relative ordering of the elements less than and greater than pivot is also maintained. [-3] and [4, 3] are the respective orderings.
 

// Constraints:

// 1 <= nums.length <= 10^5
// -10^6 <= nums[i] <= 10^6
// pivot equals to an element of nums.

function partitionArray(nums, pivot) {
    let lessThanPivot = [];
    let greaterThanPivot = [];
    let pivotElements = [];

    for (let num of nums) {
        if (num < pivot) {
            lessThanPivot.push(num);
        } else if (num > pivot) {
            greaterThanPivot.push(num);
        } else {
            pivotElements.push(num);
        }
    }

    return lessThanPivot.concat(pivotElements, greaterThanPivot);
}

// Time Complexity: O(n) where n is the length of the input array nums
// Space Complexity: O(n) because we create new arrays to store the elements

// Example Usage:
console.log(partitionArray([9, 12, 5, 10, 14, 3, 10], 10)); // [9, 5, 3, 10, 10, 12, 14]
console.log(partitionArray([-3,4,3,2], 2)); // [-3,2,4,3]
