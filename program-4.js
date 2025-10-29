// Write a JavaScript program to get the index of an object by it's property.

// Input:  
arrayObj = [{
    prop_1: 'val_1',
    prop_2: 'val_2',
    prop_3: 'val_3'
}, {
    prop_1: 'val_4',
    prop_2: 'val_5',
    prop_3: 'val_6'
}];

// Output: 1 (index of an object for prop_1: 'val_4')

let input={prop_1: 'val_4'}
let inpKye=Object.keys(input);

let i=0;
arrayObj.forEach((e,i) => {
    if(e[inpKye]==input[inpKye]){
            console.log(i)
            error=true
    }
});
