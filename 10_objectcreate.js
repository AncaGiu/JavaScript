//1. Object Literals: {}
const user = {
    name: "Michael",
    age: 25,
    country: "USA",
    occupation: "Engineer"
};

console.log(user.name);
console.log(user.occupation);

//2. Constructor Function:

//A constructor in JavaScript is a special function used to create and initialize objects. 
//It acts as a blueprint(template) for creating multiple instances of similar objects.

//How It Works:
//A constructor function starts with a capital letter (by convention).
//Inside the constructor, "this" refers to the newly created object.
//You use the "new" keyword to create a new object from it.

function Car(brand, model, price){
    this.brand = brand;
    this.model = model;
    this.price = price;
}

const c1 = new Car("BMW", "520d", "10000"); //se creeaza obiectul c1
const c2 = new Car("Audi", "Q7", 12000);  //se creeaza obiectul c2
console.log(c1.brand + " " + c1.model + " " + c1.price);
console.log(c2.brand + " " + c2.model + " " + c2.price);

//3. Class style:
class Customer{
    constructor(name, product){
        this.name = name;  //Instance variable
        this.product = product;
    }

    addToCart(){
        console.log(`${this.product} added to cart`);
    }
}
const cust1 = new Customer("Naveen", "Mac book pro");
console.log(cust1.name);
console.log(cust1.product);
cust1.addToCart();

//4. Object.create(): with some prototype object.
const employeePrototype = {
    printInfo:function(){
        console.log(`hello, emp name is ${this.name}`)
    }
};

const e1 = Object.create(employeePrototype);
e1.name = "Tom";
e1.printInfo();

//4. using Factory Functions: returns an object.
function createDepartment(deptName, hod){
    return{
        deptName: deptName,
        hod: hod,
        getDepartementInfo:function(){
            console.log(`hello, dept name is ${this.deptName} and hod is ${this.hod}`)
        }
    }
}
const dept1 = createDepartment("Physics", "H C Verma");
const dept2 = createDepartment("Maths", "R C Sharma");
dept1.getDepartementInfo();
dept2.getDepartementInfo();

console.log(dept1.deptName + " " + dept1.hod);

