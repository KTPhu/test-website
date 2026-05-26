const joinBtn = document.getElementById("joinBtn");

joinBtn.addEventListener("click", () => {

  const emailInput = document.querySelector(".newsletter input");

  if(emailInput.value === ""){
    alert("Please enter your email address.");
  } else {
    alert("Thanks for joining our newsletter!");
    emailInput.value = "";
  }

});