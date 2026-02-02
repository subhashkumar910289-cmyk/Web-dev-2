// // push()
// //    Used to add one or more values at the end of the array
// //    ***RETURNS THE NEW LENGTH OF THE ARRAY***
// //    Increases the length of the array

// let nums = [1, 2, 3, 4]
// let newLength = nums.push(5)
// console.log(newLength)  // 5
// console.log(nums)  // [1, 2, 3, 4, 5]

// // pop()
// //   Used to remove the last item from an array and return it
// //   Decreases the length of the array

// lastNum = nums.pop()
// console.log(lastNum)  // 5
// console.log(nums)  // [1, 2, 3, 4]

// // unshift()
// //   Used to add one or more values to the beginning of an array
// //   ***RETURNS THE NEW LENGTH OF THE ARRAY***
// //   Increases the length of the array

// let newLength2 = nums.unshift(0)
// console.log(newLength2)  // 5
// console.log(nums)  // [0, 1, 2, 3, 4]

// // shift()
// //   Used to remove the first item from an array and **RETURN IT**
// //   Decreases the length of the array

// let firstItem = nums.shift()
// console.log(firstItem)  // 0
// console.log(firstItem)










// Q1 Reverse the array using push() and pop() method
let arr = [1, 2, 3, 4, 5]
let i = 4;
let newArr = [];
while (i>=0){
    lastElement = arr.pop()
    newArr.push(lastElement)
    i--
}
console.log(newArr)

// Alternate way(Probable better as no initialiser or iterator)
let arr2 = [1, 2, 3, 4, 5]
let reverse = []

while(arr.length>0){
    reverse.push(arr2.pop())
}
console.log(reverse);

// Remove all negative numbers from an array using one of push(), pop(),...
let arr3 = [5, -3, 16, -11, -7, 8]

for (let i=0; i<=arr3.length-1; i++){
    if(arr3[i]<0){
        arr3.pop()  
    }
}
console.log(arr3)

