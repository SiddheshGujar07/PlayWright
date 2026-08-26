    let nums=[10,20,30,40,50];
    let result=nums.find(temp=>temp>30);
    console.log(result);

    //find index
    let index=nums.findIndex(temp=>temp>30);
    console.log(index);

    nums.findlast(n=>n>30);//50 
    nums.findlastIndex(n=>n>30);//4