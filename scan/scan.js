/* scan.js: sirf buttons wiring. Scanning logic abhi out of scope. */
var box = document.getElementById("agreement");

// handleGetResult(): PLACEHOLDER. Result flow (scan + score + result UI) baad me yahin plug hoga.
function handleGetResult() {
  // TODO: box.value ko analyse karo aur result dikhao
}

// clearText(): textarea khali karta hai aur focus wapas deta hai
function clearText() {
  box.value = "";
  box.focus();
}

document.getElementById("get-result").addEventListener("click", handleGetResult);
document.getElementById("clear-text").addEventListener("click", clearText);
