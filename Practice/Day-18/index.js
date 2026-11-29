// // find the maximum number in an array 
// function findMax(arr){
//      let max = arr[0];
//      for(let i = 1; i < arr.length; i++){
//          if(arr[i] >  max){
//              max = arr[i];
//          }
//      }
//      return max;
// }
// console.log(findMax([1,20,3,7,7,4,54,3,54,66,68]))


//  remove the duplicates from an array
// function removeDuplicates(arr){
//     let uniqueArr =[];
//     for(let i = 0; i < arr.length; i++){
//         if(uniqueArr.indexOf(arr[i]) === -1){
//             uniqueArr.push(arr[i]);
//         }
//     }
//     return uniqueArr;

// }
// console.log(removeDuplicates([1,2,3,4,5,6,6,7,8,6,3,2,24,66,7,5,3,545,7,9]));


// find the sum of all number in an array
function sumOfArray(arr){
    let sum = 0;
    for(let i = 0; i < arr.length; i++){
        sum += arr[i];
    }
    return sum;
}
console.log(sumOfArray([1,2,3,4,5,5,66,76,7,78,7,8,9,8,6]));