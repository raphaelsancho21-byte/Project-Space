import "./styles.css";
import { GameClock } from "./core/TimeController";
import { formatGameTime } from "./core/format";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("Elemento raiz #app não encontrado.");
}

const clock = new GameClock();
let frame = 0;

app.innerHTML = `
  <main class="shell">
    <header class="topbar">
      <a class="brand" href="#" aria-label="Project Space início">
        <span class="brand-mark">P</span>
        <span>PROJECT <strong>SPACE</strong></span>
      </a>
      <span class="build-label">CAREER BUILD · 0.1.0</span>
    </header>

    <section class="welcome">
      <div class="eyebrow"><span class="status-dot"></span> PROGRAMA ESPACIAL</div>
      <h1>O espaço começa<br /><span>com um projeto.</span></h1>
      <p class="intro">Construa foguetes, domine a órbita e leve sua agência além da Terra.</p>

      <div class="dashboard">
        <article class="panel career-panel">
          <div class="panel-kicker">SUA AGÊNCIA</div>
          <h2>Uma nova jornada</h2>
          <p class="muted">Sua carreira está pronta para começar. Esta fundação já salva o estado local da sessão; criação de carreira e progressão serão implementadas na próxima etapa.</p>
          <button id="new-career" class="primary-button" type="button">INICIAR PROGRAMA <span aria-hidden="true">↗</span></button>
        </article>

        <article class="panel status-panel">
          <div class="panel-kicker">CENTRO DE CONTROLE</div>
          <div class="stat-row"><span>Tempo de simulação</span><strong id="clock-value">T+00:00:00</strong></div>
          <div class="stat-row"><span>Estado</span><strong id="clock-state">PAUSADO</strong></div>
          <div class="stat-row"><span>Velocidade</span><strong id="clock-rate">1×</strong></div>
          <div class="clock-controls">
            <button id="pause-clock" class="secondary-button" type="button">PAUSAR</button>
            <button id="speed-clock" class="secondary-button" type="button">ACELERAR 2×</button>
          </div>
        </article>
      </div>
    </section>

    <footer><span>PROJECT SPACE</span><span>BUILDING THE FUTURE, ONE FLIGHT AT A TIME.</span></footer>
  </main>
`;

const clockValue = document.querySelector<HTMLElement>("#clock-value")!;
const clockState = document.querySelector<HTMLElement>("#clock-state")!;
const clockRate = document.querySelector<HTMLElement>("#clock-rate")!;
const pauseButton = document.querySelector<HTMLButtonElement>("#pause-clock")!;
const speedButton = document.querySelector<HTMLButtonElement>("#speed-clock")!;

function renderClock(): void {
  clockValue.textContent = formatGameTime(clock.elapsedSeconds);
  clockState.textContent = clock.paused ? "PAUSADO" : "EM EXECUÇÃO";
  clockRate.textContent = `${clock.timeScale}×`;
  pauseButton.textContent = clock.paused ? "RETOMAR" : "PAUSAR";
  speedButton.textContent = `VELOCIDADE ${clock.timeScale === 1 ? "2×" : clock.timeScale === 2 ? "5×" : clock.timeScale === 5 ? "10×" : "1×"}`;
}

pauseButton.addEventListener("click", () => {
  clock.paused = !clock.paused;
  renderClock();
});

speedButton.addEventListener("click", () => {
  const rates = [1, 2, 5, 10];
  const current = rates.indexOf(clock.timeScale);
  clock.timeScale = rates[(current + 1) % rates.length]!;
  renderClock();
});

document.querySelector<HTMLButtonElement>("#new-career")?.addEventListener("click", () => {
  const button = document.querySelector<HTMLButtonElement>("#new-career");
  if (button) {
    button.textContent = "FUNDAÇÃO DA AGÊNCIA — PRÓXIMA ETAPA";
    button.disabled = true;
  }
});

let previous = performance.now();
function loop(now: number): void {
  const realDelta = Math.min((now - previous) / 1000, 0.1);
  previous = now;
  clock.advance(realDelta);
  frame = requestAnimationFrame(loop);
}
frame = requestAnimationFrame(loop);

window.addEventListener("beforeunload", () => cancelAnimationFrame(frame));
renderClock();
