function generatePassword(length1) {
  let value="";
  let characterString = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
  let characterArray = characterString.split("");

  for(let i=0; i<length1; i++) {
    let randomNum = Math.floor(Math.random() * characterArray.length);
    console.log(randomNum)
    value += characterArray[randomNum]
  }
  console.log(value)
return value;
}

let password = generatePassword(15);
console.log(`Generated password:${password}`);
