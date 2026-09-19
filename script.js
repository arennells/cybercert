// ELEMENTS:
var grid = document.getElementById("gridCards");
var detail = document.getElementById("detail");
var detailTitle = document.getElementById("detailTitle");
var detailBody = document.getElementById("detailBody");
var btnBack = document.getElementById("btnBack");

// CREATING ELEMENTS
function makeEl(tag, cls, text) {
  var e = document.createElement(tag);
  if (cls != null && cls !== "") {
    e.className = cls;
  }
  if (text != null && text !== "") {
    e.textContent = text;
  }
  return e;
}

// BUILDING THE GRID
function buildGrid() {
  grid.innerHTML = "";
  var maxCards = 9;
  for (var i = 0; i < maxCards; i++) {
    if (!ROADMAP[i]) {
      break;
    }
    var card = buildCard(ROADMAP[i], i);
    grid.appendChild(card);
  }
}

// CREATING A CERT CARD
function buildCard(item, index) {
  var card = makeEl("article", "card");

  // Header: Logo + Title
  var head = makeEl("div", "head");
  var img = makeEl("img", "logo");
  img.src = item.img;
  img.alt = item.title + " logo";

  var title = makeEl("h3", "", index + 1 + ". " + item.title);

  head.appendChild(img);
  head.appendChild(title);

  // Description Section
  var desc = makeEl("p", "desc", item.desc);

  // Difficulty badge
  var badges = makeEl("div", "badges");
  var diffClass = "diff-hard";
  if (item.difficulty === "Easy") {
    diffClass = "diff-easy";
  } else if (item.difficulty === "Medium") {
    diffClass = "diff-med";
  }
  var diffBadge = makeEl("span", "badge " + diffClass, "Difficulty: " + item.difficulty);
  badges.appendChild(diffBadge);

  // CTA
  var cta = makeEl("div", "cta");
  var btn = makeEl("button", "btn", "Learn more");
  btn.addEventListener("click", function () {
    openDetail(item);
  });
  cta.appendChild(btn);

  // Assemble card
  card.appendChild(head);
  card.appendChild(desc);
  card.appendChild(badges);
  card.appendChild(cta);

  return card;
}

// "Learn More" SECTION
function openDetail(item) {
  detailTitle.textContent = item.title || "";
  detailBody.innerHTML = "";

  var box = makeEl("div", "detail-box");

  // Summary
  var s1 = makeEl("div", "detail-section");
  s1.appendChild(makeEl("h4", "", "Summary"));
  var summaryText = "";
  if (item.learn && item.learn.summary) {
    summaryText = item.learn.summary;
  }
  s1.appendChild(makeEl("p", "", summaryText));
  box.appendChild(s1);

  // Details
  var s2 = makeEl("div", "detail-section");
  s2.appendChild(makeEl("h4", "", "Details"));
  var kv = makeEl("div", "kv");

  var meta = {};
  if (item.learn && item.learn.meta) {
    meta = item.learn.meta;
  }

  var pairs = [
    ["Vendor", meta.Vendor ? meta.Vendor : ""],
    ["Level", meta.Level ? meta.Level : ""],
    ["Prereq", meta.Prereq ? meta.Prereq : ""],
    ["Study Time", item.time ? item.time : ""],
    ["Cost", meta.Cost ? meta.Cost : ""]
  ];

  for (var i = 0; i < pairs.length; i++) {
    var kDiv = makeEl("div", "k", pairs[i][0]);
    var vDiv = makeEl("div", "", pairs[i][1]);
    kv.appendChild(kDiv);
    kv.appendChild(vDiv);
  }
  s2.appendChild(kv);
  box.appendChild(s2);

  // Learning objectives
  var s3 = makeEl("div", "detail-section");
  s3.appendChild(makeEl("h4", "", "Learning Objectives"));

  var ul = document.createElement("ul");
  var steps = [];
  if (item.learn && item.learn.steps && Array.isArray(item.learn.steps)) {
    steps = item.learn.steps;
  }
  for (var j = 0; j < steps.length; j++) {
    var li = document.createElement("li");
    li.textContent = steps[j];
    ul.appendChild(li);
  }
  s3.appendChild(ul);
  box.appendChild(s3);

  // Mount + show
  detailBody.appendChild(box);
  detail.classList.remove("hidden");

  // Scroll 
  detail.scrollIntoView({ behavior: "smooth", block: "start" });
}

// BACK BUTTON 
btnBack.addEventListener("click", function () {
  detail.classList.add("hidden");
  detailBody.innerHTML = "";
});

buildGrid();
