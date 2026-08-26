function makelimiter(limit)
{
 
    let call=0;
    function check()
{
 call++;
 return call<=limit;///True and False Condition
}

return check;

}

let checker=makelimiter(3);
console.log(checker());
console.log(checker());
console.log(checker());
console.log(checker());
