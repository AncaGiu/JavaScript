//Reverse a Number: 123 -->321
//12345 --> 54321/10
function reverseNumber(num){//123
    //0-9: same number
    if(num>=0 && num<=9){
        return num;
    }

    let reverseNum = 0;
    while(num!=0){
        reverseNum = reverseNum * 10 + (num%10);//0+(123%10) =>0+3
                                                //3*10+(12%10) =>30+2
                                                //32*10+(1%10) =>320+1
        num = Math.floor(num/10);//123/10=12/10=1/0=0.1=>0   ////Math.floor ->pastreaza ce e inainte de virgula
    }
    return reverseNum; //321
}

console.log(reverseNumber(1));
console.log(reverseNumber(9));
console.log(reverseNumber(123));
console.log(reverseNumber(1234489990));