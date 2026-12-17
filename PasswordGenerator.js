function generatePassword(lenDig){
  const char = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()"
  let result = '';
  for (let i = 0; i < lenDig; i ++){
    let string = Math.floor(Math.random() * char.length); 
    result += char[string];
  }
  return result
};

const password = generatePassword(10);
console.log(`Generated password: ${password}`);
