function plusMinus(arr) {
    // Write your code here
let positive = 0;
let negative = 0;
let zero = 0;
for(let i = 0; i < arr.length; i++) {
    let sign = Math.sign(arr[i]);
    if(sign == 1) {
        positive+= 1;
    } else if(sign == -1){
        negative+= 1;
    } else {
        zero+= 1;
    }
}
console.log((positive/arr.length).toFixed(6))
console.log((negative/arr.length).toFixed(6))
console.log((zero/arr.length).toFixed(6))

}