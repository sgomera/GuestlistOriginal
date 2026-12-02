// Small helpers for drawing the list: avatars and status badges.

App.ui = {

  // Turns "Nadia Rahman" into "NR".
  initials: function (name) {
    var parts = name.trim().split(" ");
    var first = parts[0].charAt(0);
    var last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : "";
    return (first + last).toUpperCase();
  },

  // Picks one of six avatar colors, always the same one for the same name.
  colorNumberFor: function (name) {
    var total = 0;
    for (var i = 0; i < name.length; i++) {
      total = total + name.charCodeAt(i);
    }
    return total % 6;
  },

  // A colored circle with the guest's initials.
  makeAvatar: function (name) {
    var avatar = document.createElement("span");
    avatar.className = "avatar avatar-color-" + App.ui.colorNumberFor(name);
    avatar.textContent = App.ui.initials(name);
    avatar.setAttribute("aria-hidden", "true");
    return avatar;
  },

  // A labeled RSVP badge, like "Going" or "No reply".
  makeStatusBadge: function (status) {
    var badge = document.createElement("span");
    badge.className = "badge badge-" + status.replace(" ", "-");
    badge.textContent = status.charAt(0).toUpperCase() + status.slice(1);
    return badge;
  }
};
