interface Calculator {

add(a: number, b: number): number;///number is a return type of function
subtract(a: number, b: number): number;    

}

const calc:Calculator = {

add:(a,b)=> a + b,
subtract:(a,b)=> a - b

}

const calc2:Calculator = {

add:(a,b)=> a + b,
subtract:(a,b)=> a - b

}

calc.add(5, 3); // Output: 8

interface India{

    standupNationalAnthem(a: string): string;
}

const c3: India = {
    standupNationalAnthem: (a) => `Please stand up for the national anthem: ${a}`
};

console.log(c3.standupNationalAnthem("Jana Gana Mana")); // Output: Please stand up for the national anthem: Jana Gana Mana

