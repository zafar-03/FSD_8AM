console.log("Name Function ");

// 1. without argument and without return type
/*
in C :
method : 1
----------
step 1 :function declaration
void functioname();

step 2 :function intialization
void functioname(){
    //code
}

step 3 :function calling
functioname();



method : 2
----------
step 1 : function declaration with intialization
void functioname(){
    //code
}

step 2: function calling
functioname();

==========================
in JS:
Syntax : 
step 1 : function declaration with intialization
function functioname(){
    //code
}

step 2: function calling/invoked function
functioname();


*/
// function greeting(){
//     console.log("Hello Everyone");
// }
// greeting();

// 2. with argument and without return type 
/*
in C:
step 1 :function declaration with intialization
void functioname(int a,char b){
    //code
}

step 2 :function calling
functioname(12,'a');
===================================
in JS:
Syntax : 
step 1 : function declaration with intialization
function functioname(a,b){
    //code
}

step 2: function calling/invoked function
functioname("asd","df");
*/
// function greeting(fname){       // fname : parameter
//     console.log(`Hello ${fname}`);
// }
// greeting("Raj");        // Raj    : Argument
// greeting("Zafar");      // Zafar  : Argument

// 3. without argument and with return type
/*
in JS:
Syntax :
step 1 : function declaration with intialization
function functioname(){
    // return
}

step 2: function calling/invoked function
functioname();
*/
// function pi(){
//     return 3.14;
// }
// console.log(pi());
// var ans = pi();
// console.log(ans);


// 4. with argument and with return type

function result(marks){
    if(marks>=35){
        return "Pass";
    }else{
        return "Fail";
    }
}

console.log(result(25));


// add,sub,......,

// addition