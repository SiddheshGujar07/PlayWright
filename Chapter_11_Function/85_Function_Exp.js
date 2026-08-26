//function

function greet(name){
    return `Hello. ${name}`;
}

//function and Expression

const greet2 = function(name){
    return `Hello. ${name}`;
}

let greet3=function(name){
    return `Hello. ${name}`;
}

console.log(greet('Alice'));
console.log(greet2('Bob'));
console.log(greet3('Charlie'));