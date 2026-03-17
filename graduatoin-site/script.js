function checkPassword() {
  const input = document.getElementById("password").value;
  const resultDiv = document.getElementById("result");

  if (friends[input]) {
    document.getElementById("friendImg").src = friends[input].img;
    document.getElementById("message").innerText = friends[input].message;
    resultDiv.classList.remove("hidden");
  } else {
    alert("รหัสไม่ถูกต้อง");
  }
}