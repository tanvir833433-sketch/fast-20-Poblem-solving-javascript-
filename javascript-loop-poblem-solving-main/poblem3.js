let str = "Programming";
let count = 0;
let vowel = "aeiou";
for (let chr of str) {
    if (vowel.includes(chr)) {
        count++;
    } 
}
console.log("vowel =" ,count)

// let str = "Programming";
// let count = 0;
// let vowel = "aeiou";

// for (let i = 0; i < str.length; i++) {
//     if ("aeiouAEIOU".includes(str[i])) {
//         count++
//     }
// }
// console.log(count);