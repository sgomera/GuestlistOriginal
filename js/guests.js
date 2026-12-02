// The guest list page: draws the rows, keeps the going-count fresh, and adds new guests.

App.storage.seedIfEmpty();

var guestList = document.getElementById("guest-list");
var goingCount = document.getElementById("going-count");
var addGuestForm = document.getElementById("add-guest-form");
var guestNameInput = document.getElementById("guest-name");
var guestEmailInput = document.getElementById("guest-email");

function renderGuestList() {
  var guests = App.storage.loadGuests();

  guestList.innerHTML = "";
  guests.forEach(function (guest) {
    guestList.appendChild(buildRow(guest));
  });

  var going = guests.filter(function (guest) {
    return guest.status === "going";
  });
  goingCount.textContent = going.length + " going";
}

function buildRow(guest) {
  var row = document.createElement("li");
  row.className = "guest-row";

  row.appendChild(App.ui.makeAvatar(guest.name));

  var name = document.createElement("p");
  name.className = "cell-name";
  name.textContent = guest.name;
  row.appendChild(name);

  var email = document.createElement("p");
  email.className = "cell-email";
  email.textContent = guest.email || "—";
  row.appendChild(email);

  var plusOnes = document.createElement("p");
  plusOnes.className = "cell-plusones";
  plusOnes.textContent = guest.plusOnes > 0 ? "+" + guest.plusOnes : "";
  row.appendChild(plusOnes);

  row.appendChild(App.ui.makeStatusBadge(guest.status));

  return row;
}

addGuestForm.addEventListener("submit", function (event) {
  event.preventDefault();

  var guests = App.storage.loadGuests();
  guests.push({
    id: "g" + Date.now(),
    name: guestNameInput.value,
    email: guestEmailInput.value,
    plusOnes: 0,
    status: "no reply"
  });
  App.storage.saveGuests(guests);

  addGuestForm.reset();
  renderGuestList();
});

document.getElementById("reset-data").addEventListener("click", function () {
  App.storage.resetAll();
  window.location.reload();
});

renderGuestList();
