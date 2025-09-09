//1. Function Declaration

function add(a,b){   //a,b are parameters
    return a+b;
}

function print(){
    console.log("Hi, this is JS")
}

const sum = add(5,6);  //5,6 are values or arguments
console.log(sum);

print();

//2. Function Expression: Annonymous function
const multiply = function(x,y){  //function has no name; multiply will be the name of the function 
    return x*y;
}
const mul = multiply(5,6);
console.log(mul);

//3. Arrow function expression: Annonymous function
const divide = (t1,t2) => t1/t2;
const div = divide(20,2);
console.log(div);

//4. Function Constructor
const substract = new Function('a', 'b', 'return a-b;'); // you have to start with the function body -> 'return a-b;'
const subs = substract(10,2);
console.log(subs);

//5.IIFE :Immediately Invoked Function Expression
(function(){
    console.log("the server is running on port 3000");
})
();

//6. Generator Function: function* and yield keyword
function* generateNumbersSequence(){
    yield 1;
    yield 2;
    yield 3;
    yield 4;
}
const generator = generateNumbersSequence();
console.log(generator.next().value);
console.log(generator.next().value);
console.log(generator.next().value);
console.log(generator.next().value);

//7. Annonymous function: no specific name

//method 1:
// const numbers = [1,2,3,4,5];
// const squareNumbers = numbers.map(function(e){
//     return e * e;
// });
// console.log(squareNumbers);

//method 2:
const numbers = [1,2,3,4,5];
const squareNumbers = numbers.map((e) => {
    return e * e;
});
console.log(squareNumbers);

//8. Recursive function: function that recalls itself 4 ->4*3*2*1=24 
function factorial(n){
    if(n===0 || n===1){
        return 1;
    }
    else{
        return n*factorial(n-1);
    }
}
console.log(factorial(4));
console.log(factorial(5));
console.log(factorial(0));

//9. Higher-Order Function: a function calls another function
function addition(a,b){
    return a+b;
}

function multiplication(a,b){
    return a*b;
}

function operate(funcName, a, b){
    return funcName(a,b);
}

const s = operate(multiplication, 4, 5);
console.log(s);
