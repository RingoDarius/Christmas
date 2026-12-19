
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

  if (num == "333325532311") {
    document.getElementById("code").innerHTML = "";
    document.getElementById("numbers").className = "hide";
    document.getElementById("message").className = "correct";
    document.getElementById("message").innerHTML = "<br><br><br><br><img src = 'IMG_20251224_224212.jpg' alt = 'key'>";
  }
  else {
    document.getElementById("code").innerHTML = "&nbsp;";
    document.getElementById("message").className = "incorrect";
    document.getElementById("message").innerHTML = "Incorrect Code Try again later";
  }
}
