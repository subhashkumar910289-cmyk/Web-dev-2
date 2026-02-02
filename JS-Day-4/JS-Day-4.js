// My method

let arr = [5, -3, 16, -11, -7, 8]
let i = 0;
while(i<arr.length){
    if(arr[i]<0){
        arr.shift()
    }
    i++
}
// console.log(arr)

// Sir's method
// However, mine's better

let arr1 = [5, -3, 16, -11, -7, 8];
let res = [];
while(arr.length>0){  // tab tak shift() karna hai jab tak wo khali na ho jaye
    val = arr.shift();
    if(val>0){
        res.push(val);
    }
}
// console.log(res)



function palindrome(){
// Check if array is palindrome or not
let arr2 = [1, 2, 3, 2, 1];
let original = [];
let reverse = [];

// copy all the elements of given array to an original array
// Kyuki ismei arr2 jo hai destructure ho sakta tha
// That's why we made a clone of it for our testing


for (let i=0; i<arr2.length; i++){
    original.push(arr2[i]);
}

// reverse the given array
while(arr2.length>0) {
    reverse.push(arr2.pop());
}
for(let i=0; i<original.length; i++) {
    if (original[i] !== reverse[i]) {
        return "not a palindrome"
    }
}
return "it's a palindrome"
}
console.log(palindrome())


// string method, return statements
