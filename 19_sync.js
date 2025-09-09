// JavaScript is single-threaded, meaning it can execute one task at a time. 
// However, it uses both synchronous (sync) and asynchronous (async) operations to handle tasks efficiently.

//Synchronous (Sync) Execution
//   Executes code line by line (blocking).
//   Each task must complete before the next starts.
//   Can cause performance issues if a task takes too long.

//Asynchronous (Async) Execution

//    Non-blocking: Moves to the next task without waiting.
//    Uses callbacks, promises, or async/await to handle tasks.
//    Better for tasks like fetching data, file reading, timers, etc.

// Sync vs Async: Key Differences
//Feature:	    Synchronous	                      Asynchronous
//Execution:	Line by line (blocking)	          Runs in background (non-blocking)
//Performance:	Slower if a task is heavy	      Faster & more responsive
//Example:	    Regular console.log()	          setTimeout(), fetch(), Promises
//Problem:	    Freezes UI if slow	              Requires callbacks or promises

//sync vs async behaviour:
//Sync:
//1 -- done --> fetch 100 users from the API/DB -- 20 secs
//2 -- done -- display user profile --10 secs
//3 -- done
//4 -- done
//end
///blocking behaviour for the user

console.log("start");
for(let i=0; i<1000; i++){
    console.log(i);
}
console.log("end");

//Async: JS allows tasks to be started and continue in the background while the program executes other code
//1 -- fetch user -- 100 users are coming from API/DB --> 20 secs --> callback function: Promises
//2 -- display user profile -- 10 secs
//3 -- fetch order info --5 secs
//4 -- do something else
console.log("----------")

console.log("start");
setTimeout(()=>{
    console.log("time out is done");
}, 5000);
console.log("end");