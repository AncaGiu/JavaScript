//Class is representing the Blueprint(plan or template) for creating the objects. 
//Class includes properties and methods(behaviours) that are the same for each object

//Key Components:
//class	-Declares a new class
//constructor()	-A special method for initializing new objects
//this	-Refers to the current object being created
//methods	-Functions defined inside the class

//Why use classes?
//Easier to organize code (especially in large apps)
//Supports object-oriented principles like inheritance
//Cleaner than writing plain constructor functions

class Car{

    constructor(name, price, model, color){  //I have created Car class having 4 variables (name, price, model and color)
        this.name = name;
        this.price = price;
        this.model = model;
        this.color = color;
    }
    refuel(){               //this is the method of the class
        console.log(this.name + " car is refueled");
    }
}

//'new' keyword: to create the object
const c1 = new Car("BMW", 100, "520d", "Black"); //c1 is the object reference variable, where the object is Car

console.log(c1.name);
console.log(c1.price);
console.log(c1.model);
console.log(c1.color);
c1.refuel();

const c2 = new Car("Honda", 20, "X500", "Red"); 

console.log(c2.name);
console.log(c2.price);
console.log(c2.model);
console.log(c2.color);
c2.refuel();

//!!we cannot create a double constructor(constructor cannot be overloaded) in a class, in JavaScript