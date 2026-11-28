/* Fox Automotive Care: content, contact details, hours, booking form. */
(() => {
/* ===== BEFORE LAUNCH: shop details =====
   Phone, email, address and hours are from the owner (Google listing).
   Change them here and the
   header, booking panel, visit section, open-now badge and today marker all
   update from this one block. See NOTES.md. */
const SHOP = {
  phone: "(571) 717-4117",
  email: "mfox@foxautomotivecare.com",
  street: "9102 Industry Dr Ste A",
  city: "Manassas Park, VA 20111",
  maps: "https://maps.app.goo.gl/LHeb7ea3HoqrNjSS8",
  review: "https://maps.app.goo.gl/LHeb7ea3HoqrNjSS8",
  // 0 = Sunday ... 6 = Saturday; null = closed. 24h "HH:MM".
  hours: [null, ["10:00","19:00"], ["10:00","19:00"], ["10:00","19:00"], ["10:00","19:00"], ["10:00","19:00"], ["11:00","17:00"]]
};

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const esc = v => String(v).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

const report = [
  ["Engine and powertrain","No stored fault codes","Pass"],
  ["Brake system","Front pads 4 mm · rotors in spec","Monitor"],
  ["Battery and charging","12.6 V rest · 14.2 V charging","Pass"],
  ["Suspension and steering","Components within tolerance","Pass"],
  ["Fluids","Coolant service due 50,000 mi","Pass"],
  ["Tires","Tread 6/32 in · set to 35 psi","Pass"]
];
$("#rows").innerHTML = report.map(r => `<div class="row"><span class="sys">${r[0]}</span><span class="val">${r[1]}</span><span class="chip ${r[2]==="Monitor"?"m":""}">${r[2]}</span></div>`).join("");

const I = {
  diag:'<path d="M3 12h4l2-6 4 12 2-6h6"/>',
  engine:'<path d="M4 9h3l2-2h5v3h3l2 2v5h-2v2H9l-2-2H4z"/><path d="M2 11v5"/>',
  trans:'<circle cx="6" cy="6" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="12" cy="18" r="2"/><path d="M6 8v8M12 8v8M18 8v4H6"/>',
  brake:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M17 5.5a9 9 0 0 1 2.5 4"/>',
  susp:'<path d="M12 2v3M12 19v3"/><path d="M8 5h8M8 19h8"/><path d="M9 7l6 2-6 2 6 2-6 2 6 2"/>',
  elec:'<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>',
  hvac:'<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/><path d="M9 3.5l3 2 3-2M9 20.5l3-2 3 2"/>',
  maint:'<rect x="4" y="4" width="16" height="17"/><path d="M8 2v4M16 2v4M4 10h16M8 15l2.5 2.5L16 13"/>',
  tire:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5M12 16v5M3 12h5M16 12h5"/>',
  inspect:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M8 10.5l2 2 3.5-4"/>'
};
const services = [
  ["diag","Computerized diagnostics","Scan-tool analysis, live data and pinpoint testing to isolate the root cause of warning lights and drivability faults.","Check engine · Live data · Electrical tracing"],
  ["engine","Engine performance and repair","From ignition and fuel delivery to timing components and internal repair, restored to factory specification.","Tune-up · Timing · Gaskets · Cooling"],
  ["trans","Transmission and drivetrain","Automatic and manual transmission service, clutch work, axles, differentials and transfer cases.","Fluid service · Clutch · CV axles · 4WD"],
  ["brake","Brake systems","Pads, rotors, calipers, hydraulic lines and ABS diagnostics, measured and documented at every visit.","Pads · Rotors · ABS · Fluid flush"],
  ["susp","Suspension and steering","Shocks, struts, control arms, tie rods and steering components for stable, predictable handling.","Struts · Ball joints · Power steering"],
  ["elec","Electrical and charging","Batteries, alternators, starters, wiring faults and module communication issues.","Battery · Alternator · Starter · Modules"],
  ["hvac","Climate control","A/C performance testing, refrigerant service, heater core and blower repair.","A/C recharge · Leak test · Heating"],
  ["maint","Scheduled maintenance","Manufacturer-interval service that protects your warranty and extends vehicle life.","Oil service · Filters · Fluids · Belts"],
  ["tire","Tires, alignment and balancing","Mounting, balancing, rotation and precision alignment to reduce wear and improve tracking.","Rotation · Balance · Alignment · TPMS"],
  ["inspect","Pre-purchase inspection","An independent, multi-point evaluation before you commit to a used vehicle.","Road test · Scan · Written report"]
];
$("#svcGrid").innerHTML = services.map(s => `<article class="svc"><svg viewBox="0 0 24 24" aria-hidden="true">${I[s[0]]}</svg><h3>${s[1]}</h3><p>${s[2]}</p><div class="tags">${s[3]}</div></article>`).join("") + `<article class="svc cta2"><div><h3>Not sure what it needs?</h3><p style="margin-top:12px">Describe the symptom. We will diagnose it and explain the fix before any work begins.</p></div><a class="btn k" href="#book" style="align-self:flex-start">Describe the issue <span class="arrow">→</span></a></article>`;
$("#bService").innerHTML = '<option value="">Select a service</option>' + services.map(s => `<option>${s[1]}</option>`).join("") + "<option>Not sure. Diagnose it.</option>";

const steps = [
  ["Intake","We record your concerns, mileage and vehicle history before any work starts."],
  ["Diagnose","Technicians test the affected systems and confirm the root cause."],
  ["Report","You receive a written estimate and inspection findings, in plain language."],
  ["Repair","Approved work is completed to manufacturer specification."],
  ["Verify","Every repair is road-tested and quality-checked before you pick up."]
];
$("#steps").innerHTML = steps.map((s,i) => `<div class="step"><span class="n">${String(i+1).padStart(2,"0")}</span><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join("");

const std = [
  ["Transparent pricing.","Itemized written estimates. No surprise charges at pickup."],
  ["Documented findings.","Measurements, readings and recommendations recorded for every visit."],
  ["Correct parts.","Components selected to meet or exceed original equipment specification."],
  ["Your approval first.","We explain the options and you decide what gets done, and when."]
];
$("#stdList").innerHTML = std.map(s => `<li><i aria-hidden="true"></i><div><b>${s[0]}</b><span>${s[1]}</span></div></li>`).join("");

/* contact details */
const telHref = "tel:" + SHOP.phone.replace(/[^\d+]/g,"");
$$("[data-tel]").forEach(a => a.href = telHref);
$$("[data-phone]").forEach(s => s.textContent = SHOP.phone);
$("#addr").innerHTML = esc(SHOP.street) + "<br>" + esc(SHOP.city);
$("#dirLink").href = SHOP.maps;
$("#reviewLink").href = SHOP.review;
const m = $("#mail"); m.textContent = SHOP.email; m.href = "mailto:" + SHOP.email;
$("#yr").textContent = new Date().getFullYear();

/* hours + open now */
const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const fmt = t => { let [h,mm] = t.split(":").map(Number); const ap = h >= 12 ? "pm" : "am"; h = h % 12 || 12; return h + ":" + String(mm).padStart(2,"0") + ap; };
// Use the shop's own clock (Eastern), not the visitor's.
const shopNow = () => { try { const p = Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value])); return {day:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday), mins:(+p.hour%24)*60 + +p.minute}; } catch(e) { const d = new Date(); return {day:d.getDay(), mins:d.getHours()*60+d.getMinutes()}; } };
const now = new Date(), S = shopNow(), today = S.day;
const order = [1,2,3,4,5,6,0];
$("#hours").innerHTML = order.map(d => { const h = SHOP.hours[d]; return `<div${d===today?' class="today"':""}><span class="d">${days[d]}${d===today?'<span class="tag">Today</span>':""}</span><span class="t">${h ? fmt(h[0]) + "–" + fmt(h[1]) : "Closed"}</span></div>`; }).join("");
const th = SHOP.hours[today];
if (th) {
  const mins = S.mins;
  const [o1,o2] = th[0].split(":").map(Number), [c1,c2] = th[1].split(":").map(Number);
  if (mins >= o1*60+o2 && mins < c1*60+c2) $("#openStatus").textContent = "Open today until " + fmt(th[1]);
}

/* booking */
const form = $("#bookForm"), done = $("#done");
try { $("#bDate").min = new Date(Date.now() - now.getTimezoneOffset()*60000).toISOString().slice(0,10); } catch(e) {}
form.addEventListener("input", e => e.target.classList.remove("err"));
form.addEventListener("submit", e => {
  e.preventDefault();
  let ok = true, first = null;
  form.querySelectorAll("[required]").forEach(f => { if (!f.value.trim()) { f.classList.add("err"); ok = false; first = first || f; } });
  if (!ok) { first.focus(); return; }
  const d = Object.fromEntries(new FormData(form));
  const text = [
    "Service request: Fox Automotive Care",
    "Name: " + d.name, "Phone: " + d.phone,
    "Vehicle: " + d.vehicle + (d.mileage ? " · " + d.mileage + " mi" : ""),
    "Service: " + d.service, "Preferred date: " + d.date,
    d.notes ? "Notes: " + d.notes : ""
  ].filter(Boolean).join("\n");
  $("#summary").textContent = text;
  done.classList.add("on");
  done.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest"});
});
$("#copyBtn").addEventListener("click", async () => {
  const b = $("#copyBtn");
  try { await navigator.clipboard.writeText($("#summary").textContent); b.textContent = "Copied"; }
  catch (err) { b.textContent = "Select the text to copy"; }
  setTimeout(() => b.textContent = "Copy request", 2200);
});
})();
