const heart = document.getElementById("heart");

// Натискаєш на сердечко — воно б’ється
heart.addEventListener("click", () => {
  heart.classList.toggle("beat");
});
