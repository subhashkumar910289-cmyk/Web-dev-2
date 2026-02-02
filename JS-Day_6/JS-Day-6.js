// Object: A non-primitive(reference) data type
// Reference datatype: Stored and accessed by reference not value

// Collection of key-value pairs
// keys are also known as properties
// Keys are always string
//  Even if we use a number, it will be converted to string

let arr = ["name", "address", 3456]
// Yaha map(), reduce(), filter() nahi chal payega. Difficult


// Accessing values in an object
// 2 Ways
// 1) obj.keyName  2) obj["keyName"]
//  NOTE: 2) me quotes mat bhoolna


obj = {
    1: "krish",
    2: "Daksh",
    3: "Saini_Birather"
}
console.log(obj)
console.log("")

let user = {
    fullName: "S.P. Acharya",
    address: {
        city: "Gurugram",
        state: "Haryana"
    },
    demo: function(){
        return "demo function";
    },
    mobileno: 1234567890,
    favColor: ["blue", "green", "red"]
}
console.log(user.fullName, user.address, user.address.city, user.favColor[1]
    , user.demo()
);
console.log("");

// Object Methods


// 1) Object.keys(objName)
//      Access all the keys of an object 
//       **VERY IMPORTANT**
//          RETURNS ALL THE KEYS IN AN ARRAY

 
// 2) Object.values(objName)
//       Access all the values of an object
//        **VERY IMPORTANT**
//           RETURNS ALL THE VALUES IN AN ARRAY

console.log(Object.keys(user))

// 3) Object.entries(objName)
// 
//   RETURNS an array 
console.log()
// Fake Rest API
// openweathermap

// 4) Object.freeze(objName)
//    If we freeze an obj
//       We can not add a new key-value pair
//       and also CANNOT change an existing one


// 5) Object.seal(objName)
//    If we seal an obj
//      We cannot add
//      But we CAN Change

// Ques** Difference between Object.freeze(objName)
//         and Object.seal(objName)

// Dekho Bhaiya
//  Object.freeze(objName) me na hi add kar sakte hain aur na hi existing
//    ko change     (key-value pair ko)

// Object.seal(objName) me ham add to nhi kar salte but
//  change kar sakte hain existing ko  (key-value pair ko)