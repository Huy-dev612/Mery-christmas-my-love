// Interactive surprise gift
(() => {
  const box = document.getElementById("giftBox");
  const message = document.getElementById("giftMessage");
  const hint = document.getElementById("giftHint");
  const again = document.getElementById("giftAgain");

  function openGift() {
    box.classList.add("open");
    message.classList.add("show");
    hint.textContent = "Một lời nhắn nhỏ dành riêng cho em ❤️";
    if (window.showToast) window.showToast("Một món quà nhỏ, thật nhiều yêu thương ❤️");
    makeHearts();
  }

  function makeHearts() {
    const area = document.querySelector(".gift-area");
    for (let i = 0; i < 12; i++) {
      const heart = document.createElement("span");
      heart.className = "floating-heart";
      heart.textContent = Math.random() > .5 ? "♥" : "♡";
      heart.style.left = `${25 + Math.random() * 50}%`;
      heart.style.setProperty("--drift", `${(Math.random() - .5) * 130}px`);
      heart.style.animationDelay = `${Math.random() * .5}s`;
      area.appendChild(heart);
      setTimeout(() => heart.remove(), 2400);
    }
  }

  box.addEventListener("click", openGift);
  again.addEventListener("click", () => {
    message.classList.remove("show");
    box.classList.remove("open");
    hint.textContent = "Chạm vào hộp quà để mở nhé, em yêu!";
    setTimeout(openGift, 250);
  });
})();
