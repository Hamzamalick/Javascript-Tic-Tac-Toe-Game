let btns = document.querySelectorAll(".btn");
let winner = document.querySelector(".winner");

let turn0 = true;

const winningPattern = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

btns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    if (turn0) {
      btn.innerText = "O";
      turn0 = false;
    } else {
      btn.innerText = "X";
      turn0 = true;
    }
    btn.disabled = true;
    myWinner();
  });
});

function myWinner() {
  for (let pattern of winningPattern) {
    let pos1 = btns[pattern[0]].innerText;
    let pos2 = btns[pattern[1]].innerText;
    let pos3 = btns[pattern[2]].innerText;

    if (pos1 && pos2 && pos3) {
      if (pos1 === pos2 && pos2 === pos3) {
        winner.innerText = `Winner is ${pos1}`
        // disable all buttons after win
        btns.forEach(btn => btn.disabled = true);
        return;
      }
    }
  }
}
