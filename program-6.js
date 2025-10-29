// Write a JavaScript program to modify an object’s property in an array of objects.

// Input:  
arr = [
    {
        employee_id: 1,
        employee_name: "Aman",
    },
    {
        employee_id: 2,
        employee_name: "Bhargava",
    },
    {
        employee_id: 3,
        employee_name: "Chaitanya",
    },
 ]

// Output: 
// [
//     { employee_id: 1, employee_name: 'Aman' },
//     { employee_id: 2, employee_name: 'Rahul' },
//     { employee_id: 3, employee_name: 'Chaitanya' }
// ] 

function updateNames(array,index,newName){
    array.forEach(element => {
        if(element.employee_id==index){
            element.employee_name=newName;
        }
    });
}
updateNames(arr,1,"karan")
console.log(arr)