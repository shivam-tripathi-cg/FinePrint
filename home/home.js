/* home.js: upload placeholder, hand-drawn red circles, FAQ */

// Upload button sirf OS file-picker kholta hai.
// PLACEHOLDER: file select hone ke baad koi processing nahi (baad me add hogi).
document.getElementById("upload-btn").addEventListener("click", function () {
  document.getElementById("upload-input").click();
});

// 3 alag-alag "haath se bani" ellipse paths (thode uneven, overlap ke saath)
var RINGS = [
  "M12 24 C8 8 40 3 64 4 C94 6 99 20 88 31 C74 40 28 39 13 31 C4 26 5 15 16 10",
  "M6 20 C10 6 48 2 72 6 C97 10 98 28 82 35 C60 41 20 38 9 28 C3 23 6 14 20 9",
  "M10 28 C3 14 30 3 58 3 C90 4 99 16 92 29 C84 40 40 40 18 34 C8 31 6 20 24 9"
];

// drawRings(): har .flag phrase ke andar SVG circle daalta hai.
// CSS animation (--i delay) unhe ek-ek karke draw karti hai.
function drawRings() {
  document.querySelectorAll(".flag").forEach(function (el, i) {
    el.style.setProperty("--i", i);
    el.insertAdjacentHTML("beforeend",
      '<svg class="flag__ring" viewBox="0 0 100 40" preserveAspectRatio="none"><path pathLength="1" d="' + RINGS[i % 3] + '"/></svg>');
  });
}
drawRings();

// FAQ data: [question, answer]
var FAQ = [
  ["Is my rental agreement saved or sent anywhere?", "No. Everything happens in your own browser."],
  ["Can FinePrint take the place of a lawyer?", "No. It gives simple guidance only. It is not legal advice."],
  ["Can I upload a PDF or a photo of my agreement?", "Not yet. For now, you need to paste the text."],
  ["How does FinePrint decide how risky my agreement is?", "It gives points for risky clauses. 0-3 is low, 4-9 is medium, and 10 or more is high."],
  ["What if a clause is written in an unusual way?", "The tool may miss it. Read the Terms page and check that clause yourself."],
  ["Why is my deposit clause marked High Risk?", "Because it says the deposit is \"non-refundable\" or that you can lose it."],
  ["Can I use this for shop or office rent?", "It is made for homes and PG rooms, so results for shops or offices may not be right."],
  ["Does it check my state's rent laws?", "No. If you have a problem with your landlord, ask a local lawyer or your local rent office."]
];
// FAQ ko FP.acc() helper se render karte hain (components.js)
document.getElementById("faq").innerHTML = FAQ.map(function (f) {
  return FP.acc(f[0], "<p>" + f[1] + "</p>");
}).join("");
