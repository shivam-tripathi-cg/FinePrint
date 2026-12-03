/* checklist.js: tasks render, localStorage save, progress, reset, print */

// SECTIONS: [title, [tasks...]]. Total tasks isse automatically count hote hain.
var SECTIONS = [
  ["Property Condition Check", [
    "Take photos and videos with date and time of existing wall cracks, damp walls, and damaged paint.",
    "Check all switches, plug points, geysers, and electrical appliances.",
    "Test water pressure, taps, pipes, and drainage in the kitchen and bathrooms.",
    "Note down electricity meter and water meter readings with the landlord."
  ]],
  ["Payment and Owner Verification", [
    "Get written or digital receipts for token money and advance payments.",
    "Check the landlord's government ID and match it with the property ownership papers.",
    "Get written details of maintenance work, payment dates, and society charges."
  ]]
];
var KEY = "fineprint-checklist";
var state = {};

// load()/save(): localStorage try/catch me (private mode me error aa sakta hai)
function load() {
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { state = {}; }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}

// render(): sections + checkboxes banata hai
function render() {
  var n = 0;
  document.getElementById("checklist").innerHTML = SECTIONS.map(function (s) {
    return '<section class="group"><h2>' + s[0] + '</h2><ul class="group__list">' + s[1].map(function (t) {
      var id = "task-" + n++;
      return '<li class="task"><input type="checkbox" id="' + id + '"' + (state[id] ? " checked" : "") + '><label for="' + id + '">' + t + "</label></li>";
    }).join("") + "</ul></section>";
  }).join("");
  updateProgress();
}

// updateProgress(): "X of N tasks completed" + bar width (N actual tasks se)
function updateProgress() {
  var all = document.querySelectorAll(".task input");
  var done = document.querySelectorAll(".task input:checked").length;
  var pct = all.length ? Math.round((done / all.length) * 100) : 0;
  document.getElementById("progress-text").textContent = done + " of " + all.length + " tasks completed";
  document.getElementById("progress-fill").style.width = pct + "%";
  document.getElementById("progress-bar").setAttribute("aria-valuenow", pct);
}

// Checkbox change: state save + progress update
document.getElementById("checklist").addEventListener("change", function (e) {
  state[e.target.id] = e.target.checked;
  save();
  updateProgress();
});
// Reset: saare tasks clear
document.getElementById("reset-btn").addEventListener("click", function () {
  state = {};
  save();
  render();
});
// Print: window.print(). Print dialog me "Save as PDF" chunne se download bhi ho jata hai.
document.getElementById("print-btn").addEventListener("click", function () {
  window.print();
});
load();
render();
