// Write a JavaScript program to flatten object into single depth object.

// Input: 
// obj = {
//     Company: "GeeksforGeeks",
//     Address: "Noida",
//     contact: +91-999999999,
//     mentor: {
//         HTML: "GFG",
//         CSS: "GFG",
//         JavaScript: "GFG"
//     }
// };

// Output: 
// obj = {
//     Company: 'GeeksforGeeks',
//     Address: 'Noida',
//     contact: -999999908,
//     'mentor.HTML': 'GFG',
//     'mentor.CSS': 'GFG',
//     'mentor.JavaScript': 'GFG'
// }
obj = {
    Company: "GeeksforGeeks",   
    Address: "Noida",
    contact: +91-999999999,
    mentor: {
        HTML: "GFG",
        CSS: "GFG",
        JavaScript: "GFG"
    }
};

console.log(flattenObject(obj))

function flattenObject(obj, res = {}, parentKey = '') {
    
    
  for (let key in obj) {
    let modifiedKeyName = parentKey ? `${parentKey}.${key}` : key;
    if (typeof obj[key] == 'object' && !Array.isArray(obj[key])) {
     
      flattenObject(obj[key], res, modifiedKeyName);
    } else {

      res[modifiedKeyName] = obj[key];
    }
  }
  return res;
}
