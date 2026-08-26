
//Function Method
function validStatuscode(status) 
{
if (status >= 200 && status < 300)
    console.log("Success");
}

//Const Method and function expression

const validstatuscode2=function(status)
{
 if (status >= 200 && status < 300)
    console.log("Success");

}

//const Method and Arrow function

const validstatuscode3=(status)=>
{
 if (status >= 200 && status < 300)
    console.log("Success");
}

console.log(validStatuscode(200)); // returns "Success"
console.log(validstatuscode2(200)); // returns "Success"
console.log(validstatuscode3(200)); // returns "Success"