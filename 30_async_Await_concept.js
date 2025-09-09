// async-await - modern way of handling async calls/steps
// used with promises
// async keyword - before function name
// await keyword/operator: async steps

// async function(){
// it will always return a promise - mandatory - resolved/rejected
// step1 - sync - no need of await
// await step2 - async - time - await - 5 sec
// await step3 - async 
// }

// function() {
// -can not write await step if it is normal function
// }

// async function(){
// return 42; - wrapped 42 in the resolved promise and then return
// }

// async function(){
// throw new Error("messg"); - wrap the error in a rejected promise and return
// }

// async function(){
//  -dont have any await (async) steps - YES it it possible
// }

// function f1(){
// return new Promise(resolve() =>{return 42;})
// }
// async f2(){
// await f1(); - async step - returning a promise
// }

// async function getUserData(){
// await fetch data - async - 5 sec
// log("get the data"); - sync
// await writing data in DB/file - Async - 10 sec
// const var = 10; - sync
// }


// ///// async function without await
// async function f1(){
//     console.log("this is async function without await step");
//     return 42; //return a promise(resolved) on top of 42
// }

// f1()
// .then(result => {
//     console.log(result);
// });


// ///// async function without await but with error:
// async function f2(){
//     console.log("this is an async function with error");
//     throw new Error("this is my error"); //return a promise(rejected)
// }

// f2()
// .catch(error =>{
//     console.log(`the error message ${error}`);
//     // console.log("the error message: ", error);
// })

//// async function with a resolved/rejected promise:
function getInfo(){
    return new Promise((resolve, reject) =>{
        const randomNumber = Math.random();
        setTimeout(() =>{
            if(randomNumber < 0.5){
                resolve(randomNumber);
            }
            else{
                reject(new Error("wrong value error"));
            }
        }, 2000)
    })
}

//create async function which is calling getInfo()
async function getNumberInfo(){
    try{
        const result = await getInfo(); //async step
        console.log("Result: ", result);
    }
    catch(error){
        console.log("Error: ", error)
    }
}

//call getNumberInfo():
getNumberInfo();

//1. O fctie ce are Keywordul async poate sa nu contina await 
//2. O fctie async returneaza obligatoriu un promise
//3. O fctie normala nu poate contine await
//4. Keywordul await se atribuie unei fctii care este async