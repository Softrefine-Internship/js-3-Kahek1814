// Write a JavaScript program to check if obj1 contains all the property values of obj2.

// Example 1:
// Input: obj1: { name: "John", age: 23; degree: "CS" }, obj2: {age: 23, degree: "CS"}
// Output: true

// Example 2:
// Input: obj1: { name: "John", degree: "CS" }, obj2: {name: "Max", age: 23, degree: "CS"}
// Output: false

const obj1 = { name: "John", degree: "CS" }
const obj2 = { name: "Max", age: 23, degree: "CS" }
// const obj1 = { name: "John", age: 23, degree: "CS" }
// const obj2 = { age: 23, degree: "CS" }

const keysOfObj1 = Object.keys(obj1)
const keysOfObj2 = Object.keys(obj2)

let sameKeys = [];
let itrator = 0;
for (let i = 0; i < keysOfObj2.length; i++) {
    if (keysOfObj1.includes(keysOfObj2[i])) {
        sameKeys[itrator++] = keysOfObj2[i]
    }
}


let check = keysOfObj2.sort().toString() == sameKeys.sort().toString();

if (check) {
    itrator = 0;
    var valueCheck = false;

    for (let i = 0; i < sameKeys.length; i++) {
        let checkKey = sameKeys[itrator++];
        valueCheck = obj1[checkKey]== obj2[checkKey];

        if (valueCheck === false) {
            console.log(valueCheck)
            break;
        }

    }
} else {
    console.log(check)
}
if(valueCheck){
    console.log(valueCheck)
}


console.log('***********************')

const obja1 = { name: "John", degree: "CS" }
const obja2 = { name: "Max", age: 23, degree: "CS" }

let valueChecks = true;

for (let key in obja2) {
  if (obja1[key] !== obja2[key]) {
    valueChecks = false;
    break;
  }
}

console.log(valueChecks);
