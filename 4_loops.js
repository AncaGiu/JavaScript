//for loop
//1 to 10
for(let i=1; i<=10; i++){
    console.log(i); //1 2 3 4 ....10
}
console.log("--------");

//for ..of loop
//for...of (Iterates Over Values)
//Used for iterating over iterable objects like arrays, strings, maps, sets, etc.
//Returns values directly instead of keys/indexes.
//Recommended for arrays.
const array=[1,2,3,4,5];
for(const e of array){
    console.log(e);
}
console.log("--------");
//
for(let i=0; i<array.length; i++){
    console.log(array[i]);
}
console.log("the length of the array = ", array.length);
console.log("--------");

//while: 1 to 10
let p = 1;
while(p<=10){
    console.log(p);
    // p++;
    // ++p;
    p=p+1;
}
console.log("--------");
//
let l = 2;
while(l<=10){
    console.log(l); //2 4 6 8 10
    l = l+2; 
}
console.log("--------");

//do-while
let h = 1;
do{
    console.log(h);
    h++;
}
while(h <= 10);
console.log("--------");

//break:
//1 to 100: print "hi" when you see the multiplication of 5 and break:
let num = 1;
while(num <= 100){
    if(num % 5 == 0){
        console.log("hi-", num);
        break;
    }
    num++;
}
console.log("--------");

//
const browser = ["firefox", "chrome", "edge", "IExplorer"];
for(const e of browser){
    if(e == "edge"){
        console.log("launch edge");
        break;
    }
}
console.log("--------");

//for..in loop on object
//for...in (Iterates Over Indexes or Keys)
//Used for iterating over object properties or array indexes.
//Returns keys (indexes in an array, property names in an object).
//Not recommended for arrays (use for...of instead).
const user={
    name: "John Doe" ,
    age: "30" ,
    city: "New York"
}
for(const cheie in user){
    console.log(cheie, ":", user[cheie]);
}
console.log("--------");

const br = ["firefox", "chrome", "edge", "IExplorer"];
for(element in br){
    console.log(element, ":", br[element]);
}



