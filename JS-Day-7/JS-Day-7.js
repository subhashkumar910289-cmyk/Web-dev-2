
const heading = document.getElementById("myHeading");
console.log(heading);

// heading ke Color ki styling manipulate karenge
heading.style.color = "tomato";

// heading ka bg color ki styling ko manipulate karenge
heading.style.backgroundColor = "yellow";

// heading.style.background = "yellow";
//  Se bhi ho gya tha 

// heading ka text content hi change kardenge
heading.textContent = "Hello students!";

const subHeading = document.getElementsByClassName("subHeading");
console.log(subHeading);

for (let i=0; i<subHeading.length; i++){
    subHeading[i].style.color = "cyan";  
}

// subheading ek array samajh lo

// basically when we ran
// const subHeading = document.getElementsByClassNames("subHeading");

// document.getElementsByClassName("subheading");
//   returns an ARRAY containing all the elements
//     having the className "subheading"

// Now, what we want to do is  that
//  We want to access each element inside the array subHeading
//  and change the styling of each element

// For this, we can run a for loop so as to iterate over each element
// inside the array subheading and then change the styling of color(text color)
const content = document.querySelector("#content p");
console.log(content);

// NOTE: querySelector returns the first target
// Matlab agar content naam ki id waale element me 
// do direct children wale <p> hain to sirf pehle wala <p> select hoga

content.style.fontSize = "70px";