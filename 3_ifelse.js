function checkAge(age){
    if (age >= 18){
        console.log(" You are old enough to vote.");
    } 
    else{
        console.log("Sorry, you must be 18 or older to vote.")
    }
    
}

checkAge(10);
checkAge(18);
checkAge(0);
checkAge(-1);
checkAge(1.1);

//
function checkNumber(number){
    if(number > 0) {
    console.log("number is +ve");
    }
    else if(number < 0){
        console.log("number is -ve");
    }
    else{
        console.log("number is zero");
    }
}

checkNumber(-1);    
checkNumber(10);
checkNumber(0);

//nested if-else
//Nested if-else (One Condition Inside Another)
//Used when one condition depends on another condition.
//If the outer if is true, then the inner if is checked.
function checkGrade(score){
    let grade;
    if(score >= 90){
        grade = 'A';
    }
    else{
        if(score >= 80){
            grade = 'B';
        }
        else{
            if(score >= 70){
                grade = 'C';
            }
            else{
                grade = 'D';
            }
        }
    }
console.log("grade is:", grade);
}

checkGrade(90);

// //
// let browser = "chrome";
// if(browser == "chrome"){
//     console.log("launch chrome");
// }
// if(browser == "edge"){
//     console.log("launch edge");
// }
// if(browser == "firefox"){
//     console.log("launch firefox");
// }
// else{
//     console.log("pls pass the right browser...");
// }

//if -elseif : this example checks each condition until the end. As soon as one condition is true, the rest are skipped.
//if-elseif Ladder (Multiple Independent Conditions)
//Used when checking multiple independent conditions.

let browser = "safari";
if(browser == "chrome"){
    console.log("launch chrome");
}
else if(browser == "edge"){
    console.log("launch edge");
}
else if(browser == "firefox"){
    console.log("launch firefox");
}
else{
    console.log("pls pass the right browser...");
}
