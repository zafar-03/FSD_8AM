/*
// Name Function / Normal Function 
// 1.  without Argument and without return type 
function greeting(){
    console.log("Hello Everyone!!");
}

// 2.  with Argument and without return type 
function welcome(fname,lname){
    console.log(`Hello ${fname} ${lname}.`);
}

// 3.  without Argument and with return type 
function pi(){
    return 3.14;
}

// 4.  with Argument and with return type 
function result(marks){
    if(marks >= 35){
        return "Pass";
    }else{
        return "Fail";
    }
}

// greeting();
// welcome("Raj","Shah");
// console.log(pi()*2*2); // pir2
// console.log(result(36))

*/

// ============================================================
/*
// 2. Expression Function:
// 1.  without Argument and without return type 
var greeting = function (){
    console.log("Hello Everyone!!");
}
// greeting();

// 2.  with Argument and without return type 
const welcome = function (fname,lname){
    console.log(`Hello ${fname} ${lname}.`);
}

// welcome("sahil","patel");
// 3.  without Argument and with return type 
const pi = function (){
    return 3.14;
}
// console.log(pi());

// 4.  with Argument and with return type 
let result = function (marks){
    if(marks >= 35){
        return "Pass";
    }else{
        return "Fail";
    }
}
// console.log(result(23));
*/
// =======================================================
// 3. Arrow Function : 

// 1.  without Argument and without return type 
var greeting = ()=>{
    console.log("Hello Everyone!!");
}
// greeting();

// 2.  with Argument and without return type 
const welcome =  (fname,lname)=>{
    console.log(`Hello ${fname} ${lname}.`);
}

// welcome("sahil","patel");
// 3.  without Argument and with return type 
// const pi = ()=>{
//     return 3.14;
// }
// console.log(pi());

// 4.  with Argument and with return type 
let result = (marks)=>{
    if(marks >= 35){
        return "Pass";
    }else{
        return "Fail";
    }
}
// console.log(result(23));

// var greetingmsgg = ()=> console.log("Welcome");
// greetingmsgg();

// let info = data => console.log("Number is :",data);
// info(12);

// let add = (n1,n2)=> console.log(n1+n2);
// add(1,2);

// var pi = ()=> 3.14;

// console.log(pi());

//  feature  : functions : 80% arrow functions : 20% others functions