// Write a JavaScript program to check a given string is an anagram of another string.

// Example 1:
// Input: evil = vile
// Output: true

// Example 2:
// Input: a gentleman = elegant man
// Output: true

// Example 3:
// Input: eleven plus two = twelve plus one
// Output: true

function isAnagram(str1, str2) {

    const normalize = str =>
        str
            .toLowerCase()
            .replace(/[^a-z]/g, "")
            .split("")
            .sort()
            .join("");

    return normalize(str1) === normalize(str2);
}

 
console.log(isAnagram("ev il", "vile"));

console.log(isAnagram("a gentleman", "elegant man"));
