function placeholder(item,callback)
{

console.log("Order Placed");
callback();

}

//Define
function print()
{

console.log("Normal Fn - Done with the order");


}

//First Way
placeholder("Burger",print);

// Sencond Way Anoy

placeholder("Pizza",function()
{

console.log("Order is ready,picked it up")


});



///Arrow Function

placeholder("Burger",()=>{

console.log("Arrow Fn, I am also a function wihtout name!");


});
