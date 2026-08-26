// let a = 10
// console.log(a)
// if (true){ 
//     console.log(a); 
//     let a = 20;
// }//oUTPUT ERROR


/////////////////////

let b=40;
console.log(b);
{

if(true){

    let b=50;
    console.log(b);
}

}
console.log(b);///Otput will come from the global scope because the block scope is not accessible outside the block.