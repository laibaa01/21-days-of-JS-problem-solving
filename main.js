// // Question 1:
const num=10;
for(i=1;i<=num;i++){
    console.log(i)
};


// // Question 2:
const num2 = 5;
for(i=1; i<=num2;i++){
    console.log(num2 - i + 1)
};


// // Question 3
const num3 = 30;
for(i=1;i<=num3;i++){
    if(i%2 === 0){
        console.log(i)
    }
};


// Question 4:
const num4= 10;
let sum=0;
for(i=1; i<=num4; i++){
    sum += i;
}
console.log(sum);


// Question 5:
function factorial(n) {
  let result = 1;

  for (let i = 1; i <= n; i++) {
    result *= i;
  }

  return result;
}
console.log(factorial(5));


//Question 6:
const num6=10;
sum=0;
for(i=1; i<=num6; i++){
   if(i%2===0){
    sum +=i;
   }
}
console.log(sum);


// Question 7:
const n = 25;

for (let i = 1; i <= n; i++) {
    let square = i * i;
    console.log(square);
}


