let num = 153;
let fast = Math.floor((num / 100));
let secound =Math.floor((num % 100) / 10);
let third = num % 10;
let sum = (fast**3 + secound ** 3 + third ** 3);
 if (num === sum) {
    console.log("Amstrong");
 } else {
    console.log("not amstrong");
 }