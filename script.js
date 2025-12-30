let size = 80;
let hits = 0;

function move() {
  target.style.width = size + "px";
  target.style.height = size + "px";
  target.style.left =
    Math.random() * (window.innerWidth - size) + "px";
  target.style.top =
    Math.random() * (window.innerHeight - size) + "px";
}

function hit() {
  hits++;
  size -= 6;
  document.getElementById("hits").innerText = hits;
  if (size <= 10) {
    alert("Game Over! Hits: " + hits);
    return;
  }
  move();
}

move();
