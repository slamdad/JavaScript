
const button = document.querySelectorAll("button");
button.forEach((btn) => {
  btn.addEventListener("click", (event) => {
    const isFilled = btn.classList.toggle("filled")
    if (!isFilled){
      btn.innerHTML = '&#9825;'
    } else{
      btn.innerHTML =  '&#10084;'
    }
  });
});


