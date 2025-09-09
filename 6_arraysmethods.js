//1. map: Calls a defined callback function on each element of an array, and returns an array that contains the results.
let numbers = [1,2,3];
let doubleNumbers = numbers.map((e) => e * 2);
console.log(doubleNumbers);

//F -> C
//(F-32) * (5/9)
let fahTemp = [32, 68, 86, 104, 212];

function fahToCel(fah){
    return((fah-32) * (5/9));
}
let celTemp = fahTemp.map(fahToCel);
console.log(celTemp);

//2. filter: Returns the elements of an array that meet the condition specified in a callback function.
let num = [1,2,3,4,5,6,7,8,9,10];
let evenNumber = num.filter((e) => e % 2 === 0);
console.log(evenNumber);

let employee = [
    {name:"John", age:30, gender:"male"},
    {name:"Bob", age:35, gender:"male"},
    {name:"Lisa", age:40, gender:"female"},
    {name:"Priya", age:25, gender:"female"},
    {name:"Peter", age:55, gender:"male"},
    {name:"Maria", age:55, gender:"female"}
];
let femaleEmpOver30 = employee.filter((emp) => {
    return emp.gender === "female" && emp.age > 30;
});
console.log(femaleEmpOver30);

//3. reduce: reduces the array to one value that results after a condition
let numb = [1,2,3,4,5]; //15
let sum = numb.reduce((acc,num) => acc+num, 0); //acc=valoare finala; num=fiecare valoare din array ul numb; 0=valoarea initiala a lui acc
console.log(sum);
//1st --->0+1 = 1 ;acc+num = acc
//2nd --->1+2 = 3
//3rd --->3+3 = 6
//4th --->6+4 = 10
//5th --->10+5 = 15

//max number in the array:
let top = [10,5,25,8,30,15];
let maxNumber = top.reduce((max,num) => { //max=valoare acumulta/finala; num=fiecare valaoare din array ul top
    if (num>max){
        return num;
    }
    else{
        return max;
    }
}, top[0]); //top[0]= valoarea initiala a lui max, respectiv prima val din array ul top
console.log(maxNumber);

//min number in the array:
let minNumber = top.reduce((min,num) =>{
    if(num<min){
        return num;
    }
    else{
        return min;
    }
}, top[0]);
console.log(minNumber);

//cart: name, price-> total value of the price elements
let cartItems = [
    {name:"Jeans", price:500},
    {name:"Shirt", price:300},
    {name:"Shoes", price:1000},
    {name:"Hat", price:100},
    {name:"Tshirt", price:400}
];
let totalCost = cartItems.reduce((total,item) => total + item.price, 0);
console.log(totalCost);