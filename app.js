$(document).ready(function () {

  let names = [
    "peppermint punch",
    "ginger sparkle",
    "cocoa chill",
    "berry breeze",
    "cider glow"
  ];

  let mains = [
    "cranberry, soda, mint",
    "ginger ale, lime",
    "cocoa, cream",
    "berries, sprite",
    "cider, cinnamon"
  ];

  let recipes = [
    "mix cranberry juice, soda, mint.",
    "ginger ale + lime juice.",
    "heat cocoa, add cream.",
    "mash berries, add sprite.",
    "warm cider, add cinnamon."
  ];

  let calories = [
    150,
    120,
    220,
    140,
    180
  ];

  $(".drinkcard").each(function (i) {
    $(this).data("i", i);
  });

  $(".drinkcard").on("mouseover", function () {
    let i = $(this).data("i");
    $(this).find("p").text(recipes[i]);
  });

  $(".drinkcard").on("click", function () {
    let i = $(this).data("i");
    $(this).find("p").text("calories: " + calories[i]);
  });

  $(".drinkcard").on("mouseout", function () {
    let i = $(this).data("i");
    $(this).find("p").text(names[i] + "\n" + mains[i]);
  });

});
