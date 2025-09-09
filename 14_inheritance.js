//grandparent class:
class Automobile{
    constructor(chasisNUmber){
        this.chasisNUmber = chasisNUmber;
    }
    useAeroDynamic(){
        console.log("Automobile -- aerodynamic " + this.chasisNUmber);
    }
}

//parent (Super class):
class Vehicle extends Automobile{
    constructor(make, model, year){
        super(1000);
        this.make = make;
        this.model = model;
        this.year = year;
    }
    
    getInfo(){
        return `${this.make}, ${this.model}, ${this.year}`;
    }
    startEngine(){
        console.log("Starting engine..." + this.make);
    }
    stopEngine(){
        console.log("Stoping engine...");
    }

}
//child (Sub class):
//a child cannot have multiple parents classes , it ca only have one parent
class Car extends Vehicle{
    constructor(make, model, year, fuelType){
        super(make, model, year); //call the parent class constructor
        this.fuelType = fuelType;
    }

    driverCar(){
        console.log("driving the car " + this.model + " " + this.fuelType);
    }
}

//child (Sub class):
class Truck extends Vehicle{
    constructor(make, model, year, loadingCapacity){
        super(make, model, year); //call the parent class constructor
        this.loadingCapacity = loadingCapacity;
    }

    driverTruck(){
        console.log("drinving the truck " + this.model + " capacity " + this.loadingCapacity);
    }
}

//creating the objects(instances): 'new' keyword:
const car = new Car("Honda", "Civic", 2023, "Petrol");
const truck = new Truck("Tata", "Sumo", 2020, 100);

car.startEngine();
console.log(car.getInfo());
car.driverCar();
car.useAeroDynamic();
console.log(car.chasisNUmber);

console.log("-------");

truck.startEngine();
console.log(truck.getInfo());
truck.driverTruck();
//truck.driverCar(); // truck and car are siblings, they cannot share methods

//Key Concepts shown in this code:
//Inheritance (extends)
//Constructor chaining (super())
//Method Overriding (not done here but possible)
//Class relationship: Grandparent → Parent → Child
//Creating objects using new
