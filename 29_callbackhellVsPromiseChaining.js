// CallBack Hell Promise Chaining

// Start the coffee machine.
// Grind coffee beans.
// Boil water.
// Pour boiling water into a cup.
// Add ground coffee to the cup.
// Stir the coffee.
// Enjoy you coffee!

function startCoffeeMachine() {
    return new Promise((resolve) => {
        console.log("Starting the coffee machine...");
        setTimeout(() => {
            console.log("Coffee machine is ready.");
            resolve("coffee machine is ready");
        }, 2000);
    });
}

function grindCoffeeBeans() {
    return new Promise((resolve) => {
        console.log("Grinding coffee beans...");
        setTimeout(() =>{
            console.log("Coffee beans are ground.");
            resolve("ground coffee");
        }, 1000);
    });
}

function boilWater() {
    return new Promise((resolve) =>{
        console.log("Boiling water...");
        setTimeout(() => {
            console.log("Water is boiled.");
            resolve("boiled water");
        }, 1500);
    });
}

function pourBoilingWaterIntoCup(boiledWater) {
    return new Promise((resolve) =>{
        console.log("Pouring boiling water into a cup...");
        setTimeout(() => {
            console.log("Boiling water is in the cup.");
            resolve(boiledWater + ' in cup');
        }, 500);
    });
}

function addCoffeeToCup(groundCoffee) {
    return new Promise((resolve) => {
        console.log("Adding ground coffee to the cup...");
        setTimeout(() => {
            console.log("Coffee is added to the cup.");
            resolve("coffee is added to " + groundCoffee);
        }, 500);
    });
}

function stirCoffee(coffeeInCup) {
    return new Promise((resolve) => {
        console.log("Stirring the coffee...");
        setTimeout(() => {
            console.log("Coffee is stirred.");
            resolve("enjoyable " + coffeeInCup);
        }, 300);
    });
}

function enjoyCoffee(finalCoffe) {
    console.log("Enjoying my " + finalCoffe);
}

//promise chaining:
startCoffeeMachine((coffeeMachineStatus) =>{ //stocheaza resultatul functiei startCoffeeMachine() in var "coffeeMachineStatus"
    console.log(coffeeMachineStatus);
    return grindCoffeeBeans(); //continua cu functia grindCoffeeBeans()
})
.then((groundCoffee) =>{       //then corespunde raspunsului resolved fctiei de mai sus grindCoffeeBeans()
    console.log(groundCoffee)  //afiseaza raspunsul resolved al fctiei grindCoffeeBeans()
    return boilWater();
})
.then((boiledWater) =>{
    console.log(boiledWater);  //afiseaza: Water is boiled.
    return pourBoilingWaterIntoCup(boiledWater);
})
.then((waterInCup) => {
    console.log(waterInCup);  //afiseaza raspunsul resolved al fctiei pourBoilingWaterIntoCup()->(boiledWater + ' in cup')= boiled water in cup
    return addCoffeeToCup(waterInCup);
})
.then((coffeeInCup) => {
    console.log(coffeeInCup);  //afiseaza rasp resolved al fctiei addCoffeeToCup()->("coffee is added to " + waterInCup)= coffee is added to boiled water in cup
    return stirCoffee(coffeeInCup);
})
.then((finalCoffee) =>{    //returneaza rasp fctiei stirCoffee() ->("enjoyable " + coffeeInCup) = enjoyable coffee is added to boiled water in cup
    enjoyCoffee(finalCoffee); //afiseaza ("Enjoying my " + finalCoffe) = Enjoying my enjoyable coffee is added to boiled water in cup
})

.catch((error) =>{
    console.log("Error occured ", error);
});
