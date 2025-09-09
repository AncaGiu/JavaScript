//Array & 10 Most Important Arrays Functions in JavaScript
//Declaration of an array
let myArray = []; //An empty array
let numbers = [1, 2, 3, 4, 5]; //An array with numbers
let fruits = ["apple", "banana", "orange"]; //An array with strings

let lang = ["Java", "Python", "JS"];
//1. push: add at the end of the list
lang.push("Ruby", "HTML", 2);
console.log(lang);

//2. pop: remove the last element
numbers.pop();
console.log(numbers);

//3. shift: remove the first element and return it
let firstFruit = fruits.shift();
console.log(firstFruit);
console.log(fruits);

//4. unshift: adds elements at the beginning of the list and returns the number of the elements
let colors = ['red', 'green', 'black', 'white'];
console.log(colors.length);
colors.unshift('blue', 'pink');
console.log(colors);
console.log(colors.length);

//5. splice: indicate the position you want to start to remove, the nr of elements removed, and the new added elements
let animals = ['dog', 'cat', 'bird', 'fish'];
animals.splice(1, 2, 'bear','elephant')
console.log(animals);

//6. slice: returns an array that contains the First indicated element but Excludes the last indicated element
let pop = [1,2,3,4,5];
let newPop = pop.slice(1,4); //includes the elem from position 1(the counting starts from 0), but excludes the elem from position 4
console.log(newPop);

//7. concat: adds 2 arrays and store in one single array
let fr = ['apple', 'banana', 'kiwi'];
let num = [1,2,3,4,5];
let mixedArray = fr.concat(num);
console.log(mixedArray);

//8. indexOf: returns the first position of an element in the list; or -1 if the element is not in the list
let color = ['green','red', 'blue', 'yellow', 'red'];
let indexRed = color.indexOf('red');
console.log(indexRed);
let indexAnca = color.indexOf("Anca");
console.log(indexAnca);

//2nd red index:
let redSecondIndex = color.indexOf('red', color.indexOf('red')+1); //starts to search from the position of the first 'red' + 1
console.log(redSecondIndex);

//9. includes: verifies that one of the elements are included in the list and returns a boolean value
let test = ["admin", "customer", "seller", "vendor"];
let flag = test.includes("admin", "Anca");
console.log(flag);

//10. forEach: parses each value from an array
let n = [1,2,3,4,5,6,7];
n.forEach((e) => {
    console.log(e*2);
})