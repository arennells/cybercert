// ELEMENTS:
// structure:
// var → declares a variable
// grid, detail, detailTitle, detailBody, btnBack → the variable name
// document → the HTML document
// .getElementByID(...) → built-in method that finds elements by its id.
// 'gridCards', 'detail', 'detailTitle', 'detailBody', 'btnBack' → the id to search for
var grid = document.getElementById("gridCards");
var detail = document.getElementById("detail");
var detailTitle = document.getElementById("detailTitle");
var detailBody = document.getElementById("detailBody");
var btnBack = document.getElementById("btnBack");

// CREATING ELEMENTS
// structure:
// var → declares a variable
// e → the varialbe name
// document → the HTML document
// .createElement(tag) → creates a new DOM element using the tag name
// if(cls != null && cls !== ''){ e.className = cls;} → if a class is defined, e.className is set to it
// if(text != null && text !== ''){ e.textContent = text; } → if there is text, e.textContent is set to it
// return e → returns the newly created element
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
// structure:
// grid.innerHTML = '' → clear out the grid container
// var maxCards = 9 → there are a total of  9 cards
// for (var i=0; i<maxCards; i++) → iterates through every card placement
// if(!ROADMAP[i]){break;} → if there is no item, end loop
// var card = buildCard(ROADMAP[i], i); → create a card at the index
// grid.appendChild(card); → place the card in the container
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
// structure:
// var card = makeEl('article', 'card'); → create an element of tag=article and class=card
// var head = makeEl('div, 'head'); → create an element of tag=div and class=head
//
// Header: Logo + Title
// var img = makeEl('img', 'logo'); → create an element of tag=img and class=logo
// img.src = item.img; → set the image path
// img.alt = item.title + " logo"; → set alt text
//
// var title = makeEl('h3','', index+1+". "+item.title); → create an heading with the cert name and number
//
// head.appendChild(img); → add the logo inside the container
// head.appendChild(title); → add the title inside the container
//
// Description Section
// var desc = makeEl('p', 'desc', item.desc); → create an element of tag=p, class=desc, and text=item.desc
//
// Difficulty Badge
// var badges = makeEl('div', 'badges'); → create an element of type=div and class=badges
// var diffClass = "diff-hard"; → create a variable for difficulty: difficult
// if (item.difficulty == "Easy"){ diffClass="diff-easy";} → if difficulty: easy, set it to easy
// else if(item.difficulty == "Medium") {diffClass="diff-med";} →if difficulty: medium, set it to medium
// var diffBadge = makeEl("span", "badge "+ diffClass, "Difficulty: "+ item.difficulty); → create a element of type=span, class=badge, text=difficulty
// badges.appendChild(diffBadge); → add the difficulty badge to the badge container
//
// CTA
// var cta = makeEl('div', 'cta'); → create an element of type=div and class= cta
// var btn = makeEl('button', 'btn', 'Learn More'); → create a element of type=button, class=btn, and text=Learn More
// btn.addEventListener('click', function(){ openDetail(item);}); → the Learn More section appears when the button is clicked
// cta.appendChild(btn); → add the button to the CTA seciton
//
// Assemble Card
// card.appendChild(head); → add the logo and title to the card
// card.appendchild(desc); → add the description to the card
// card.appendchild(badges); → add the difficulty badge to the card
// card.appendchild(cta); → add the button to the card
//
// return card → returns the newly created card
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
// structure:
// detailTitle.textContent=item.title || ""; → set the cert title
// detailBody.innerHTML=""; → clears the body
//
// var box = makeEl("div", "detail-box"); → create a element with type=div and class=detail-box
//
// Summary
// var s1 = makeEL("div", "detail-section"); → create e element with type=div and class=detail-section
// s1.appendChild(makeEl("h4, "", "Summary")); → adds a heading titled "Summary"
// var summaryText=""; → variable that holds the summary
// if(item.learn && item.learn.summary){summaryText = item.learn.summary;} → checks if there is a summary and adds it
// box.appendChild(s1) → adds the summary section
//
// Details
// var s2 = makeEl("div", "detail-section"); → create a elemtn with type=div and class=detail-box
// s2.appendChild(makeEl("h4, "", "Details")); → adds a heading titled "Details"
// var kv = makeEL("div", "kv"); → create a element with type=div and class=kv
//
// var meta={}; → an empty object for metadata
// if (item.learn && item.learn.meta) {meta = item.learn.meta;} → check if there is metadata and adds it
//
// var pairs = [....]; → builds an array of label + values
//
// for(var i=0; i<pairs.length; i++){...} → for every label + value pair, adds the values in the container
//
// s2.appendChild(kv); → places the list into the details section
// box.appendChild(s2); → adds the details section to the outer box
//
// Learning Objectives
// var s3 = makeEl('div', 'detail-section') → creates an element with types=div and class=detail-section
// s3.appendChild(makeEl("h4", "", "Learning Objective")); → adds a heading tittled "Learning Objectives"
//
// var ul = document.createElement("ul"); → creates bullet points
// var steps = []; → starts an array for each objective
// if (item.learn && item.learn.steps && Array.isArray(item.learn.steps)) {steps = item.learn.steps;} → checks if there are any learning objectives and adds them
// for (var j = 0; j < steps.length; j++) {...} → loop through and add the bullet points
// s3.appendChild(kv); → put itinto the objectives section
// box.appendChild(s2); → adds objectives section to the container
//
// Mount + Show 
// detailBody.appendChild(box); → insert the box to the body 
// detail.classList.remove('hidden'); → reveals the panel by removing 'hidden'
//
// Scroll 
// detail.scrollIntoView(...) → scrools down to the "Learn More" section 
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
// structure: 
// btnBack.addEventListener(.....) → when the user clicks the back button, the "Learn More" panel becomes hidden
btnBack.addEventListener("click", function () {
  detail.classList.add("hidden");
  detailBody.innerHTML = "";
});

// buildGrid(); → runs the function to make the grid appear
buildGrid();
