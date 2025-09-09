
// The fetch() function in JavaScript is used to make HTTP requests to a server and retrieve data asynchronously. 
const fetchUserInfo = async ()=> {   //async makes the function asynchronous, allowing the use of await.
    try{
    const response = await fetch("https://reqres.in/api/users?page=2"); //async step-> wait the async step to end 
                                                                        //fetch() is an asynchronous function that returns a Promise
                                                                        //await pauses execution until the Promise resolves.
                                                                        //The response contains HTTP metadata (status, headers, etc.)

    if(!response.ok){     //response.ok checks if the HTTP request was successful (status 200-299)
        throw new Error('user data not found...'); //If not, an error is thrown, which is caught in the catch block.
    }

    //parse json response:
    const userData = await response.json(); //async step:   //response.json() converts the response body to a JavaScript object.
                                                            //await ensures we wait for the parsing before moving forward.
    console.log(userData);
    }
    catch(error){      //If an error occurs (e.g., network failure, API down), it is caught and logged
        console.log("Error: ", error);
    }
}

//call the function:
fetchUserInfo();




