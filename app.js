const DEFAULT_ROSTER = [
  { no: "104", name: "Ahmet Yılmaz" },
  { no: "118", name: "Zeynep Kaya" },
  { no: "125", name: "Mehmet Demir" },
  { no: "132", name: "Elif Şahin" },
  { no: "141", name: "Mustafa Çelik" },
  { no: "149", name: "Ayşe Yıldız" },
  { no: "156", name: "Emre Aydın" },
  { no: "163", name: "Fatma Özdemir" },
  { no: "170", name: "Can Arslan" },
  { no: "178", name: "Ece Doğan" },
  { no: "184", name: "Burak Kılıç" },
  { no: "192", name: "Selin Aslan" },
  { no: "205", name: "Kerem Koç" },
  { no: "214", name: "Melis Kurt" }
];

let roster = JSON.parse(localStorage.getItem("pazarlama_roster_v1")) || [...DEFAULT_ROSTER];
let activeSheetIndex = 0;

const tabsContainer = document.getElementById("sheet-tabs");
const sheetsContainer = document.getElementById("sheets-container");

function renderApp() {
  tabsContainer.innerHTML = "";
  sheetsContainer.innerHTML = "";

  // 14 öğrenciyi 2'şerli 7 çalışma kağıdına böl
  for (let i = 0; i < 7; i++) {
    const s1 = roster[i * 2] || { no: "", name: "" };
    const s2 = roster[i * 2 + 1] || { no: "", name: "" };

    // Üst sekme butonu (Grup 1-7 yerine öğrenci adları ile kolay takip)
    const tabBtn = document.createElement("button");
    tabBtn.className = `tab-btn ${i === activeSheetIndex ? "active" : ""}`;
    tabBtn.textContent = `${s1.name.split(" ")[0] || "Öğrenci"} & ${s2.name.split(" ")[0] || "Öğrenci"}`;
    tabBtn.onclick = () => {
      activeSheetIndex = i;
      document.querySelectorAll(".tab-btn").forEach((b, idx) => b.classList.toggle("active", idx === i));
      document.querySelectorAll(".worksheet").forEach((w, idx) => w.classList.toggle("active", idx === i));
    };
    tabsContainer.appendChild(tabBtn);

    // Yatay A4 Çalışma Formu
    const ws = document.createElement("section");
    ws.className = `worksheet ${i === activeSheetIndex ? "active" : ""}`;
    ws.innerHTML = `
      <div class="ws-header">
        <div class="ws-title">8. SINIF PAZARLAMA VE TANITIM ÇALIŞMA FORMU</div>
        <div class="ws-project-input">
          <label>ÜRÜN / HİZMET:</label>
          <input type="text" placeholder="Örn: Akıllı Güneş Enerjili Okul Çantası" />
        </div>
      </div>

      <div class="ws-main-grid">
        <!-- Sol Kolon: Sınıf No & Adı Soyadı -->
        <aside class="student-panel">
          <div class="panel-banner">ÖĞRENCİ LİSTESİ</div>
          <table class="student-table">
            <thead>
              <tr>
                <th>Sınıf No</th>
                <th>Adı Soyadı</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><input type="text" value="${s1.no}" /></td>
                <td><input type="text" value="${s1.name}" /></td>
              </tr>
              <tr>
                <td><input type="text" value="${s2.no}" /></td>
                <td><input type="text" value="${s2.name}" /></td>
              </tr>
            </tbody>
          </table>

          <div class="teacher-notes">
            <h4>Görev & Takip Notu</h4>
            <div class="note-row">
              <span>Marka / Slogan:</span>
              <input type="text" placeholder="Sorumlu öğrenci" />
            </div>
            <div class="note-row">
              <span>Logo / Senaryo:</span>
              <input type="text" placeholder="Sorumlu öğrenci" />
            </div>
            <div class="note-row">
              <span>Değerlendirme:</span>
              <input type="text" placeholder="____ / 100" />
            </div>
          </div>
        </aside>

        <!-- Sağ Kolon: 4 Neon Bölme Yan Yana -->
        <div class="neon-columns">
          <div class="neon-box box-marka">
            <div class="neon-box-header">MARKA</div>
            <div class="neon-box-hint">Akılda kalıcı, özgün ve ürüne uygun marka adı</div>
            <div class="neon-box-body">
              <textarea placeholder="Marka adını ve neden seçtiğinizi yazınız..."></textarea>
            </div>
          </div>

          <div class="neon-box box-logo">
            <div class="neon-box-header">LOGO</div>
            <div class="neon-box-hint">Markayı temsil eden sembol ve renk çizimi</div>
            <div class="neon-box-body">
              <div class="canvas-wrap">
                <canvas class="logo-canvas" width="240" height="165"></canvas>
                <div class="canvas-tools">
                  <div class="color-dots">
                    <span class="color-dot" data-color="#00e5ff" style="background:#00e5ff"></span>
                    <span class="color-dot" data-color="#ff007f" style="background:#ff007f"></span>
                    <span class="color-dot" data-color="#39ff14" style="background:#39ff14"></span>
                    <span class="color-dot" data-color="#ff6700" style="background:#ff6700"></span>
                    <span class="color-dot" data-color="#0f172a" style="background:#0f172a"></span>
                  </div>
                  <button type="button" class="clear-canvas-btn">Temizle</button>
                </div>
              </div>
            </div>
          </div>

          <div class="neon-box box-slogan">
            <div class="neon-box-header">SLOGAN</div>
            <div class="neon-box-hint">Kısa, etkileyici ve harekete geçirici söz</div>
            <div class="neon-box-body">
              <textarea placeholder="Sloganınızı buraya yazınız..."></textarea>
            </div>
          </div>

          <div class="neon-box box-senaryo">
            <div class="neon-box-header">REKLAM SENARYOSU</div>
            <div class="neon-box-hint">Reklamın konusu, karakterler ve verilen mesaj</div>
            <div class="neon-box-body">
              <textarea placeholder="Reklam filminin/afişinin kurgusunu kısaca anlatınız..."></textarea>
            </div>
          </div>
        </div>
      </div>

      <!-- Alt Bölüm: Kısa Tanıtım -->
      <div class="summary-section">
        <div class="summary-header">MARKA, LOGO, SLOGAN VE REKLAMIN KISA TANITIMI</div>
        <textarea placeholder="Ürününüzü hedef kitleye nasıl tanıtırsınız? Marka, logo, slogan ve reklam senaryonuzu birleştirerek kısaca özetleyiniz..."></textarea>
      </div>
    `;

    sheetsContainer.appendChild(ws);
    setupCanvas(ws);
  }
}

function setupCanvas(ws) {
  const canvas = ws.querySelector(".logo-canvas");
  const ctx = canvas.getContext("2d");
  let drawing = false;
  let strokeColor = "#00e5ff";

  ctx.lineWidth = 3;
  ctx.lineCap = "round";

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * (canvas.width / rect.width),
      y: (clientY - rect.top) * (canvas.height / rect.height)
    };
  };

  const startDraw = (e) => {
    drawing = true;
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  };

  const moveDraw = (e) => {
    if (!drawing) return;
    e.preventDefault();
    const pos = getPos(e);
    ctx.strokeStyle = strokeColor;
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const endDraw = () => {
    drawing = false;
  };

  canvas.addEventListener("mousedown", startDraw);
  canvas.addEventListener("mousemove", moveDraw);
  window.addEventListener("mouseup", endDraw);

  canvas.addEventListener("touchstart", startDraw, { passive: false });
  canvas.addEventListener("touchmove", moveDraw, { passive: false });
  canvas.addEventListener("touchend", endDraw);

  ws.querySelectorAll(".color-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      strokeColor = dot.dataset.color;
    });
  });

  ws.querySelector(".clear-canvas-btn").addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  });
}

// Öğrencileri Rastgele Karıştır
document.getElementById("shuffle-btn").addEventListener("click", () => {
  for (let i = roster.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [roster[i], roster[j]] = [roster[j], roster[i]];
  }
  localStorage.setItem("pazarlama_roster_v1", JSON.stringify(roster));
  renderApp();
});

// Sınıf Listesi Modalı
const modal = document.getElementById("roster-modal");
const rosterInput = document.getElementById("roster-input");

document.getElementById("edit-roster-btn").addEventListener("click", () => {
  rosterInput.value = roster.map((s) => `${s.no} - ${s.name}`).join("\n");
  modal.classList.remove("hidden");
});

document.getElementById("close-modal").addEventListener("click", () => {
  modal.classList.add("hidden");
});

document.getElementById("save-roster").addEventListener("click", () => {
  const lines = rosterInput.value
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  const parsed = lines.slice(0, 14).map((line, idx) => {
    const parts = line.split("-");
    if (parts.length >= 2) {
      return { no: parts[0].trim(), name: parts.slice(1).join("-").trim() };
    }
    return { no: String(101 + idx), name: line };
  });

  while (parsed.length < 14) {
    parsed.push({ no: "", name: "" });
  }

  roster = parsed;
  localStorage.setItem("pazarlama_roster_v1", JSON.stringify(roster));
  modal.classList.add("hidden");
  renderApp();
});

// Yazdırma (7 Yatay A4 Sayfa)
document.getElementById("print-btn").addEventListener("click", () => {
  window.print();
});

// 20 Dakikalık Ders Sayacı
let secondsLeft = 20 * 60;
let timerInterval = null;
const timerDisplay = document.getElementById("timer-display");
const timerToggle = document.getElementById("timer-toggle");

function updateTimerUI() {
  const m = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const s = String(secondsLeft % 60).padStart(2, "0");
  timerDisplay.textContent = `${m}:${s}`;
}

timerToggle.addEventListener("click", () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    timerToggle.textContent = "Başlat";
  } else {
    timerToggle.textContent = "Duraklat";
    timerInterval = setInterval(() => {
      if (secondsLeft > 0) {
        secondsLeft--;
        updateTimerUI();
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
        timerToggle.textContent = "Bitti";
      }
    }, 1000);
  }
});

document.getElementById("timer-reset").addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  secondsLeft = 20 * 60;
  timerToggle.textContent = "Başlat";
  updateTimerUI();
});

renderApp();
