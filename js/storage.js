// Reads and writes the browser's local storage, which is how the app remembers changes.

App.storage = {
  guestsKey: "guestlist.guests",

  // On the very first visit, fill local storage with the seed data.
  seedIfEmpty: function () {
    if (localStorage.getItem(this.guestsKey) === null) {
      localStorage.setItem(this.guestsKey, JSON.stringify(App.seedGuests));
    }
  },

  loadGuests: function () {
    return JSON.parse(localStorage.getItem(this.guestsKey)) || [];
  },

  saveGuests: function (guests) {
    localStorage.setItem(this.guestsKey, JSON.stringify(guests));
  },

  // Puts everything back the way it started.
  resetAll: function () {
    localStorage.removeItem(this.guestsKey);
    this.seedIfEmpty();
  }
};
