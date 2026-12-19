
function enterCode(numeral) {
  document.getElementById("code").innerHTML += numeral;
  document.getElementById("message").innerHTML = "&nbsp";
}

function clearText() {
  document.getElementById("code").innerHTML = "&nbsp;";
  document.getElementById("message").innerHTML = "&nbsp";
}
function getCode() {
  var num = document.getElementById("code").innerHTML.trim();

  if (num == "&nbsp;333325532311") {
    document.getElementById("code").innerHTML = "";
    document.getElementById("numbers").className = "hide";
    document.getElementById("message").className = "correct";
    document.getElementById("instructions").className = "hide";
    document.getElementById("message").innerHTML = "Four creatures hang but never take flight,<br>Each captured in color, <br> each framed just right.Their artists were young when they came to be,<br>Find where these winged wonders wait patiently.";
  }
  else {
    document.getElementById("code").innerHTML = "&nbsp;";
    document.getElementById("message").className = "incorrect";
    document.getElementById("message").innerHTML = "Incorrect Code Try again later";
  }
}
