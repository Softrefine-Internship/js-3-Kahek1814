// Write a JavaScript program to group elements by their properties.

// Input:
arr = [
    { id: 1, name: "John" },
    { id: 2, name: "Alice" },
    { id: 3, name: "Bob" },
    { id: 4, name: "Alice" },
]

// Output:
// { 'John' => [ 1 ], 'Alice' => [ 2, 4 ], 'Bob' => [ 3 ] }

let out={};

// arr.forEach((item,index)=>{
//     out[item.name] =item.id!=undefined?item.id:item.id +','+out[item.name] ;
    
// })
// console.log(out)
// 

arr.forEach((item) => {
  
    if (out[item.name]) {
        out[item.name].push(item.id);
    } else {

        out[item.name] = [item.id];
    }
});

console.log(out);
