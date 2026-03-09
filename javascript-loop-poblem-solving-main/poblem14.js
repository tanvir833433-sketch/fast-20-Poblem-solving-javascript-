let str = "Hello";


let noVowel = "";

for (let chr of str ) {
    if ("aeiou".includes(chr) === false ){
        noVowel += chr;
    }
}
console.log(noVowel);