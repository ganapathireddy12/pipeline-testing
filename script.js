const motionToggle = document.querySelector("#motion-toggle");
const sceneWrap = document.querySelector("#scene-wrap");
const scene = sceneWrap?.querySelector(".scene");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let motionPaused = prefersReducedMotion.matches;
document.body.classList.toggle("motion-paused", motionPaused);

if (motionToggle) {
  motionToggle.textContent = motionPaused ? "▶" : "Ⅱ";
  motionToggle.setAttribute("aria-pressed", String(motionPaused));
  motionToggle.setAttribute("aria-label", motionPaused ? "Enable animations" : "Pause animations");
  motionToggle.addEventListener("click", () => {
    motionPaused = !motionPaused;
    document.body.classList.toggle("motion-paused", motionPaused);
    motionToggle.textContent = motionPaused ? "▶" : "Ⅱ";
    motionToggle.setAttribute("aria-pressed", String(motionPaused));
    motionToggle.setAttribute("aria-label", motionPaused ? "Enable animations" : "Pause animations");
  });
}

if (sceneWrap && scene && !prefersReducedMotion.matches) {
  sceneWrap.addEventListener("pointermove", (event) => {
    if (motionPaused || event.pointerType === "touch") return;
    const bounds = sceneWrap.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    scene.style.setProperty("--tilt-y", `${x * 5}deg`);
    scene.style.setProperty("--tilt-x", `${y * -3}deg`);
  });

  sceneWrap.addEventListener("pointerleave", () => {
    scene.style.setProperty("--tilt-x", "0deg");
    scene.style.setProperty("--tilt-y", "0deg");
  });
}

const clock = document.querySelector("#clock");
const footerClock = document.querySelector("#footer-clock");
const uptimeLabel = document.querySelector("#uptime");
const pageStartedAt = Date.now();

function updateClocks() {
  const now = new Date();
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);
  if (clock) clock.textContent = `${time} UTC`;
  if (footerClock) footerClock.textContent = `${time.slice(0, 5)} UTC`;

  if (uptimeLabel) {
    const minutes = Math.floor((Date.now() - pageStartedAt) / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    uptimeLabel.textContent = `${String(days).padStart(2, "0")}d ${String(hours % 24).padStart(2, "0")}h ${String(minutes % 60).padStart(2, "0")}m`;
  }
}

updateClocks();
window.setInterval(updateClocks, 1000);

const cpuValue = document.querySelector("#cpu-value");
const cpuMeter = document.querySelector("#cpu-meter");
const loadValue = document.querySelector("#load-value");
const memoryValue = document.querySelector("#memory-value");
const memoryMeter = document.querySelector("#memory-meter");
const memoryBlocks = [...document.querySelectorAll(".memory-block")];
const downloadValue = document.querySelector("#download-value");
const uploadValue = document.querySelector("#upload-value");
const requestValue = document.querySelector("#request-value");
const refreshCountdown = document.querySelector("#refresh-count");

function updateTelemetry() {
  const cpu = Math.min(64, Math.max(19, 32 + Math.round((Math.random() - 0.5) * 12)));
  const memory = Math.min(67, Math.max(51, 58 + Math.round((Math.random() - 0.5) * 8)));
  const inbound = (2.1 + Math.random() * 0.9).toFixed(1);
  const outbound = (0.5 + Math.random() * 0.7).toFixed(1);
  const requests = (1190 + Math.floor(Math.random() * 190)).toLocaleString("en-US");

  if (cpuValue) cpuValue.textContent = String(cpu);
  if (cpuMeter) cpuMeter.style.width = `${cpu}%`;
  if (loadValue) loadValue.textContent = (cpu / 76).toFixed(2);
  if (memoryValue) memoryValue.textContent = String(memory);
  if (memoryMeter) memoryMeter.style.width = `${memory}%`;
  if (downloadValue) downloadValue.textContent = inbound;
  if (uploadValue) uploadValue.textContent = outbound;
  if (requestValue) requestValue.textContent = requests;
  memoryBlocks.forEach((block, index) => {
    block.style.opacity = index < Math.round((memory / 100) * memoryBlocks.length) ? "1" : "0.35";
  });
  if (refreshCountdown) refreshCountdown.textContent = "2.0s";
}

window.setInterval(updateTelemetry, 2000);

const copyButton = document.querySelector("#copy-ip");
const copyStatus = document.querySelector("#copy-status");

if (copyButton && copyStatus) {
  copyButton.addEventListener("click", async () => {
    const address = document.querySelector("#endpoint-ip")?.textContent.trim();
    if (!address) {
      copyStatus.textContent = "IP address is unavailable.";
      return;
    }

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(address);
      } else {
        const field = document.createElement("textarea");
        field.value = address;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.append(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        if (!copied) throw new Error("Clipboard copy was rejected");
      }
      copyStatus.textContent = "Copied to clipboard.";
    } catch (error) {
      copyStatus.textContent = "Copy failed. Select the IP address manually.";
      console.error("Could not copy the IP address:", error);
    }
  });
}

const deployButton = document.querySelector("#deploy-button");
const deployLabel = document.querySelector("#deploy-label");
const deployStatus = document.querySelector("#deploy-status");
const logList = document.querySelector("#log-list");
const pipelineUnits = [...document.querySelectorAll(".server-unit")];
let deploymentNumber = 42;

function addLog({ time, message, detail, tag, tone }) {
  if (!logList) return;
  const row = document.createElement("div");
  row.className = "log-row";

  const timestamp = document.createElement("time");
  timestamp.textContent = time ?? new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());

  const dot = document.createElement("span");
  dot.className = `log-dot log-${tone}`;
  const title = document.createElement("strong");
  title.textContent = message;
  const description = document.createElement("span");
  description.className = "log-message";
  description.textContent = detail;
  const category = document.createElement("span");
  category.className = "log-tag";
  category.textContent = tag;

  row.append(timestamp, dot, title, description, category);
  logList.prepend(row);
  while (logList.children.length > 6) logList.lastElementChild.remove();
}

const pause = (duration) => new Promise((resolve) => window.setTimeout(resolve, duration));

if (deployButton && deployLabel && deployStatus) {
  deployButton.addEventListener("click", async () => {
    if (deployButton.disabled) return;

    deployButton.disabled = true;
    deployLabel.textContent = "Deploying…";
    deployStatus.textContent = "In progress";
    deployStatus.classList.remove("metric-green");
    pipelineUnits.forEach((unit) => unit.classList.remove("server-active"));

    const steps = [
      { message: "Source checked out", detail: "GitHub · branch main", tag: "SOURCE", tone: "blue" },
      { message: "Container image built", detail: "nginx:alpine · optimized", tag: "BUILD", tone: "amber" },
      { message: "Image published", detail: "Docker Hub · static-website", tag: "DOCKER", tone: "blue" },
      { message: "Deployment complete", detail: "Demo finished · no AWS changes", tag: "DEMO", tone: "green" },
    ];

    try {
      for (let index = 0; index < steps.length; index += 1) {
        const step = steps[index];
        addLog(step);
        if (pipelineUnits[index]) pipelineUnits[index].classList.add("server-active");
        await pause(prefersReducedMotion.matches ? 80 : 720);
      }
      deploymentNumber += 1;
      addLog({
        message: "System healthy",
        detail: `Preview image v${deploymentNumber} · simulation only`,
        tag: "HEALTH",
        tone: "green",
      });
      deployStatus.textContent = "Demo complete";
      deployStatus.classList.add("metric-green");
      window.setTimeout(() => {
        deployStatus.textContent = "Operational";
      }, 2400);
    } catch (error) {
      deployStatus.textContent = "Demo interrupted";
      console.error("The deployment simulation failed:", error);
    } finally {
      deployButton.disabled = false;
      deployLabel.textContent = "Run deploy demo";
    }
  });
}

const clearLogButton = document.querySelector("#clear-log");
if (clearLogButton && logList) {
  clearLogButton.addEventListener("click", () => {
    logList.replaceChildren();
    const emptyState = document.createElement("div");
    emptyState.className = "log-empty";
    emptyState.textContent = "Activity log cleared. Run the deploy demo to generate new events.";
    logList.append(emptyState);
  });
}
