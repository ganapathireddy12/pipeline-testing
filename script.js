const runButton = document.querySelector("#run-pipeline");
const motionButton = document.querySelector("#motion-toggle");
const deploymentLog = document.querySelector("#deployment-log");
const copyButton = document.querySelector("#copy-ip");
const copyStatus = document.querySelector("#copy-status");
const clock = document.querySelector("#local-clock");
const deploymentCard = document.querySelector(".deployment-card");
const stageElements = [...document.querySelectorAll(".stage[data-stage]")];
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateClock() {
  if (clock) {
    clock.textContent = new Intl.DateTimeFormat(undefined, {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(new Date());
  }
}

updateClock();
window.setInterval(updateClock, 1000);

let motionPaused = prefersReducedMotion.matches;
document.body.classList.toggle("motion-paused", motionPaused);

if (motionButton) {
  motionButton.textContent = motionPaused ? "Enable 3D motion" : "Pause 3D motion";
  motionButton.setAttribute("aria-pressed", String(motionPaused));
  motionButton.addEventListener("click", () => {
    motionPaused = !motionPaused;
    document.body.classList.toggle("motion-paused", motionPaused);
    motionButton.textContent = motionPaused ? "Enable 3D motion" : "Pause 3D motion";
    motionButton.setAttribute("aria-pressed", String(motionPaused));
  });
}

if (deploymentCard) {
  deploymentCard.addEventListener("pointermove", (event) => {
    if (motionPaused || event.pointerType === "touch") return;

    const bounds = deploymentCard.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
    deploymentCard.style.setProperty("--rotate-y", `${horizontal * 9}deg`);
    deploymentCard.style.setProperty("--rotate-x", `${vertical * -9}deg`);
  });

  deploymentCard.addEventListener("pointerleave", () => {
    deploymentCard.style.removeProperty("--rotate-x");
    deploymentCard.style.removeProperty("--rotate-y");
  });
}

function addLogLine(text, className = "") {
  const line = document.createElement("p");
  line.textContent = text;
  if (className) line.className = className;
  deploymentLog.append(line);
}

function wait(milliseconds) {
  return new Promise((resolve) => window.setTimeout(resolve, milliseconds));
}

if (runButton && deploymentLog) {
  runButton.addEventListener("click", async () => {
    const result = deploymentLog.querySelector(".deploy-result");
    if (!result || runButton.disabled) return;

    const resultText = result.querySelector("strong");
    runButton.disabled = true;
    runButton.textContent = "Running demo…";
    result.classList.add("running");
    resultText.textContent = "IN PROGRESS";
    deploymentLog.replaceChildren();
    addLogLine("$ demo pipeline --simulate");

    try {
      for (const stage of stageElements) {
        const name = stage.querySelector("h3").textContent;
        stage.dataset.state = "running";
        addLogLine(`→ ${name}: running`);
        deploymentLog.append(result);
        await wait(700);
        stage.dataset.state = "complete";
        addLogLine(`✓ ${name}: complete`);
        resultText.textContent = "IN PROGRESS";
        deploymentLog.append(result);
      }

      result.classList.remove("running");
      result.querySelector("span").textContent = "DEMO PIPELINE";
      resultText.textContent = "SUCCESSFUL";
      deploymentLog.append(result);
      addLogLine("Demo finished. No cloud resources were changed.", "muted");
    } finally {
      runButton.disabled = false;
      runButton.innerHTML = 'Run demo deployment <span>↗</span>';
    }
  });
}

if (copyButton && copyStatus) {
  copyButton.addEventListener("click", async () => {
    const address = document.querySelector(".ip-value strong")?.textContent.trim();
    if (!address) {
      copyStatus.textContent = "Address unavailable";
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
      copyStatus.textContent = "Copied to clipboard";
    } catch (error) {
      copyStatus.textContent = "Copy failed — select the address manually";
      console.error("Could not copy the IP address:", error);
    }
  });
}
