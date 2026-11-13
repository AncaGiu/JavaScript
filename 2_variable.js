console.log("hello world!!!");

// 1. var: old way
// ES6
// scope: var
// functionally/locally + global scope
// var has function scope, so it ignores block scope (bad for predictable behavior).

//Scope Recap:

//Function Scope (var) → Variables exist inside the function, but var ignores block scope.
//Block Scope (let & const) → Variables exist only inside {} (if, loops, functions, etc.).

var x = 10;
function test(){
    var y = 20;
}
console.log(x)

var pop = "hi js";
function rel(){
    var top = "hello js";
    console.log(top);
}
rel();
console.log(pop);

var browser = "chrome";
var browser = "firefox";  //redeclaration 
browser = "edge";  //reinitialisation
console.log(browser);

var g; //undefined
console.log(g);
g = "hello world";
console.log(g);

//issue with var
var flag = "hei anca"; // Global scope
var t1 = 4;
if (t1 > 3){
    var flag = "hey tom";  // Redeclares and reassigns `flag`
}
console.log(flag);  //prints "hey tom", because flag was overwritten.

//let :
//scope: block scoped
//{}
let m = "hey naveen";  // Declared in global scope
let time = 4;
if (time > 3){
    let mesg = "hey how are you?"; // Block-scoped variable
    console.log(mesg); // Accessible inside the block
}
//console.log(mesg); //  Uncommenting this will cause an error (mesg is not defined)
console.log(m);      // "hey naveen" (Accessible because `m` is in global scope)

////var can be reinitialised and redeclared; let can be redeclared, but cannot be reinitialised

//Redeclared	 Declaring a variable again using the same keyword (var allows this, but let & const don’t).	var a = 5; var a = 10; (✅ Works)
//Reinitialized	 Assigning a new value to an existing variable (allowed for var & let, but not const).	        let b = 5; b = 10; (✅ Works)

let len = 4;
len = 3;
console.log(len);

//const: 
const mg = "hey naveen";
//mg = "hey tom";
console.log(mg);

const days = 7;
//days = 10;
console.log(100 * days);