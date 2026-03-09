let str = "I love pograming";
let word = str.split(" ");
let long = "";

for (let w of word) {
    if (w.length > long.length) {
        long = w;
    }
}
console.log(long);