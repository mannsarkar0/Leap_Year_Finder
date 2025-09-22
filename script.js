function calculate(year) {
  if (year % 4 === 0 && year % 100 !== 0) {
    return `✔${year} is a Leap Year.👍`;
  } else if (year % 400 === 0) {
    return `✔${year} is a Leap Year.✌`;
  } else {
    return `❌${year} is not a Leap Year.`;
  }
}

function leapCalc() {
  let num = document.getElementById("year").value;

  if (num === "" || num <= 0) {
    document.getElementById("resultBox").innerHTML =
      "⚠ Please enter a valid year.";
    document.getElementById("year").value = "";
    return;
  }
  let result = calculate(num);
  document.getElementById("resultBox").innerHTML = result;
}

function reset() {
  document.getElementById("year").value = "";
  document.getElementById("resultBox").innerHTML = "";
}
