    // The rules for determining a leap year are:

    // If a year is divisible by 4, it is usually a leap year.
    // However, if it is divisible by 100, it is not a leap year.
    // Unless it is also divisible by 400, in which case it is a leap year.


    let year = 1900;

    if (year % 400 === 0 || (year % 100 !== 0 && year % 4 === 0)) {
        console.log(`${year} is a leap year.`);
    } else {
        console.log(`${year} is not a leap year.`);
    }