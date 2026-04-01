
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");

  let isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("theme", isDark ? "dark" : "light");

  document.getElementById("darkModeToggle").textContent = isDark ? "🔆" : "🌙";
}


window.onload = function () {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    document.getElementById("darkModeToggle").textContent = "🔆";
  } else {
    document.getElementById("darkModeToggle").textContent = "🌙";
  }
};


let slideIndex = 1;
showSlide(slideIndex);

function plusSlides(n) {
  showSlide(slideIndex += n);
}

function currentSlide(n) {
  showSlide(slideIndex = n);
}

function showSlide(n) {
  let slides = document.getElementsByClassName("slide");
  let dots = document.getElementsByClassName("dot");

  if (n > slides.length) slideIndex = 1;
  if (n < 1) slideIndex = slides.length;

  for (let i = 0; i < slides.length; i++) slides[i].style.display = "none";
  for (let i = 0; i < dots.length; i++) dots[i].classList.remove("active");

  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].classList.add("active");
}

setInterval(() => plusSlides(1), 3000);


let cartItems = [];
let totalPrice = 0;


function addToCart(name, price) {
  alert(name + " added to cart!");
  cartItems.push({ name: name, price: price });
  totalPrice += price;
}


function checkout() {
  let list = document.getElementById("checkoutList");
  let total = document.getElementById("checkoutTotal");

  list.innerHTML = "";


  for (let i = 0; i < cartItems.length; i++) {
    let li = document.createElement("li");
    li.innerHTML = cartItems[i].name + " - ₱" + cartItems[i].price +
      " <button onclick='removeItem(" + i + ")'>Delete</button>";
    list.appendChild(li);
  }

  total.textContent = totalPrice;
  document.getElementById("checkoutPopup").style.display = "flex";
}


function removeItem(index) {
  totalPrice -= cartItems[index].price;
  cartItems.splice(index, 1);
  checkout(); 
}


function closePopup() {
  document.getElementById("checkoutPopup").style.display = "none";
}


function completePurchase() {
  if (cartItems.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert("Thank you for your purchase!");
  cartItems = [];
  totalPrice = 0;
  closePopup();
}
