//Without functions — repeated logic

// let score1 = 85;

// let result1 = score1 >= 60 ? "Pass" : "Fail";
//     console.log(`Student 1: ${result1}`);

    // let score2 = 55;

    // let result2 = score2 >= 60 ? "Pass" : "Fail";
    // console.log(`Student 2: ${result2}`);

    //Define

    function checkPassFail(score) 
    {
        return score  = score >= 60 ? "Pass" : "Fail";
    
    }

    //calling the function
    checkPassFail(85);//Pass
    checkPassFail(55);//Fail