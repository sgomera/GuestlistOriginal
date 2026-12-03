// The guest list page: draws the rows, keeps the going-count fresh, and adds new guests.

App.storage.seedIfEmpty();

var guestList = document.getElementById("guest-list");
var goingCount = document.getElementById("going-count");
var addGuestForm = document.getElementById("add-guest-form");
var guestNameInput = document.getElementById("guest-name");
var guestEmailInput = document.getElementById("guest-email");
var filterToggle = document.getElementById("filter-toggle");
var filterPanel = document.getElementById("filter-panel");
var filterSelectAll = document.getElementById("filter-select-all");
var statusFilterInputs = document.querySelectorAll(".status-filter-checkbox");
var filterPreview = document.getElementById("filter-preview");
var filterResetButton = document.getElementById("reset-filter");
var filterApplyButton = document.getElementById("apply-filter");
var activeFilters = document.getElementById("active-filters");
var filterEmptyState = document.getElementById("filter-empty-state");
var filterEmptyDescription = document.getElementById("filter-empty-description");
var clearAllFiltersButton = document.getElementById("clear-all-filters");
var guestCount = document.getElementById("guest-count");

var guestStatuses = ["going", "maybe", "declined", "no reply"];
var statusLabels = {
  going: "Going",
  maybe: "Maybe",
  declined: "Declined",
  "no reply": "No reply"
};
var appliedStatuses = [];
var draftStatuses = [];

function renderGuestList() {
  var guests = App.storage.loadGuests();
  var visibleGuests = getMatchingGuests(guests, appliedStatuses);
  var isFiltered = appliedStatuses.length > 0 && appliedStatuses.length < guestStatuses.length;
  var showFilterEmptyState = isFiltered && visibleGuests.length === 0;

  guestList.innerHTML = "";
  visibleGuests.forEach(function (guest) {
    guestList.appendChild(buildRow(guest));
  });
  guestList.hidden = showFilterEmptyState;
  filterEmptyState.hidden = !showFilterEmptyState;

  if (showFilterEmptyState) {
    filterEmptyDescription.textContent =
      "No guests have the selected RSVP statuses: " +
      getStatusLabels(appliedStatuses).join(", ") +
      ".";
  }

  var going = guests.filter(function (guest) {
    return guest.status === "going";
  });
  goingCount.textContent = going.length + " going";

  guestCount.textContent = formatGuestCount(visibleGuests.length);
  renderActiveFilters();
  updateFilterPreview();
}

function getMatchingGuests(guests, statuses) {
  if (statuses.length === 0 || statuses.length === guestStatuses.length) {
    return guests;
  }

  return guests.filter(function (guest) {
    return statuses.indexOf(guest.status) !== -1;
  });
}

function formatGuestCount(count) {
  return count + (count === 1 ? " guest" : " guests");
}

function getStatusLabels(statuses) {
  return statuses.map(function (status) {
    return statusLabels[status];
  });
}

function setDraftStatuses(statuses) {
  draftStatuses = guestStatuses.filter(function (status) {
    return statuses.indexOf(status) !== -1;
  });
  updateStatusCheckboxes();
  updateFilterPreview();
}

function updateStatusCheckboxes() {
  Array.prototype.forEach.call(statusFilterInputs, function (input) {
    input.checked = draftStatuses.indexOf(input.value) !== -1;
  });
  filterSelectAll.checked = draftStatuses.length === guestStatuses.length;
  filterSelectAll.indeterminate =
    draftStatuses.length > 0 && draftStatuses.length < guestStatuses.length;
}

function updateFilterPreview() {
  filterPreview.hidden = draftStatuses.length === 0;
  if (draftStatuses.length > 0) {
    var guests = App.storage.loadGuests();
    filterPreview.textContent = formatGuestCount(
      getMatchingGuests(guests, draftStatuses).length
    );
  }
}

function renderActiveFilters() {
  activeFilters.innerHTML = "";
  activeFilters.hidden = appliedStatuses.length === 0;

  appliedStatuses.forEach(function (status) {
    var pill = document.createElement("span");
    pill.className = "filter-pill";
    pill.appendChild(document.createTextNode(statusLabels[status]));

    var removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "filter-pill-remove";
    removeButton.setAttribute("aria-label", "Remove " + statusLabels[status] + " filter");
    removeButton.appendChild(makeRemoveIcon());
    removeButton.addEventListener("click", function () {
      removeStatusFilter(status);
    });

    pill.appendChild(removeButton);
    activeFilters.appendChild(pill);
  });
}

function makeRemoveIcon() {
  var namespace = "http://www.w3.org/2000/svg";
  var icon = document.createElementNS(namespace, "svg");
  icon.setAttribute("viewBox", "0 0 16 16");
  icon.setAttribute("aria-hidden", "true");
  icon.setAttribute("focusable", "false");

  var path = document.createElementNS(namespace, "path");
  path.setAttribute("d", "m4 4 8 8M12 4 4 12");
  path.setAttribute("fill", "none");
  path.setAttribute("stroke", "currentColor");
  path.setAttribute("stroke-linecap", "round");
  path.setAttribute("stroke-width", "1.5");
  icon.appendChild(path);

  return icon;
}

function removeStatusFilter(status) {
  appliedStatuses = appliedStatuses.filter(function (appliedStatus) {
    return appliedStatus !== status;
  });
  setDraftStatuses(appliedStatuses);
  renderGuestList();
}

function closeFilterPanel() {
  filterPanel.hidden = true;
  filterToggle.setAttribute("aria-expanded", "false");
  setDraftStatuses(appliedStatuses);
}

function resetFilters() {
  appliedStatuses = [];
  setDraftStatuses([]);
  renderGuestList();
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

filterToggle.addEventListener("click", function () {
  if (filterPanel.hidden) {
    setDraftStatuses(appliedStatuses);
    filterPanel.hidden = false;
    filterToggle.setAttribute("aria-expanded", "true");
  } else {
    closeFilterPanel();
  }
});

filterSelectAll.addEventListener("change", function () {
  setDraftStatuses(filterSelectAll.checked ? guestStatuses : []);
});

Array.prototype.forEach.call(statusFilterInputs, function (input) {
  input.addEventListener("change", function () {
    var selectedStatuses = draftStatuses.slice();
    if (input.checked && selectedStatuses.indexOf(input.value) === -1) {
      selectedStatuses.push(input.value);
    } else if (!input.checked) {
      selectedStatuses = selectedStatuses.filter(function (status) {
        return status !== input.value;
      });
    }
    setDraftStatuses(selectedStatuses);
  });
});

filterResetButton.addEventListener("click", function () {
  resetFilters();
  closeFilterPanel();
  filterToggle.focus();
});

filterApplyButton.addEventListener("click", function () {
  appliedStatuses = draftStatuses.slice();
  renderGuestList();
  closeFilterPanel();
  filterToggle.focus();
});

clearAllFiltersButton.addEventListener("click", function () {
  resetFilters();
  closeFilterPanel();
});

document.addEventListener("click", function (event) {
  var clickedFilterButton =
    filterToggle.contains(event.target) || filterPanel.contains(event.target);
  var clickedFilterPill =
    event.target.closest && event.target.closest(".filter-pill-remove");
  if (!filterPanel.hidden && !clickedFilterButton && !clickedFilterPill) {
    closeFilterPanel();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !filterPanel.hidden) {
    closeFilterPanel();
    filterToggle.focus();
  }
});

document.getElementById("reset-data").addEventListener("click", function () {
  App.storage.resetAll();
  window.location.reload();
});

renderGuestList();
