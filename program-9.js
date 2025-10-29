// Write a JavaScript program to generate all combinations of a string.

// Input: Dog 
// Output: [ 'd', 'do', 'dog', 'o', 'og', 'g' ]


let str = "Karan";

function getCombinations(string) {
    let combinations = [];
    let lowerStr = string.toLowerCase();

    for (let i = 0; i < lowerStr.length; i++) {
        for (let j = i + 1; j <= lowerStr.length; j++) {
            combinations.push(lowerStr.slice(i, j));
        }
    }

    return combinations;
}

console.log(getCombinations(str));
