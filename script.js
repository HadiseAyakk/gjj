const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const container = document.getElementById("container");
const canvas = document.getElementById("alx");
const loveText = document.getElementById("loveText");

// Hayır butonu: dokununca / tıklayınca kaçsın 😈
function moveNoButton() {
  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}

// Hem mobil hem PC için
noBtn.addEventListener("click", moveNoButton);
noBtn.addEventListener("touchstart", moveNoButton);

// Evet'e basınca kalpler + yazı çıksın ❤️
yesBtn.addEventListener("click", () => {
  container.style.display = "none";
  canvas.style.display = "block";
  loveText.style.display = "block";
  startHearts();
});

// ==================
// KALP ANİMASYONU
// ==================

function startHearts() {
  var c = document.getElementById('alx');
  var a = c.getContext('2d');

  let e = [];
  let h = [];
  let WIDTH = c.width = innerWidth;
  let HEIGHT = c.height = innerHeight;
  let v = 32 + 16 + 8;
  let R = Math.random;
  let C = Math.cos;
  let Y = 6.3;

  for (let i = 0; i < Y ; i += 0.2) 
    h.push([WIDTH / 2  + 210 * Math.pow(Math.sin(i), 3), 
      HEIGHT / 2  + 13 * -(15 * C(i) - 5 * C(2 * i) - 2 * C(3 * i) - C(4 * i))]);

  for (let i = 0; i < Y  ; i += 0.4) 
    h.push([WIDTH / 2  + 150 * Math.pow(Math.sin(i), 3), 
      HEIGHT / 2  + 9 * -(15 * C(i) - 5 * C(2 * i) - 2 * C(3 * i) - C(4 * i))]);

  for (let i = 0; i < Y  ; i += 0.8) 
    h.push([WIDTH / 2  + 90 * Math.pow(Math.sin(i), 3), 
      HEIGHT / 2  + 5 * -(15 * C(i) - 5 * C(2 * i) - 2 * C(3 * i) - C(4 * i))]);

  for (let i = 0; i < v;) {
      let x = R() * WIDTH;
      let y = R() * HEIGHT;
      let H = 80 * (i / v) + Math.random * 100;
      let S = 40 * R() + 60;
      let B = 60 * R() + 20;
      let f = [];
      for (let k = 0; k < v;) f[k++] = {
          x: x,
          y: y,
          X: 0,
          Y: 0,
          R: 1 - k / v + 1,
          S: R() + 1,
          q: ~~(R() * v),
          D: 2 * (i % 2) - 1,
          F: 0.2 * R() + 0.7,
          f: "hsla(" + ~~H + "," + ~~S + "%," + ~~B + "%,.1)"
      };
      e[i++] = f
  }

  function path(d) {
      a.fillStyle = d.f;
      a.beginPath();
      a.arc(d.x, d.y, d.R, 0, Y, 1);
      a.closePath();
      a.fill()
  }

  setInterval(function () {
      a.fillStyle = "rgba(3, 1, 26, 0.2)";
      a.fillRect(0, 0, WIDTH, HEIGHT);
      for (let i = v; i--;) {
          let f = e[i];
          let u = f[0];
          let q = h[u.q];
          let D = u.x - q[0];
          let E = u.y - q[1];
          let G = Math.sqrt(D * D + E * E);
          10 > G && (0.95 < R() ? u.q = ~~ (R() * v) : (0.99 < R() && (u.D *= -1), u.q += u.D, u.q %= v, 0 > u.q && (u.q += v)));
          u.X += -D / G * u.S;
          u.Y += -E / G * u.S;
          u.x += u.X;
          u.y += u.Y;
          path(u);
          u.X *= u.F;
          u.Y *= u.F;
          for (let k = 0; k < v - 1;) {
            let T = f[k];
            let N = f[++k];
            N.x -= 0.7 * (N.x - T.x);
            N.y -= 0.7 * (N.y - T.y);
            path(N);
          }
      }
  }, 25);
}

