// ////Prime Number
// A prime number is a whole number greater than 1 that has exactly two positive factors:

// 1
// The number itself
// This means it can only be divided evenly by 1 and itself.

// Examples of prime numbers:

// 2
// 3
// 5
// 7
// 11
// 13
// 17
// 19
// Examples of non-prime numbers:

// 4 (divisible by 1, 2, and 4)
// 6 (divisible by 1, 2, 3, and 6)
// 9 (divisible by 1, 3, and 9)
// Important facts:

// 2 is the smallest prime number and the only even prime number.
// 1 is not a prime number because it has only one positive factor.
// For example:

// 7 is prime because its only factors are 1 and 7.
// 8 is not prime because it has factors 1, 2, 4, and 8.

let num=9;
let temp=0;

///2,3,4,5,6

for (let i=2;i<=num-1;i++)
{

    
if (num%i==0)
{

temp=temp+1;


}
if (temp>0)
{


console.log("Not a prime number");


}

else
{
console.log("Prime Number");

}



}