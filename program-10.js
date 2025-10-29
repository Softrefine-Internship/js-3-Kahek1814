// Write a JavaScript program to find the longest word within the string.

// Input: "This is a demo String find the largest word from it"
// Output: "largest"



let str = "This is a demo String find the largest word from it";


function findLongestWord(sentence) {
    let words = sentence.split(" ");

    let longest = "";


    for (let word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }

    return longest;
}

console.log(findLongestWord(str));
