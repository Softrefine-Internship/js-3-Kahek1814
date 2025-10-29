// Write a JavaScript program to count frequency of character in string.

// Input: "hello"
// Output: { 'h': 1, 'e': 1, 'l': 2, 'o': 1 }
function countCharFreecy(str) {
    let frequency = {};


    for (let char of str) {

        if (frequency[char]) {
            frequency[char]++;
        } else {

            frequency[char] = 1;
        }
    }

    return frequency;
}

input = "hello";
result = countCharFreecy(input);
console.log(result);
