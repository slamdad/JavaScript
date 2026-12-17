const num = 10;

function factorialCalculator(number){
  let result = 1;
  
  for (let i = 1; i < number + 1; i ++){
      result = i * result
  };

  return result
};

const factorial = factorialCalculator(num);
const resultMsg = `Factorial of ${num} is ${factorial}`;

console.log(resultMsg);

