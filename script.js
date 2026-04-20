let abmChart = null;
let gbmChart = null;

const nSlider = document.getElementById("nSlider");
const tSlider = document.getElementById("tSlider");
const muSlider = document.getElementById("muSlider");
const sigmaSlider = document.getElementById("sigmaSlider");
const s0Slider = document.getElementById("s0Slider");
const x0Slider = document.getElementById("x0Slider");

const nValue = document.getElementById("nValue");
const tValue = document.getElementById("tValue");
const muValue = document.getElementById("muValue");
const sigmaValue = document.getElementById("sigmaValue");
const s0Value = document.getElementById("s0Value");
const x0Value = document.getElementById("x0Value");

function aggiornaValoriUI() {
  nValue.textContent = nSlider.value;
  tValue.textContent = tSlider.value;
  muValue.textContent = Number(muSlider.value).toFixed(2);
  sigmaValue.textContent = Number(sigmaSlider.value).toFixed(2);
  s0Value.textContent = s0Slider.value;
  x0Value.textContent = x0Slider.value;
}

nSlider.oninput = aggiornaValoriUI;
tSlider.oninput = aggiornaValoriUI;
muSlider.oninput = aggiornaValoriUI;
sigmaSlider.oninput = aggiornaValoriUI;
s0Slider.oninput = aggiornaValoriUI;
x0Slider.oninput = aggiornaValoriUI;

function generaNormaleStandard() {
  let u1 = Math.random();
  let u2 = Math.random();

  if (u1 === 0) {
    u1 = 0.000001;
  }

  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

function generaABM(T, n, mu, sigma, x0) {
  const dt = T / n;
  const punti = [];
  let x = x0;

  punti.push({ x: 0, y: x });

  for (let k = 1; k <= n; k++) {
    const z = generaNormaleStandard();
    x = x + mu * dt + sigma * Math.sqrt(dt) * z;
    punti.push({
      x: k * dt,
      y: x
    });
  }

  return punti;
}

function generaGBM(T, n, mu, sigma, s0) {
  const dt = T / n;
  const punti = [];
  let w = 0;

  punti.push({ x: 0, y: s0 });

  for (let k = 1; k <= n; k++) {
    const z = generaNormaleStandard();
    w = w + Math.sqrt(dt) * z;

    const t = k * dt;
    const s = s0 * Math.exp((mu - 0.5 * sigma * sigma) * t + sigma * w);

    punti.push({
      x: t,
      y: s
    });
  }

  return punti;
}

function creaGraficoABM(data) {
  const ctx = document.getElementById("abmChart").getContext("2d");

  if (abmChart !== null) {
    abmChart.destroy();
  }

  abmChart = new Chart(ctx, {
    type: "line",
    data: {
      datasets: [
        {
          label: "Arithmetic Brownian Motion (ABM)",
          data: data,
          borderWidth: 2,
          pointRadius: 0,
          fill: false,
          parsing: false
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        title: {
          display: true,
          text: "Arithmetic Brownian Motion"
        },
        legend: {
          display: true
        }
      },
      scales: {
        x: {
          type: "linear",
          title: {
            display: true,
            text: "Time t"
          }
        },
        y: {
          title: {
            display: true,
            text: "X(t)"
          }
        }
      }
    }
  });
}

function creaGraficoGBM(data) {
  const ctx = document.getElementById("gbmChart").getContext("2d");

  if (gbmChart !== null) {
    gbmChart.destroy();
  }

  gbmChart = new Chart(ctx, {
    type: "line",
    data: {
      datasets: [
        {
          label: "Geometric Brownian Motion (GBM)",
          data: data,
          borderWidth: 2,
          pointRadius: 0,
          fill: false,
          parsing: false
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        title: {
          display: true,
          text: "Geometric Brownian Motion"
        },
        legend: {
          display: true
        }
      },
      scales: {
        x: {
          type: "linear",
          title: {
            display: true,
            text: "Time t"
          }
        },
        y: {
          title: {
            display: true,
            text: "S(t)"
          }
        }
      }
    }
  });
}

function generaSimulazione() {
  const n = parseInt(nSlider.value);
  const T = parseFloat(tSlider.value);
  const mu = parseFloat(muSlider.value);
  const sigma = parseFloat(sigmaSlider.value);
  const s0 = parseFloat(s0Slider.value);
  const x0 = parseFloat(x0Slider.value);

  const abmData = generaABM(T, n, mu, sigma, x0);
  const gbmData = generaGBM(T, n, mu, sigma, s0);

  creaGraficoABM(abmData);
  creaGraficoGBM(gbmData);
}

aggiornaValoriUI();
generaSimulazione();
