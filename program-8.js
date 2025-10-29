// Write a JavaScript program to calculate the total value of a specific property in an array of objects.

// Input:  
arr = [
    {
        product: "Laptop",
        price: 1000,
        quantity: 2,
    },
    {
        product: "Phone",
        price: 600,
        quantity: 3,
    },
    {
        product: "Monitor",
        price: 250,
        quantity: 1,
    },
]

// Output: 
// total value for "price": 1850
// total value for "quantity": 6

// Input:

function getTotal(arr, property) {
    return arr.reduce((total, item) => total + item[property], 0);
}


let totalPrice = getTotal(arr, "price");
let totalQuantity = getTotal(arr, "quantity");

console.log(`Total value for "price": ${totalPrice}`);
console.log(`Total value for "quantity": ${totalQuantity}`);
