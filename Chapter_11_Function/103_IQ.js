

///Hoisting will not work with function expressions. It will work only with function declarations.
greet ("Siddhesh");

function greet(name){
    console.log("Hello " + name);
    return "Hello " + name;
}

sayhii("Siddhesh"); //❌ TypeError: sayHi is not a function

const sayhii = function(name){
    console.log("Hi " + name);
    return "Hi " + name;
}

