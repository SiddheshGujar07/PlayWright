//indexOf(c) = -1  → character not found → ADD
indexOf(c) = 0/1/2... → character found → SKIP  

let str="Hello World";///o/p is Helo Wrd
let result="";
for(let c of str)
{

if (str.indexOf(c)===-1)
{

result=result+c;

}


}

console.log(result);