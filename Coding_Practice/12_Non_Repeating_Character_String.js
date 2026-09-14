let str="Hello World";
let ouput="";

for (let c of str)
{

if(str.indexOf(c)==str.lastIndexOf(c))
{

ouput=ouput+c;

}

}
console.log(ouput);