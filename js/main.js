$(document).ready(function () {
  new Typed("#animatingStr", {
    stringsElement: "#typedStr",
    typeSpeed: 50,
  });
  // For jQuery
  $("#wave-1").wavify({
    height: 800,
    bones: 3,
    amplitude: 40,
    color: "#9a48fa",
    speed: 0.15,
  });
  $("#wave-2").wavify({
    height: 700,
    bones: 4,
    amplitude: 40,
    color: "#140a42",
    speed: 0.25,
  });
});
