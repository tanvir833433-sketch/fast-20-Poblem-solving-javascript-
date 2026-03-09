// let str = "abc123xyz45";
// let count = 0;
// let num = "012345678";

// for (let i = 0; i < str.length; i++) {
//     if (num.includes(str[i])) {
//         count++
//     }
// }
// console.log(count);

let str = "abc123xyz45";
let count = 0;
for (let num of str) {
    if (num >= '0' && num <= '9') {
        count++
    }
}
console.log(count);