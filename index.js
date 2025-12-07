let countNo = document.getElementById("count-no");
let saveElText = document.getElementById("save-el-text");
let count = 0;

function increment() {
  count += 1;
  countNo.textContent = count
}

function save() {
  let reflectSaved = count + " - "
  saveElText.textContent += reflectSaved;
  countNo.textContent = 0
  count = 0
}