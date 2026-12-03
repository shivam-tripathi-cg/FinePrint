/* clauses.js: glossary data + chips + accordion cards */

// CLAUSES data: [name, category, risk(low/medium/high), definition, redFlags, fairTerms]
// Naya clause add karna ho to bas yahan ek row jodo.
var CLAUSES = [
  ["Security Deposit", "Deposit", "high", "A refundable sum paid upfront to cover unpaid rent or damage beyond normal wear.", "Words like \"non-refundable\", \"forfeited\", or a deposit above 2-3 months' rent.", "\"The deposit is fully refundable, less documented deductions for unpaid dues or damage beyond normal wear and tear.\""],
  ["Deposit Refund Timeline", "Deposit", "medium", "The time within which the owner returns your deposit after you vacate.", "No deadline, \"after re-letting\", or \"at the Lessor's convenience\".", "\"The deposit shall be returned within 15 days of handover of the premises.\""],
  ["Deductions from Deposit", "Deposit", "high", "Amounts the owner may subtract from the deposit when you leave.", "Flat painting or cleaning fees, \"as decided by the Lessor\", no bills or photos required.", "\"Deductions only for actual, itemised costs with supporting receipts.\""],
  ["Lock-in Period", "Notice & Tenure", "high", "A minimum stay during which you cannot leave without paying a penalty.", "Long lock-ins (11+ months), full remaining rent due on exit, lock-in only for the tenant.", "\"A lock-in of up to 3 months, applying equally to both parties.\""],
  ["Notice Period", "Notice & Tenure", "medium", "How much advance warning is needed before either side ends the agreement.", "Tenant notice far longer than owner notice, or notice that can be given \"at any time\".", "\"Either party may terminate with 30 days' written notice.\""],
  ["Eviction & Termination", "Notice & Tenure", "high", "The conditions under which the owner can ask you to leave.", "Termination \"at will\", \"without notice\", or for vague breaches.", "\"Termination only for stated material breach, after written notice and a 15-day cure period.\""],
  ["Rent Escalation", "Rent & Charges", "medium", "How and when the rent can go up during the stay.", "\"At the sole discretion of the Lessor\", or increases at any time.", "\"Rent may rise once a year by a fixed percentage, with 60 days' written notice.\""],
  ["Maintenance Surcharge", "Rent & Charges", "high", "Extra recurring charges on top of rent for upkeep or society dues.", "Unnamed \"misc.\" or \"service\" charges, amounts that can change without notice.", "\"All recurring charges are listed with amounts. Any change needs written consent.\""],
  ["Late Payment Penalty", "Rent & Charges", "medium", "A fee charged if rent is paid after the due date.", "Daily compounding fines, penalties with no grace period.", "\"A flat late fee after a 5-day grace period, capped at a small percentage of rent.\""],
  ["Landlord Entry", "Property Rules", "high", "The owner's right to enter the home you rent.", "\"Without prior notice\", \"at any time\", or entry without your presence.", "\"Entry only with 24 hours' notice, at reasonable hours, except real emergencies.\""],
  ["Subletting & Guests", "Property Rules", "low", "Rules on letting others stay or take over your room.", "Total ban on guests, fines for visitors, overnight curfews not mentioned upfront.", "\"Short guest stays are allowed. Subletting needs the owner's written consent.\""],
  ["Repairs & Damage", "Property Rules", "medium", "Who pays for fixing what breaks during the stay.", "Tenant pays for all repairs, including old wiring, plumbing, or appliances.", "\"The owner handles structural and wear-related repairs. The tenant handles damage they cause.\""]
];
var CATS = ["All", "Deposit", "Notice & Tenure", "Rent & Charges", "Property Rules"];

// renderCards(): CLAUSES se accordion cards banata hai (header = naam + category + risk badge)
function renderCards() {
  document.getElementById("clause-list").innerHTML = CLAUSES.map(function (c) {
    var meta = c[1] + ' <span class="badge badge--' + c[2] + '">' + c[2].charAt(0).toUpperCase() + c[2].slice(1) + " risk</span>";
    var body = "<h4>What it means</h4><p>" + c[3] + "</p><h4>Red flags</h4><p>" + c[4] + "</p><h4>Fair wording</h4><p><em>" + c[5] + "</em></p>";
    return FP.acc(c[0], body, meta).replace("<article", '<article data-cat="' + c[1] + '"');
  }).join("");
}

// renderChips(): filter chips banata hai
function renderChips() {
  var box = document.getElementById("chips");
  box.innerHTML = CATS.map(function (c, i) {
    return '<button class="chip" type="button" aria-pressed="' + (i === 0) + '">' + c + "</button>";
  }).join("");
  // filter(): chip click par matching cards dikhata hai, baaki hide
  box.addEventListener("click", function (e) {
    var b = e.target.closest(".chip");
    if (!b) return;
    box.querySelectorAll(".chip").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
    document.querySelectorAll("#clause-list .acc").forEach(function (a) {
      a.hidden = b.textContent !== "All" && a.dataset.cat !== b.textContent;
    });
  });
}
renderCards();
renderChips();
