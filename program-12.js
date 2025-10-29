// Write a JavaScript program to get the longest string in an array.

// Input:  
// arr = [
    // "JavaScript",
    // "Python",
    // "Java",
    // "C++",
    // "Ruby",
    // "Swift",
// ]

// Output: "JavaScript"



// Input
let arr = [
    "JavaScript",
    "Python",
    "Java",
    "C++",
    "Ruby",
    "Swift",
];


function getLongesttring(array) {
    let longest = "";

    for (let str of array) {
        if (str.length > longest.length) {
            longest = str;
        }
    }

    return longest;
}

console.log(getLongesttring(arr));
