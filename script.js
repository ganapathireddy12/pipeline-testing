const clock = document.querySelector("#local-clock");
const dateLabel = document.querySelector("#current-date");
const uptimeLabel = document.querySelector("#uptime");
const startedAt = Date.now();
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateTime() {
  const now = new Date();
  if (clock) {
    clock.textContent = new Intl.DateTimeFormat(undefined, {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(now);
  }
  if (dateLabel) {
    dateLabel.textContent = new Intl.DateTimeFormat(undefined, {
      weekday: "long",
      month: "short",
      day: "2-digit",
      year: "numeric",
    }).format(now).toUpperCase();
  }
  if (uptimeLabel) {
    const elapsed = Math.floor((Date.now() - startedAt) / 1000);
    const hours = String(Math.floor(elapsed / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((elapsed % 3600) / 60)).padStart(2, "0");
    const seconds = String(elapsed % 60).padStart(2, "0");
    uptimeLabel.textContent = `${hours}:${minutes}:${seconds}`;
  }
}

updateTime();
window.setInterval(updateTime, 1000);

const motionToggle = document.querySelector("#motion-toggle");
let motionPaused = prefersReducedMotion.matches;
document.body.classList.toggle("motion-paused", motionPaused);

if (motionToggle) {
  motionToggle.setAttribute("aria-pressed", String(motionPaused));
  motionToggle.setAttribute("aria-label", motionPaused ? "Enable animations" : "Pause animations");
  motionToggle.title = motionPaused ? "Enable animations" : "Pause animations";
  motionToggle.textContent = motionPaused ? "▶" : "Ⅱ";
  motionToggle.addEventListener("click", () => {
    motionPaused = !motionPaused;
    document.body.classList.toggle("motion-paused", motionPaused);
    document.body.classList.toggle(
      "motion-enabled",
      !motionPaused && prefersReducedMotion.matches,
    );
    motionToggle.setAttribute("aria-pressed", String(motionPaused));
    motionToggle.setAttribute("aria-label", motionPaused ? "Enable animations" : "Pause animations");
    motionToggle.title = motionPaused ? "Enable animations" : "Pause animations";
    motionToggle.textContent = motionPaused ? "▶" : "Ⅱ";
  });
}

const logToggle = document.querySelector("#toggle-logs");
const runLog = document.querySelector("#run-log");
if (logToggle && runLog) {
  logToggle.addEventListener("click", () => {
    const expanded = logToggle.getAttribute("aria-expanded") === "true";
    logToggle.setAttribute("aria-expanded", String(!expanded));
    runLog.hidden = expanded;
    logToggle.querySelector("span:first-child").textContent = expanded ? "View run logs" : "Hide run logs";
  });
}

const copyButton = document.querySelector("#copy-ip");
const copyStatus = document.querySelector("#copy-status");
if (copyButton && copyStatus) {
  copyButton.addEventListener("click", async () => {
    const address = document.querySelector(".endpoint-row strong")?.textContent.trim();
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

const runButton = document.querySelector("#run-pipeline");
const runButtonLabel = document.querySelector("#run-button-label");
const pipelineStatus = document.querySelector("#pipeline-status");
const runState = document.querySelector("#run-state");
const runCheck = document.querySelector("#run-check");
const progressFill = document.querySelector("#progress-fill");
const durationLabel = document.querySelector("#run-duration");
const imageTag = document.querySelector("#image-tag");
const lastRun = document.querySelector("#last-run");
const activityRows = document.querySelector("#activity-rows");
const stageNodes = [...document.querySelectorAll(".pipeline-node[data-stage]")];
const progressLabels = [...document.querySelectorAll("[data-progress-stage]")];
const runLogContent = document.querySelector("#run-log");

function pause(milliseconds) {
  return new Promise((resolve) => window.setTimeout(resolve, milliseconds));
}

function addActivityRow(commit, message, duration) {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td><span class="table-status success-status"><i></i>Passed</span></td>
    <td><code></code> <span class="commit-message"></span></td>
    <td><span class="branch-pill">main</span></td>
    <td>Just now</td>
    <td></td>`;
  row.querySelector("code").textContent = commit;
  row.querySelector(".commit-message").textContent = message;
  row.lastElementChild.textContent = duration;
  activityRows?.prepend(row);
  if (activityRows?.children.length > 5) activityRows.lastElementChild.remove();
}

function setRunLog(lines) {
  if (!runLogContent) return;
  runLogContent.replaceChildren();
  for (const [timestamp, message] of lines) {
    const paragraph = document.createElement("p");
    const time = document.createElement("time");
    time.textContent = timestamp;
    paragraph.append(time, document.createTextNode(message));
    runLogContent.append(paragraph);
  }
}

if (runButton && activityRows) {
  runButton.addEventListener("click", async () => {
    if (runButton.disabled) return;

    const started = Date.now();
    const commit = Math.random().toString(16).slice(2, 9);
    const stageNames = ["Source", "Build", "Deploy"];
    const logLines = [];
    runButton.disabled = true;
    runButtonLabel.textContent = "Running pipeline…";
    runState.textContent = "Deployment in progress";
    runCheck.textContent = "↻";
    runCheck.classList.add("is-running");
    progressFill.style.width = "0%";
    progressFill.classList.add("is-running");
    pipelineStatus.textContent = "Deployment in progress";
    document.querySelector(".live-indicator")?.classList.add("is-running");
    stageNodes.forEach((node) => delete node.dataset.state);
    progressLabels.forEach((label) => delete label.dataset.state);

    const row = document.createElement("tr");
    row.innerHTML = `
      <td><span class="table-status running-status"><i></i>Running</span></td>
      <td><code></code> <span class="commit-message">Manual demo run</span></td>
      <td><span class="branch-pill">main</span></td>
      <td>Just now</td><td>—</td>`;
    row.querySelector("code").textContent = commit;
    activityRows.prepend(row);
    lastRun.textContent = "Last run · in progress";

    try {
      for (let index = 0; index < stageNames.length; index += 1) {
        const stage = stageNames[index];
        const node = document.querySelector(`.pipeline-node[data-stage="${["source", "build", "deploy"][index]}"]`);
        node.dataset.state = "running";
        progressLabels[index].dataset.state = "running";
        logLines.push([new Date().toLocaleTimeString(), ` ${stage} started`]);
        setRunLog(logLines);
        await pause(prefersReducedMotion.matches ? 100 : 850);
        node.dataset.state = "complete";
        progressLabels[index].dataset.state = "complete";
        progressFill.style.width = `${Math.round(((index + 1) / stageNames.length) * 100)}%`;
        logLines.push([new Date().toLocaleTimeString(), ` ${stage} completed`]);
        setRunLog(logLines);
      }

      const elapsedSeconds = Math.max(1, Math.round((Date.now() - started) / 1000));
      const duration = `${Math.floor(elapsedSeconds / 60)}m ${String(elapsedSeconds % 60).padStart(2, "0")}s`;
      const currentTag = Number(imageTag.textContent.replace(/\D/g, "")) || 42;
      const nextTag = `v${currentTag + 1}`;
      const completedAt = new Date().toLocaleTimeString();
      row.querySelector(".table-status").className = "table-status success-status";
      row.querySelector(".table-status").lastChild.textContent = "Passed";
      row.lastElementChild.textContent = duration;
      row.querySelector(".commit-message").textContent = "Manual demo deployment";
      runState.textContent = "Build successful";
      runCheck.textContent = "✓";
      runCheck.classList.remove("is-running");
      pipelineStatus.textContent = "All systems operational";
      document.querySelector(".live-indicator")?.classList.remove("is-running");
      durationLabel.textContent = duration;
      imageTag.textContent = nextTag;
      lastRun.textContent = "Last run · just now";
      logLines.push([completedAt, ` Deployment successful · ${nextTag}`]);
      setRunLog(logLines);
    } catch (error) {
      row.querySelector(".table-status").className = "table-status failed-status";
      row.querySelector(".table-status").lastChild.textContent = "Failed";
      row.lastElementChild.textContent = "Failed";
      runState.textContent = "Deployment interrupted";
      runCheck.textContent = "!";
      runCheck.classList.remove("is-running");
      runCheck.style.color = "var(--red)";
      pipelineStatus.textContent = "Demo run interrupted";
      document.querySelector(".live-indicator")?.classList.remove("is-running");
      lastRun.textContent = "Last run · failed";
      console.error("The demo pipeline could not complete:", error);
    } finally {
      progressFill.classList.remove("is-running");
      runButton.disabled = false;
      runButtonLabel.textContent = "Run deployment";
    }
  });
}

const refreshButton = document.querySelector("#refresh-activity");
const refreshStatus = document.querySelector("#activity-refresh-status");
if (refreshButton) {
  refreshButton.addEventListener("click", async () => {
    if (refreshButton.classList.contains("is-refreshing")) return;
    refreshButton.classList.add("is-refreshing");
    refreshButton.disabled = true;
    await pause(prefersReducedMotion.matches ? 50 : 550);
    if (refreshStatus) {
      refreshStatus.textContent = `Demo snapshot refreshed at ${new Date().toLocaleTimeString()}. No live Jenkins connection.`;
    }
    refreshButton.classList.remove("is-refreshing");
    refreshButton.disabled = false;
  });
}
