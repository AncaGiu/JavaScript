//Method Overloading is not possible in JavaScript

function print(){
    console.log("hi");
}
//print(); //it always run the latest print() function

function print(name){
    console.log("hi" + name);
}

function print(name, age){
    console.log("Hello ", name, "age ", age);
}
//calling
print();
print("Naveen");
print("Naveen", 20);

//run test cases on remote machine:
//browserName, browserVersion, remoteExecution

function displayBrowserInfo(browserName, browserVersion, remoteExecution){
    if (typeof browserVersion === 'number' && typeof remoteExecution === 'boolean'){
        console.log(`name: ${browserName}, version: ${browserVersion}, remote exec: ${remoteExecution}`);
    }
    else if (typeof browserVersion === 'number'){
        console.log(`name: ${browserName}, version: ${browserVersion}`);
    }
    else{
        console.log(`name: ${browserName}`)
    }
}

displayBrowserInfo("Crome", 115, true);
displayBrowserInfo("firefox", 79);
displayBrowserInfo("Safari")

//same project but with nested if-else:
function displayBrowserInfo2(browserName, browserVersion, remoteExecution){
    if (typeof browserVersion === 'number' && typeof remoteExecution === 'boolean'){
        console.log(`name: ${browserName}, version: ${browserVersion}, remote exec: ${remoteExecution}`);
    }
    else {
        if (typeof browserVersion === 'number'){
            console.log(`name: ${browserName}, version: ${browserVersion}`);
        }
        else {
            console.log(`name: ${browserName}`);
        }
    }
}

displayBrowserInfo2("mozzila", 11, false);
displayBrowserInfo2("chrome", 12);
displayBrowserInfo2("chrome");