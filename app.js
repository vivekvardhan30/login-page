function validate() {
  let pass = document.getElementById("pass").value;
  let mail = document.getElementById("mail").value;

  if (mail === "" || pass === "") {
    alert("Please fill in all fields");
    return false;
  }

  if (pass.length < 6) {
    alert("password should consist atleast 6 characters");
    return false;
  }

  let small = false;
  let cap = false;
  let special = false;
  let num = false;
  for (let i = 0; i < pass.length; i++) {
    if (pass[i] >= "a" && pass[i] <= "z") {
      small = true;
    } else if (pass[i] >= "A" && pass[i] <= "Z") {
      cap = true;
    } else if (pass[i] >= "0" && pass[i] <= "9") {
      num = true;
    } else if (
      pass[i] === "$" ||
      pass[i] === "#" ||
      pass[i] === "@" ||
      pass[i] === "^" ||
      pass[i] === "&" ||
      pass[i] === "*"
    ) {
      special = true;
    }
  }
  if (small && cap && num && special) {
    alert("login successfully completed");
    return true;
  } else if (small == false) {
    alert("lowercase is missing");
  } else if (cap == false) {
    alert("uppercase is missing");
  } else if (num == false) {
    alert("number is missing");
  } else if (special == false) {
    alert("special character is missing");
  } else {
    alert("Please! enter the correct password.");
  }
  document.getElementById("pass").value = "";
  document.getElementById("mail").value = "";
}
