//you can run the console methods in Terminal(using the command "node") or in Debug Console(at "Run" from the Up Barcode)


// console.log("Hello world!");
// console.error("array error");
// console.warn("this an warning!!");
// console.info("this is my JS code");


// //////print an object:
const user = {
    name: "john",
    age: 34,
    city: "Bangalore",
    country: "India"
};

const user1 ={
    name: "lisa",
    age: 20,
    city: "Timisoara",
    country: "Romania",
};

// console.log(user);
// console.table(user);
// console.table({user, user1});


// //////print a group 
// console.group("Login feature");
// console.log("reset pwd");
// console.log("error login mesg");
// console.log("enter username/password");
// console.groupEnd();

// //////check the time is taking a specific task:
// console.time("print 1 to N values");
// for (let i=1; i<=10000; i++){
//     console.log(i);
// }
// console.timeEnd("print 1 to N values");

// //////clear the terminal:
// console.log("reset pwd");
// console.log("reset pwd");
// console.log("reset pwd");
// console.log("reset pwd");
// console.clear();

// //////count  the nr of of a log printed:
// console.count("reset pwd");
// console.count("reset pwd");
// console.count("reset pwd");
// console.count("reset pwd");

// ////// assert-> if a condition is not met(true) then it prints the error message. else, if the condition is true, no message is printed
// // assert -> afiseaza un mesaj de eroare daca conditia data din assert nu este indeplinita
// console.assert(10===20, "this is FAILED");

// let flag = false;
// console.assert(flag, "this is FAILED");

// //////trace a function - start line code and end line code of the function
// function testMyJob(){
//     console.trace();
// }
// testMyJob();


///////print message as a css selector
// you can run this code in the Browser's DevTools page: Inspect- Console -paste the code bellow
console.log("%c I love JavaScript coding!",   //%c -->declares the css selector 
                "color: white; background-color: blue; border: solid");
