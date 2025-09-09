console.log("JavaScript".length);
let str = "Naveen";
console.log(str.length);

//
console.log("JavaScript"[2]); //starts counting from position 0
console.log("JavaScript".charAt(2));

//
console.log("JavaScript".charCodeAt(2));  //ASCII position of the character from the position 2 
                                          //a-z: 97 to 122 => v is on 118

//
console.log("JavaScript".toLowerCase());
console.log("JavaScript".toUpperCase());

//slice available in JavaScript, not available in Java
console.log("JavaScript".slice(2,-5)); //vaS  --->slice from position 2 to position -6. position -5 is excluded
// JavaScript
// 0123456789   -->starts with 0 from left
//          -1  -->starts with -1 from right
// c=-5 and 5
// t=9 and -1

//substring --> all the negative values will be converted into 0
console.log("JavaScript".substring(2,6));   //vaSc   -->don't include 6
console.log("JavaScript".substring(-2,2));  //--> all the negative values will be converted into 0 --> 0,2 --> Ja

//concat
console.log("Naveen".concat(" Automation").concat(" Labs"));

//split
let lang = "Java_JavaScript_Python";
let arr = lang.split("_");  //split returns the value into an array
console.log(arr);
console.log(arr[0]);
console.log(arr[0],arr[1]);
console.log(arr[0], arr[5]);

//includes
console.log("JavaScript".includes("Java"));  //true
console.log("JavaScript".includes("Hello")); //false

//replace vs replaceAll
console.log("Dev Test Framework Dev".replace("Dev", "JS")); //it will replace only the first element
console.log("Dev Test Framework Dev".replaceAll("Dev", "JS")); //it will replace all elements
console.log("01-01-2019".replaceAll("-", "/"));
 
//trim  
console.log(" hello js ".trim()); //-->it will remove all the spaces before and after, but not the ones inside 
console.log(" hello js ".trimStart());  //-->it will remove the space from the begining
console.log(" hello js ".trimEnd()); //-->it will remove the space from the end

//pad
console.log("Dev".padEnd(10,"*")); //--> adauga la sfarsit "*" pe restul de lungime de 10-3 (Dev are lung 3) =>7 stelute la sfarsit: Dev*******
console.log("Dev".padStart(10,"*")); //-->adauga la inceput 10-3 stelute: *******Dev

//startsWith / endsWith
console.log("Javascript".startsWith("J")); //true
console.log("Java script".endsWith("script"));  //true

//repeat
console.log("Dev".repeat(3)); //-->DevDevDev

//indexOf
console.log("Naveen Automation Labs".indexOf("Automation")); //returns 7
console.log("Naveen Automation Labs".indexOf("N")); //returns 0
console.log("Naveen Automation Labs".indexOf("JS")); //returns -1

//lastIndexOf
console.log("Naveen Automation Labs Naveen".lastIndexOf("Naveen"));

//search
console.log("Naveen Automation Labs".search("Automation")); //returns index of Automation
