///Comapring api speed from AP1 and AP2

let fastserver=new Promise(function(resolve)
{
setTimeout(function()
{

resolve("Fast 100ms")    
}),100


});

let slowserver=new Promise(function(resolve)
{
setTimeout(function()
{

resolve("Fast 100ms")    
}),500


});

Promise.race([fastserver,slowserver]).then(function(winner)
{

console.log("Winner:",winner);

})