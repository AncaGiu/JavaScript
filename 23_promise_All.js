// Promise.all() is commonly used when you want to perform multiple asynchronous operations in parallel and wait for all of them to complete before moving on. 

// // case: 1
// //f1 -- resolve
// //f2 -- resolve
// //f3 -- resolve

// const function1 = ()=>{
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=> {
//             // resolve("Data from function 1");
//             const data = [1,2,3,4];
//             resolve(data);   
//         }, 2000);
//     });
// };

// const function2 = ()=>{
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=> {
//             // resolve("Data from function 2");
//             const data = [5,6,7];
//             resolve(data);   
//         }, 2000);
//     });
// };

// const function3 = ()=>{
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=> {
//             // resolve("Data from function 3");
//             const data = [8,9,10];
//             resolve(data);   
//         }, 2000);
//     });
// };

// Promise.all([function1(), function2(), function3()])
// .then(dataArray =>{
//     console.log("All data from diff functions: ", dataArray);
// })
// .catch(error =>{
//     console.log("Error in promise", error);
// });


//case 2:
//f1 -- resolved
//f2 -- rejected
//if one function from all the list(f1,f2 etc) is not fullfilled (promise goes reject) then Promise.all will go on the .catch error block

const getData = ()=>{
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            resolve("Data from getData");
        }, 2000);
    });
};

const getError = ()=>{
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            reject("Error: data is not available from getError");
        }, 2000);
    });
};

Promise.all([getData(), getError()])
.then(dataArray =>{
    console.log("All data fetched: ", dataArray);
})
.catch(error =>{
    console.log("Error occured: ", error);
})