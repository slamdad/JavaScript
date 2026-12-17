const input = document.getElementById("text-input")
const button = document.getElementById("check-btn")
const result = document.getElementById("result")


button.addEventListener("click", () => {
  const textInput = input.value;

  if (textInput === ""){
    alert("Please input a value")
    return
  }
  const cleanText = textInput.toLowerCase().replace(/[^a-z0-9]/g, "")
  const reversedText = cleanText.split("").reverse().join("");

  if (cleanText === reversedText){
    result.textContent = `${textInput} is a palindrome`
  } else {
    result.textContent = `${textInput} is not a palindrome`
  }
  });

