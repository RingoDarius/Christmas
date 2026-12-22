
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
  
    document.getElementById("instructions").className = "hide";
    document.getElementById("message").innerHTML = "<p>Not every message needs to be read.<br>Some are heard instead.<br>Pay attention to the pauses and the pace<br>A hidden message is waiting in this place.</p>";

document.getElementById("morsePlayer").className = "show";
document.getElementById("morsePlayer").play();

  }
  else {
    document.getElementById("code").innerHTML = "&nbsp;";
   
    document.getElementById("message").innerHTML = "Incorrect Code Try again later";
  }
}


