// var a=10;
// console.log(a);
// // var-Function Scoped(), Traitor

// //Define
// //functionprintHello()
// {
//     console.log("Hello TheTestingAcademy");
//      var a = 20;
//      console.log(a); // 20
//      if(true){
//          var a = 30;
//          console.log(a); // 30
//      }
//      console.log(a); //20

//  }
// printHello();//30
// //Variable function is override

let b=20;
console.log(b);

function printHello()
{
    console.log("Hello TheTestingAcademy"); 
    let b = 30;//local scope
    console.log(b);//30
    if(true){
        let b = 40;
        console.log(b);//40
    }
    console.log("let->", b); // 30

}

printHello();
console.log(b);//20

// Let does not allow you to have a re-declaration. 
// let a = 10;
// let a = 10;


// var allow you to have a re-declaration 
var a =11;
var a = 100;

// let nn = "Pramod";
// var nn = "Pramod"; 

const pi = 3.14;
console.log(pi);
pi = 3.14159; // Assignment to constant variable.

{

}


const a = [1,2,3];
a.push(10);


function adasd(){

}

let a = 10;
let a=10;




