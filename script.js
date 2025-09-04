const ratingText = document.getElementById("rating-text");
const stars = document.querySelectorAll(".stars input");

stars.forEach((star) => {
  star.addEventListener("change", function () {
    const value = this.value;
    if (value == 1) {
      ratingText.textContent = value + " star rating";
    } else {
      ratingText.textContent = value + " stars rating";
    }
  });
});
