// Question 1:

const num=[10,20,5];
let max=num[0];
for(i=0;i<num.length;i++){
    if(num[i]>max){
       max=num[i]
    }
}
console.log(max);


// Question 2:

// const digit=38;
// if(digit>0){
//     console.log("positive")
// }else if(digit<0){
//     console.log("negative")
// }else{
//     console.log("number is zero")
// }

        //OR
function numbercheck(num){
    if(num>0){
       return "positive"
    } else if(num<0){
        return "negative"
    } return "number is 0"

}    
console.log(numbercheck(6));

//Question 3
function calculateBill(unit) {
    let total = 0;

    if (unit <= 100) {
        total = unit * 5;
    }
    else if (unit <= 200) {
        total = (100 * 5) + ((unit - 100) * 7);
    }
    else if (unit <= 300) {
        total = (100 * 5) + (100 * 7) + ((unit - 200) * 10);
    }
    else {
        total = (100 * 5) + (100 * 7) + (100 * 10) + ((unit - 300) * 12);
    }

    return total;
}

console.log(calculateBill(230));

