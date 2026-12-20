const form = document.getElementById("form")
const fullName = document.getElementById("full-name")
const email = document.getElementById("email")
const orderNo = document.getElementById("order-no")
const productCode = document.getElementById("product-code")
const quantity = document.getElementById("quantity")
const complaintGroup = document.getElementById("complaints-group")
const otherComplaint = document.getElementById("other-complaint")
const complaintDescription = document.getElementById("complaint-description")
const solutionsGroup = document.getElementById("solutions-group")
const otherSolutions = document.getElementById("other-solution")
const solutionDescription = document.getElementById("solution-description")

const complaintBoxes = document.querySelectorAll('input[name="complaint"]')
const solutionRadios = document.querySelectorAll('input[name="solutions"]')

// ---- Validation rules ----

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const orderNoRegex = /^2024\d{6}$/
const productCodeRegex = /^[A-Za-z]{2}\d{2}-[A-Za-z]\d{3}-[A-Za-z]{2}\d$/

function validateForm() {
  const anyComplaintChecked = Array.from(complaintBoxes).some(cb => cb.checked)
  const anySolutionChecked = Array.from(solutionRadios).some(rb => rb.checked)

  return {
    "full-name": fullName.value.trim().length > 0,
    "email": emailRegex.test(email.value.trim()),
    "order-no": orderNoRegex.test(orderNo.value.trim()),
    "product-code": productCodeRegex.test(productCode.value.trim()),
    "quantity": quantity.value.trim() !== "" && Number.isInteger(Number(quantity.value)) && Number(quantity.value) > 0,
    "complaints-group": anyComplaintChecked,
    "complaint-description": otherComplaint.checked
      ? complaintDescription.value.trim().length >= 20
      : true,
    "solutions-group": anySolutionChecked,
    "solution-description": otherSolutions.checked
      ? solutionDescription.value.trim().length >= 20
      : true
  }
}

function isValid(result) {
  return Object.values(result).every(Boolean)
}

// ---- Border helpers ----

function setBorderColor(el, valid) {
  el.style.borderColor = valid ? "green" : "red"
}

// ---- Change listeners ----

fullName.addEventListener("change", () => {
  setBorderColor(fullName, fullName.value.trim().length > 0)
})

email.addEventListener("change", () => {
  setBorderColor(email, emailRegex.test(email.value.trim()))
})

orderNo.addEventListener("change", () => {
  setBorderColor(orderNo, orderNoRegex.test(orderNo.value.trim()))
})

productCode.addEventListener("change", () => {
  setBorderColor(productCode, productCodeRegex.test(productCode.value.trim()))
})

quantity.addEventListener("change", () => {
  const val = quantity.value.trim()
  const ok = val !== "" && Number.isInteger(Number(val)) && Number(val) > 0
  setBorderColor(quantity, ok)
})

complaintBoxes.forEach(cb => {
  cb.addEventListener("change", () => {
    const anyChecked = Array.from(complaintBoxes).some(x => x.checked)
    setBorderColor(complaintGroup, anyChecked)
  })
})

otherComplaint.addEventListener("change", () => {
  if (otherComplaint.checked) {
    setBorderColor(complaintDescription, complaintDescription.value.trim().length >= 20)
  } else {
    complaintDescription.style.borderColor = ""
  }
})

complaintDescription.addEventListener("change", () => {
  if (otherComplaint.checked) {
    setBorderColor(complaintDescription, complaintDescription.value.trim().length >= 20)
  }
})

solutionRadios.forEach(rb => {
  rb.addEventListener("change", () => {
    const anyChecked = Array.from(solutionRadios).some(x => x.checked)
    setBorderColor(solutionsGroup, anyChecked)
  })
})

otherSolutions.addEventListener("change", () => {
  if (otherSolutions.checked) {
    setBorderColor(solutionDescription, solutionDescription.value.trim().length >= 20)
  } else {
    solutionDescription.style.borderColor = ""
  }
})

solutionDescription.addEventListener("change", () => {
  if (otherSolutions.checked) {
    setBorderColor(solutionDescription, solutionDescription.value.trim().length >= 20)
  }
})

// ---- Submit handling ----

form.addEventListener("submit", (e) => {
  e.preventDefault()
  const result = validateForm()
  isValid(result)

  // highlight every invalid field
  setBorderColor(fullName, result["full-name"])
  setBorderColor(email, result["email"])
  setBorderColor(orderNo, result["order-no"])
  setBorderColor(productCode, result["product-code"])
  setBorderColor(quantity, result["quantity"])
  setBorderColor(complaintGroup, result["complaints-group"])

  if (otherComplaint.checked) {
    setBorderColor(complaintDescription, result["complaint-description"])
  } else {
    complaintDescription.style.borderColor = ""
  }

  setBorderColor(solutionsGroup, result["solutions-group"])

  if (otherSolutions.checked) {
    setBorderColor(solutionDescription, result["solution-description"])
  } else {
    solutionDescription.style.borderColor = ""
  }
})
