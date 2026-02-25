let mark = 100;

if (mark >= 80 && mark <= 100) {
    console.log(mark, "Grade A");
} else if (mark >= 70 && mark <= 79) {
    console.log(mark, "Grade B");
} else if (mark >= 50 && mark <= 69) {
    console.log(mark, "Grade C");
} else if (mark >= 0 && mark <= 49) {
    console.log(mark, "Grade F");
} else {
    console.log("Not valid");
}