//arrow function with 1 parameter-> (num) -> you can use 1 parameter without the () also
const square = (num) => num * num;  
const result = square(5);
console.log(result);

//arrow function with no parameter-> ()
const mesg = () => "hello JS";  
console.log(mesg());

//arrow function with 2 parameters-> (a,b)
const add = (a,b) => a + b;     
console.log(add(4,5));

//object parameters:
const getFullName = (person) => `${person.firstName} ${person.lastName}`;

const person={
    firstName: 'Naveen',
    lastName: 'Automation Lab'
}
const fullName = getFullName(person);
console.log(fullName);

//default paramaters:
const greet = (username = "guest", age = 0) => `Hello ${username}! You are ${age} years old.`;

const g1 = greet();
console.log(g1);

const g2 = greet("Tom", 30);
console.log(g2);

//rest parameters ... varargs -> uses () and ... -> you can give a list of values to one parameter
const sum = (...numbers) => numbers.reduce((acc , num) => acc + num, 0);
const total = sum(1,2,3,4,5);
console.log(total);

//2 different parameters:
const browserInfo = (browser = "chrome",...details) =>{
    console.log(`Browser: ${browser}`);
    console.log(details);
}

browserInfo();
browserInfo("Firefox", "11.23", "Mozzila", "Headless");

//function in an arrow function
//max number using Math
const findMaxNumber = (a,b,c) => {
    return Math.max(a,b,c);
} 
const maxValue = findMaxNumber(10,20,30);
console.log(maxValue);
