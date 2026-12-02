
function loadBasket() {
  var saved = localStorage.getItem("basket");
  if (saved == null) {
    return [];
  }
  return JSON.parse(saved);
}


function saveBasket(basket) {
  localStorage.setItem("basket", JSON.stringify(basket));
}


function addToBasket(name, price) {
  var basket = loadBasket();
  basket.push({ name: name, price: price });
  saveBasket(basket);
  showCount();
  alert(name + " was added to your basket!");
}


function showCount() {
  var basket = loadBasket();
  document.getElementById("basket-count").textContent = basket.length;
}


function showBasket() {

  
  var basket = loadBasket();
  var rows = "";
  var total = 0;

  if (basket.length == 0) {
    rows = "<tr><td colspan='3'>Your basket is empty.</td></tr>";
  }
  for (var i = 0; i < basket.length; i++) {
    rows = rows + "<tr>";
    rows = rows + "<td>" + basket[i].name + "</td>";
    rows = rows + "<td>" + basket[i].price.toFixed(2) + " TND</td>";
    rows = rows + "<td><button onclick='removeItem(" + i + ")'>Remove</button></td>";
    rows = rows + "</tr>";
    total = total + basket[i].price;
  }
  document.getElementById("basket-rows").innerHTML = rows;
  document.getElementById("total").textContent = total.toFixed(2);
}


function removeItem(i) {
  var basket = loadBasket();
  basket.splice(i, 1);
  saveBasket(basket);
  showBasket();
  showCount();
}


function clearBasket() {
  saveBasket([]);
  showBasket();
  showCount();
}


function showSummary() {

  var basket = loadBasket();
  var list = "";
  var total = 0;

  if (basket.length == 0) {
    list = "<li>Your basket is empty.</li>";
  }
  for (var i = 0; i < basket.length; i++) {
    list = list + "<li>" + basket[i].name + " - " + basket[i].price.toFixed(2) + " TND</li>";
    total = total + basket[i].price;
  }
  document.getElementById("summary-list").innerHTML = list;
  document.getElementById("summary-total").textContent = total.toFixed(2);
}


function confirmOrder() {

  var basket = loadBasket();
  if (basket.length == 0) {
    alert("Your basket is empty. Add some products first!");
    return;
  }
  localStorage.setItem("thanksName", document.getElementById("first-name").value);
  localStorage.setItem("thanksEmail", document.getElementById("email").value);
  localStorage.setItem("thanksTotal", document.getElementById("summary-total").textContent);
  saveBasket([]);
  window.location.href = "thank-you.html";

}


function showThanks() {
  document.getElementById("thanks-name").textContent = localStorage.getItem("thanksName");
  document.getElementById("thanks-email").textContent = localStorage.getItem("thanksEmail");
  document.getElementById("thanks-total").textContent = localStorage.getItem("thanksTotal");
}
