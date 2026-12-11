// Open envelope and type the personal letter
(() => {
  const openButton = document.getElementById("letterOpen");
  const paper = document.getElementById("letterPaper");
  const output = document.getElementById("typedLetter");
  const hint = document.getElementById("letterHint");
  const replay = document.getElementById("replayLetter");

  const letter = `Giáng sinh lại đến rồi, và anh muốn dành những lời chân thành nhất cho em.

Cảm ơn em vì đã ở bên anh, vì những nụ cười, những câu chuyện nhỏ và cả những khoảnh khắc bình dị mà chúng mình cùng chia sẻ. Có thể anh không phải lúc nào cũng nói ra, nhưng anh luôn trân trọng sự hiện diện của em.

Anh mong em luôn vui vẻ, bình an và gặp thật nhiều điều tốt đẹp. Nếu có thể ước một điều trong mùa Giáng sinh này, anh mong chúng mình sẽ tiếp tục nắm tay nhau, cùng trưởng thành và tạo thêm thật nhiều kỷ niệm.

Chúc em yêu một mùa Giáng sinh thật ấm áp. Anh thương em nhiều! ❤️`;

  let typingTimer = null;
  function typeLetter() {
    clearInterval(typingTimer);
    output.textContent = "";
    let index = 0;
    typingTimer = setInterval(() => {
      output.textContent += letter.charAt(index);
      index++;
      if (index >= letter.length) clearInterval(typingTimer);
    }, 28);
  }

  function revealLetter() {
    openButton.classList.add("open");
    paper.classList.add("show");
    hint.textContent = "Một lá thư nhỏ, viết riêng cho em ❤️";
    setTimeout(typeLetter, 500);
    setTimeout(() => paper.scrollIntoView({ behavior: "smooth", block: "center" }), 350);
  }

  openButton.addEventListener("click", revealLetter);
  replay.addEventListener("click", typeLetter);
})();
