// // remove duplicate values from an array
// function removeDuplicates(arr){
//     let uniqueArr =[];
//     for(let i=0; i< arr.length; i++){
//         if(uniqueArr.indexOf(arr[i]) === -1){
//             uniqueArr.push(arr[i]);
//         }
//     }
//     return uniqueArr;
// }
// console.log(removeDuplicates([1,2,3,4,5,6,2,1,34,2,54,55,1,3,5,434,454,66767788,]));

// remove duplicates value from an array using Filter method
// function removeDuplicates(arr){
//     return arr.filter((value, index) => arr.indexOf(value) === index);

// }
// console.log(removeDuplicates([1,2,3,1,2,4,1,3,2,21,233,31,1,2,2,3,34]))


// palindrome check without built-in methods
 function isPalindrome(str){
    let reversedStr = '';
    let remainingStr = str;
    while(remainingStr){
        reversedStr += remainingStr[remainingStr.length-1];
        remainingStr = remainingStr.slice(0, remainingStr.length-1);

    }
    return reversedStr === str;
 }
console.log(isPalindrome('madam'))//