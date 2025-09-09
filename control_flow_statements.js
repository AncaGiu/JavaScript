// https://www.geeksforgeeks.org/control-flow-statements-in-programming/
//Conditional Statements in Programming:
//1. If Statement
let a = 5;
if (a === 5) {
    console.log("a is equal to 5");
}

//2. if-else Statement
let b = 10;
if (b === 5) {
    console.log("b is equal to 5");
}
else {
    console.log("b is not equal to 5");
}  

//3. if-else-if Statement
let c = 15;
if (c === 5) {
    console.log("c is equal to 5");
} else if (c === 10) {
    console.log("c is equal to 10");
} else {
    console.log("c is not equal to 5 or 10");
}

//4. Ternary Operator or Conditional Operator
let d = 10;
console.log(d === 5 ? "d is equal to 5" : "d is not equal to 5");

//5. Switch Statement in Programming:
//In languages like C, C++, and Java, a switch statement is used to execute one block of code from multiple options based on the value of an expression.

let e = 10;
switch(e) {
    case 5:
        console.log("e is equal to 5");
        break;
    case "10":
        console.log("e is equal to 10");
        break;
    default:
        console.log("e is not equal 5 or 10");
}
   
//Looping Statements in Programming:
//1. For Loop
for (var i = 0 ; i < 5; i++) {
    console.log(i);
}

//2. While Loop
let count1 = 0;
while (count1 < 5) {
    console.log(count1);
    count1++;
}

//3. Do-while Loop
let count2 = 0;
do {
    console.log(count2); // Print the current value of count
    count2++;            // Increment count by 1
} while(count2 < 5);     // Continue looping as long as count is less than

//4. Nested Loops 
for (let elem1 = 0; elem1 < 2; elem1++){
    for (let elem2 = 0; elem2 <3; elem2++){
    console.log(`elem1 = ${elem1} elem2= ${elem2}`)
    }
}

//Jump Statements in Programming:
//1. Break Statement
for (elem3 = 0; elem3<10; elem3++){
    if (elem3 === 5) {
        break;
    }   
    console.log(elem3 + " ");
}

//2. Continue Statement
//The continue statement is used to skip the current iteration of a loop and proceed to the next iteration.
for (elem4 = 0; elem4<10; elem4++){
    if (elem4 % 2 === 1) {
        continue;
    }
    console.log(elem4 + " ");
}

//3. Return Statement
//The return statement is used to exit a function and optionally return a value to the caller.
function isEven(N){
    return N % 2 === 0;
}
let N = 5;
if (isEven(N)){
    console.log("N is even");
} else {
    console.log("N is odd");
}