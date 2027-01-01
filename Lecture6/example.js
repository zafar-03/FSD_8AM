// WAP to Perform Arithmatic Operation using arrows functions.
/*
let add = (n1,n2)=>{
    console.log(`Addition of ${n1} & ${n2} is : ${n1+n2}`);
}
let sub = (n1,n2)=>{
    console.log(`Subtraction of ${n1} & ${n2} is : ${n1-n2}`);
}
let mul = (n1,n2)=>{
    console.log(`Multiplication of ${n1} & ${n2} is : ${n1*n2}`);
}
let div = (n1,n2)=>{
    console.log(`Division of ${n1} & ${n2} is : ${n1/n2}`);
}
let mol = (n1,n2)=>{
    console.log(`Moduler of ${n1} & ${n2} is : ${n1%n2}`);
}

console.log("1. Addition.");
console.log("2. Subtraction.");
console.log("3. Multiplication.");
console.log("4. Division.");
console.log("5. Moduler.");

var choice =  Number(prompt("Enter Your Choice :"));
var num1 = 12;
var num2 = 3;

switch (choice) {
    case 1: add(num1,num2);
        break;
    case 2:sub(num1,num2);
        break;
    case 3: mul(num1,num2);
        break;
    case 4: div(num1,num2);
        break;
    case 5: mol(num1,num2);
        break;
    default: console.log("Please Enter Valid Operation!!");
        break;
}
*/


// console.log(document.getElementsByTagName("button")[1]);

document.getElementsByTagName("button")[0].onclick = ()=>{
    var n1 = Number(document.getElementById("num1").value);
    var n2 = Number(document.getElementById("num2").value);
    document.getElementById("ans").innerHTML = `Addition of ${n1} & ${n2} is : ${n1+n2}`;
}

document.getElementsByTagName("button")[1].onclick = ()=>{
    var n1 = Number(document.getElementById("num1").value);
    var n2 = Number(document.getElementById("num2").value);
    document.getElementById("ans").innerHTML = `Subtraction of ${n1} & ${n2} is : ${n1-n2}`;
}

document.getElementsByTagName("button")[2].onclick = ()=>{
    var n1 = Number(document.getElementById("num1").value);
    var n2 = Number(document.getElementById("num2").value);
    document.getElementById("ans").innerHTML = `Multiplication of ${n1} & ${n2} is : ${n1*n2}`;
}

document.getElementsByTagName("button")[3].onclick = ()=>{
    var n1 = Number(document.getElementById("num1").value);
    var n2 = Number(document.getElementById("num2").value);
    document.getElementById("ans").innerHTML = `Division of ${n1} & ${n2} is : ${n1/n2}`;
}

document.getElementsByTagName("button")[4].onclick = ()=>{
    var n1 = Number(document.getElementById("num1").value);
    var n2 = Number(document.getElementById("num2").value);
    document.getElementById("ans").innerHTML = `Moduler of ${n1} & ${n2} is : ${n1%n2}`;
}




