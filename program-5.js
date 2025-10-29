// Write a JavaScript program to count number of occurrences of repeated names in an array of objects.

// Input:  
// arr = [
//     {
//        employeeName: "Ram",
//        employeeId: 23
//     },
//     {
//        employeeName: "Shyam",
//        employeeId: 24
//     },
//     {
//        employeeName: "Ram",
//        employeeId: 21
//     },
//     {
//        employeeName: "Ram",
//        employeeId: 25
//     },
//     {
//        employeeName: "Kisan",
//        employeeId: 22
//     },
//     {
//        employeeName: "Shyam",
//        employeeId: 20
//     }
//  ]

// Output: 
// [
//     {employeeName: "Ram", occurrences: 3},
//     {employeeName: "Shyam", occurrences: 2},
//     {employeeName: "Kisan", occurrences:  1}
// ] 
arr = [
    {
       employeeName: "Ram",
       employeeId: 23
    },
    {
       employeeName: "Shyam",
       employeeId: 24
    },
    {
       employeeName: "Ram",
       employeeId: 21
    },
    {
       employeeName: "Ram",
       employeeId: 25
    },
    {
       employeeName: "Kisan",
       employeeId: 22
    },
    {
       employeeName: "Shyam",
       employeeId: 20
    }
 ]

 
function countNameOccurrences(arr) {
    const nameCount = {};

    arr.forEach(emp => {
        const name = emp.employeeName;
        nameCount[name] = (nameCount[name] || 0) + 1;
    });

    return nameCount;
}


const result = countNameOccurrences(arr);

console.log(result);
