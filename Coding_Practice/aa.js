///Prime Number

let n = 5;

for(let i = 2; i <= n; i++)
{

    if(n % i === 0)
    {
        console.log(`${n} is not a prime number.`);
    }

 }

 console.log(`${n} is a prime number.`);


