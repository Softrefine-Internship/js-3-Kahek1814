// Write a JavaScript program to check subset.

// Example 1:
// Input: 
// let set1 = new Set([1, 2, 3, 4, 5]);
// let set2 = new Set([3, 4]);

// Output: false


// Example 2:
// Input: 
// let set1 = new Set([3, 4]);
// let set2 = new Set([1, 2, 3, 4, 5]);

// Output: true

function isSubset(subset, superset) {
    for (let item of subset) {
        if (!superset.has(item)) {
            return false;
        }
    }
    return true;
}
console.log(isSubset(new Set([1, 2, 3, 4, 5]), new Set([3, 4])));

console.log(isSubset(new Set([3, 4]), new Set([1, 2, 3, 4, 5]))); 
