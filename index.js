let output = document.getElementById("output");

function press(value) {
  if (value === "=") {
    try {
      output.innerHTML = eval(output.innerHTML);
    } catch {
      output.innerHTML = "Error";
    }
  } else if (value === "C") {
    output.innerHTML = "";
  } else {
    output.innerHTML += value;
  }
}
