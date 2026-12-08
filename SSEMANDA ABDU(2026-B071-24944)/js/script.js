/* Gentle Stride JavaScript | Student: SSEMANDA ABDU (2026-B071-24944) */

var whatsappNumber = "256755856662";

// Open or close menu on small screens
function toggleMenu() {
  var nav = document.getElementById("nav-links");
  nav.classList.toggle("show-menu");
}

// Show only products matching the selected category(AI TOOL)
function filterProducts(category, btn) {
  var buttons = document.getElementsByClassName("filter-btn");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }
  btn.classList.add("active");

  var cards = document.getElementsByClassName("product-card");
  var count = 0;

  for (var i = 0; i < cards.length; i++) {
    var cardCat = cards[i].getAttribute("data-category");
    if (category === "all" || cardCat === category) {
      cards[i].style.display = "block";
      count = count + 1;
    } else {
      cards[i].style.display = "none";
    }
  }

  document.getElementById("item-count").innerText = "Showing " + count + " product(s)";
}

// Open WhatsApp with a pre-filled item message(AI TOOL)
function orderWhatsApp(name, price) {
  var text = "Hello Gentle Stride, I want to order " + name + " (UGX " + price + "). My size is: ";
  window.open("https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(text), "_blank");
}

// Feature 1: Recommend an item based on occasion and budget(AI TOOL)
function findStyleMatch() {
  var occasion = document.getElementById("occasion").value;
  var budget = document.getElementById("budget").value;

  var title = "White Leather Sneakers";
  var price = "UGX 130,000";
  var desc = "Clean sneakers that go easily with jeans, chinos, or shorts.";
  var img = "images/white-leather-sneakers.jpeg";

  if (occasion === "wedding" && budget === "300000") {
    title = "Black Oxford Shoe";
    price = "UGX 180,000";
    desc = "Polished genuine leather for formal events and weddings.";
    img = "images/black-oxford-shoe.jpeg";
  } else if (occasion === "office") {
    title = "Brown Leather Loafers";
    price = "UGX 150,000";
    desc = "Smart slip-on comfort for long office days.";
    img = "images/brown-leather-loafers.jpeg";
  } else if (occasion === "gift" && budget === "300000") {
    title = "Gold-Tone Steel Watch";
    price = "UGX 250,000";
    desc = "A statement watch presented in branded packaging.";
    img = "images/gold-tone-steel-watch.jpeg";
  } else if (budget === "80000") {
    title = "Tan Envelope Clutch";
    price = "UGX 70,000";
    desc = "A relaxed, budget-friendly leather clutch for everyday outings.";
    img = "images/tan-envelope-clutch.jpg";
  }

  document.getElementById("match-img").src = img;
  document.getElementById("match-title").innerText = title;
  document.getElementById("match-price").innerText = price;
  document.getElementById("match-desc").innerText = desc;

  var waMsg = "Hello Gentle Stride, I matched with " + title + " (" + price + "). Is it available?";
  document.getElementById("match-link").href = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(waMsg);
  document.getElementById("quiz-output").style.display = "flex";
}

// Feature 2: Convert UK shoe size to EU and US sizes
function convertShoeSize() {
  var uk = document.getElementById("uk-size").value;
  var text = "UK 8 = EU 42 = US 9";

  if (uk === "6") text = "UK 6 = EU 39 = US 7";
  else if (uk === "7") text = "UK 7 = EU 40.5 = US 8";
  else if (uk === "8") text = "UK 8 = EU 42 = US 9";
  else if (uk === "9") text = "UK 9 = EU 43 = US 10";
  else if (uk === "10") text = "UK 10 = EU 44.5 = US 11";
  else if (uk === "11") text = "UK 11 = EU 46 = US 12";

  document.getElementById("size-display").innerText = text;
}

// Show confirmation banner without reloading the page
function submitContactForm(event) {
  event.preventDefault();                          // stop the normal page reload
  var form = event.target;                         // the form that was submitted
  var banner = document.getElementById("form-success");
  var button = form.querySelector("button[type='submit']");
  button.textContent = "Sending...";

  fetch("https://api.web3forms.com/submit", { method: "POST", body: new FormData(form) })
    .then(function (response) { return response.json(); })   // read the service's answer
    .then(function (data) {
      if (data.success) {                                    // the message arrived
        banner.textContent = "Thank you. Your message has been sent and we will reply soon.";
        form.reset();
      } else {                                               // the service refused it
        banner.textContent = "Sorry, the message was not sent. Please use WhatsApp instead.";
      }
      banner.style.display = "block";
      button.textContent = "Send Message";
    })
    .catch(function () {                                     // no internet or other error
      banner.textContent = "Sorry, the message was not sent. Please use WhatsApp instead.";
      banner.style.display = "block";
      button.textContent = "Send Message";
    });
}