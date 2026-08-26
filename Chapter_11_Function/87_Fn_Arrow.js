function double(x) {
  return x * 2;
}

const doubleArrow = (x) => x * 2;
doubleArrow(4); // returns 8

const getEnv=()=>"staging";
console.log(getEnv()); // returns "staging"

//MULTI-LINE ARROW FUNCTION

const getscore=(score)=>{
    if(score>80)return "Pass";
    else return "Fail";
}

console.log(getscore(90)); // returns "Pass"
console.log(getscore(70)); // returns "Fail"


