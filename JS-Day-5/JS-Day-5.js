let sentence = "i am a comma separated sentence";
let words = sentence.split(" ");
console.log(words);

let words2 = sentence.split("a");
console.log(words2);

// find out the occurence of "r" in the given text
let str = "tu meri me tera me tera tu meri";
let str_split = str.split("r");
console.log(str_split)
console.log(str_split.length-1)

// or
// console.log(str.split.length-1)


// Types of functions
// 1) Regular function or function declaration


function sample(){
    console.log("sample");
}

function demo(){
    console.log("demo");
}
sample(demo());       

console.log("")

// Pehle sample call karne ka prayaas kiya
// Magar pehle demo call ho gya


// Callback function: A function which is passed as an argument to another function
// 


// Need of asynchronous
// Faster. Saves times
function sample2(callback){
    console.log("sample");
    callback();
}

function demo2(){
    console.log("demo");
}
sample2(demo2);
console.log("");

// Arrow function  
//    SHORTCUT  ANONYMOUS: chintu ki balcony me shortcut se anonymous aadmi gaya

// Shorter syntax for writing function expressions.
// Shorter, new way for writing function expressions using =>

// ***Do not have their own this context(lexical this)***

const demo3 = () => console.log("demo3");
demo3();
console.log("");

// function test(){
//     return function test(){
//         console.log("test2");
//     }
// }
// test()

// Ye karne se test2() ke andar ka access nahi milega


// function test(){
//     return function test2(){
//         console.log("test2");
//     }
// }
// test()()

function test(){
    return function test2(){
        console.log("test2");
        return function test3(){
            console.log("test3");
        }
    }
}
// test()
// is se test2() ke andar ka access nahi milega
// We need to assign the returned test2() function to a variable, as well

// value = test();
// value();

// Par iss se test3() ke andar ka access nahi milega
// So we again the function returned by calling test2() through value()
// To a variable named value2

value = test();
value2 = value();
value2(); 



