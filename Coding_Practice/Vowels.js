let vowels = 0;
let consonants = 0;
let str = "Programming";

for (let i = 0; i < str.length; i++) {
    let ch = str[i];

    if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') {
        vowels++;
    } else {
        consonants++;
    }


console.log("Vowels: " + vowels);
console.log("Consonants: " + consonants);


}