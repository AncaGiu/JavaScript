//1. every(): returns true if all the elements from the list return true to a condition
let num = [1,2,3,4,5,30];
let flag = num.every((e) => e<10);
console.log(flag);

//2. some(): at least one of the arrays elements return true to a condition
let number = [1,2,3,4,5];
let fg = number.some((e) => e%2 === 0);
console.log(fg);

//3. find(): returns the First element from the array that is achieving the condition
let total = [1,2,3,5,7];
let fe = total.find((e) => e%2 === 0);
console.log(fe);

//4. indexOf(): returns the position of the searched element; retunrs -1 if the element is not in the array
let arry = ["apple", "banana", "mango", "pear"];
let indexOfStr = arry.indexOf("mango");
console.log("indeox of mango is:", indexOfStr);

//5. lastIndexOf(): returns the last index position of an element that is present several times in the array
let fruits = ["apple", "banana", "mango", "pear", "apple"];
let lastApple = fruits.lastIndexOf("apple");
console.log(lastApple);

//6. reverse(): returns the array elements in the reversed order
let frts = ["apple", "banana", "mango", "pear"];
let revFruits = frts.reverse();
console.log(revFruits);

//7. sort(): sorts elements in alphabetical order
let products = ["macbook", "imac", "samsung", "123test", "Tshirt"]; //first numbers, then capital letters, then alphabetical order
let proSort = products.sort();
console.log(proSort);