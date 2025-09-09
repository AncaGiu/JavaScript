//array/object  ----> variables

//array:
const numbers = [1,2,3,4,5];
const [a,b,c] = numbers;
console.log(a);
console.log(b);
console.log(c);

const lang = ["JavaScript", "Java", "Ruby", "Python", "GO"];
const [p,q, ...testLang] = lang;    //...testLang is a spread operator
console.log(p);
console.log(q);
console.log(testLang);

//Object:
const user = {
    firstName: "Tom",
    lastName: "Smith",
    age: 30 
};

const {firstName, lastName, city="LA", age} = user;
console.log(firstName);
console.log(lastName);
console.log(age);
console.log(city);

////function params:
////without destructuring
// function printUserName(person){
//     console.log(person.firstName + ' ' + person.lastName);
// }
//  const person = {
//     firstName: "John",
//     lastName: "Doe"
//  };

//  printUserName(person);

 ////with destructuring
 function printUserName({firstName, lastName}){
    console.log(firstName + ' ' + lastName);
 }

 const person = {
    firstName: "Testing",
    lastName: "Automation"
 };

 printUserName(person);