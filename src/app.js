const form = document.querySelector("#analyzeForm");
const messageInput = document.querySelector("#messageInput");
const charCount = document.querySelector("#charCount");
const resultStage = document.querySelector("#resultStage");
const resetButton = document.querySelector("#resetButton");
const saveButton = document.querySelector("#saveButton");
const copyButton = document.querySelector("#copyButton");
const captionButton = document.querySelector("#captionButton");
const scriptButton = document.querySelector("#scriptButton");
const randomButton = document.querySelector("#randomButton");
const exportCanvas = document.querySelector("#exportCanvas");

let currentResult = null;

const VIRAL_PRESETS = [
  { message: "아 그래?", relationship: "crush" },
  { message: "ㅇㅇ", relationship: "ex" },
  { message: "ㅋㅋ", relationship: "crush" },
  { message: "뭐해", relationship: "crush" },
  { message: "잘자", relationship: "ex" },
  { message: "나중에", relationship: "friend" },
  { message: "생각해볼게", relationship: "work" },
  { message: "괜찮아", relationship: "crush" },
  { message: "편한대로 해", relationship: "work" },
  { message: "뭐 필요해?", relationship: "family" },
];

function normalizeText(value) {
  return value
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[!?？！~….,。]/g, "")
    .toLowerCase();
}

function findRule(message, relationship) {
  const normalized = normalizeText(message);
  return ANALYSIS_RULES.find((rule) => {
    const relationMatches =
      rule.relationships === "all" || rule.relationships.includes(relationship);
    const patternMatches = rule.patterns.some((pattern) =>
      normalized.includes(normalizeText(pattern))
    );
    return relationMatches && patternMatches;
  });
}

function analyze(message, relationship) {
  const rule = findRule(message, relationship);
  const base = rule || FALLBACKS[relationship];

  return {
    message: message.trim(),
    relationship,
    relationshipLabel: RELATIONSHIPS[relationship],
    hiddenMeaning: base.hiddenMeaning,
    temperature: base.temperature,
    risk: base.risk,
    reply: base.reply,
    verdict: base.verdict,
  };
}

function quote(value) {
  return `“${value}”`;
}

function signedTemperature(value) {
  return `${value > 0 ? "+" : ""}${value}℃`;
}

function updateResult(result, shouldScroll = true) {
  currentResult = result;

  document.querySelector("#cardRelation").textContent = result.relationshipLabel;
  document.querySelector("#cardMessage").textContent = quote(result.message);
  document.querySelector("#cardTemp").textContent = signedTemperature(result.temperature);
  document.querySelector("#cardRisk").textContent = `${result.risk}%`;
  document.querySelector("#cardHidden").textContent = result.hiddenMeaning;
  document.querySelector("#cardVerdict").textContent = result.verdict;
  document.querySelector("#detailMessage").textContent = quote(result.message);
  document.querySelector("#detailRelation").textContent = result.relationshipLabel;
  document.querySelector("#detailReply").textContent = quote(result.reply);
  document.querySelector("#riskMeterFill").style.width = `${result.risk}%`;
  document.querySelector("#commentBait").textContent =
    `다음엔 ${quote(nextSuggestion(result.message))} 넣어봄. 댓글로 문장 추천해줘.`;

  resultStage.classList.add("is-visible");
  if (shouldScroll) {
    resultStage.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function updateCharCount() {
  charCount.textContent = `${messageInput.value.length}/80`;
}

function setRelationship(value) {
  const input = document.querySelector(`input[name="relationship"][value="${value}"]`);
  if (input) input.checked = true;
}

function applyPreset(message, relationship) {
  messageInput.value = message;
  setRelationship(relationship);
  updateCharCount();
  updateResult(analyze(message, relationship));
}

function nextSuggestion(message) {
  const pool = ["ㅇㅇ", "ㅋㅋ", "나중에", "괜찮아", "잘자", "뭐해"];
  return pool.find((item) => item !== message.trim()) || "ㅇㅇ";
}

function getCaption(result) {
  return [
    "상대방 카톡 말투 분석해주는 쓸데없는 앱 만들어봄.",
    "",
    `첫 실험: ${quote(result.message)}`,
    `관계: ${result.relationshipLabel}`,
    "",
    `최종 판정: ${result.verdict}`,
    "",
    "다음에 넣어볼 문장 댓글로 추천해줘.",
    "",
    "#말투탐정 #쓸데없는앱 #카톡말투 #릴스 #틱톡 #개발자 #웹앱",
  ].join("\n");
}

function getScript(result) {
  return [
    `상대가 ${quote(result.message)}라고 보냈을 때`,
    "진짜 뜻이 뭔지 알려주는 앱을 만들어봤습니다.",
    "",
    `문장을 넣고 관계는 ${quote(result.relationshipLabel)}으로 선택해봄.`,
    "",
    "결과는...",
    `숨은 뜻: ${result.hiddenMeaning}`,
    `대화 온도: ${signedTemperature(result.temperature)}`,
    `위험도: ${result.risk}%`,
    `답장 추천: ${quote(result.reply)}`,
    "",
    `최종 판정: ${result.verdict}`,
    "",
    `다음엔 ${quote(nextSuggestion(result.message))} 넣어보겠습니다.`,
  ].join("\n");
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 10) {
  const chars = Array.from(text);
  const lines = [];
  let line = "";

  chars.forEach((char) => {
    const testLine = line + char;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lines.push(line);
      line = char;
    } else {
      line = testLine;
    }
  });

  if (line) lines.push(line);

  lines.slice(0, maxLines).forEach((lineText, index) => {
    const visibleLine =
      index === maxLines - 1 && lines.length > maxLines
        ? `${lineText.slice(0, Math.max(0, lineText.length - 1))}…`
        : lineText;
    ctx.fillText(visibleLine, x, y + index * lineHeight);
  });

  return Math.min(lines.length, maxLines) * lineHeight;
}

function roundRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function drawExportCard(result) {
  const ctx = exportCanvas.getContext("2d");
  const width = exportCanvas.width;
  const height = exportCanvas.height;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#f6f1ee";
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(22,19,15,0.13)";
  ctx.lineWidth = 3;
  for (let x = 0; x < width; x += 58) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += 58) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  ctx.fillStyle = "#18172f";
  roundRect(ctx, 86, 86, 908, 1748, 0);
  ctx.fill();
  ctx.strokeStyle = "#18172f";
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.fillStyle = "#ffe66d";
  roundRect(ctx, 132, 132, 500, 72, 0);
  ctx.fill();

  ctx.fillStyle = "#18172f";
  ctx.font = "900 28px Arial, sans-serif";
  ctx.fillText("말투 현장 감식 결과", 162, 180);

  ctx.fillStyle = "#ffe66d";
  ctx.font = "900 68px Arial, sans-serif";
  ctx.fillText("말투탐정", 132, 310);

  ctx.fillStyle = "#f6f1ee";
  ctx.font = "800 34px Arial, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText(result.relationshipLabel, 948, 306);
  ctx.textAlign = "left";

  ctx.fillStyle = "#ffffff";
  ctx.font = "900 110px Arial, sans-serif";
  const quoteHeight = wrapText(ctx, quote(result.message), 132, 520, 816, 126, 4);

  const metricY = 690 + quoteHeight;
  ctx.fillStyle = "#ffffff";
  roundRect(ctx, 132, metricY, 380, 196, 0);
  ctx.fill();
  ctx.fillStyle = "#ff6b6b";
  roundRect(ctx, 548, metricY, 400, 196, 0);
  ctx.fill();

  ctx.fillStyle = "#18172f";
  ctx.font = "900 34px Arial, sans-serif";
  ctx.fillText("대화 온도", 172, metricY + 64);
  ctx.fillStyle = "#ffffff";
  ctx.fillText("위험도", 588, metricY + 64);

  ctx.font = "900 78px Arial, sans-serif";
  ctx.fillStyle = "#18172f";
  ctx.fillText(signedTemperature(result.temperature), 172, metricY + 148);
  ctx.fillStyle = "#ffffff";
  ctx.fillText(`${result.risk}%`, 588, metricY + 148);

  ctx.fillStyle = "rgba(255,255,255,0.22)";
  roundRect(ctx, 132, metricY + 236, 816, 34, 0);
  ctx.fill();
  ctx.fillStyle = result.risk >= 70 ? "#ff6b6b" : "#72e8c1";
  roundRect(ctx, 132, metricY + 236, Math.max(48, 816 * (result.risk / 100)), 34, 0);
  ctx.fill();

  const hiddenY = metricY + 368;
  ctx.fillStyle = "#72e8c1";
  ctx.font = "900 36px Arial, sans-serif";
  ctx.fillText("숨은 뜻", 132, hiddenY);

  ctx.fillStyle = "#ffffff";
  ctx.font = "900 54px Arial, sans-serif";
  wrapText(ctx, result.hiddenMeaning, 132, hiddenY + 76, 816, 72, 4);

  ctx.fillStyle = "#ffe66d";
  roundRect(ctx, 132, 1418, 816, 276, 0);
  ctx.fill();

  ctx.fillStyle = "#18172f";
  ctx.font = "900 36px Arial, sans-serif";
  ctx.fillText("최종 판정", 176, 1502);
  ctx.font = "900 60px Arial, sans-serif";
  wrapText(ctx, result.verdict, 176, 1590, 724, 72, 3);

  ctx.fillStyle = "rgba(255,255,255,0.76)";
  ctx.font = "800 28px Arial, sans-serif";
  ctx.fillText("다음에 넣어볼 문장 댓글로 추천해줘.", 132, 1770);
}

function saveImage() {
  if (!currentResult) return;
  drawExportCard(currentResult);
  const link = document.createElement("a");
  const safeName = currentResult.message.replace(/[\\/:*?"<>|]/g, "").slice(0, 16) || "result";
  link.download = `말투탐정-${safeName}.png`;
  link.href = exportCanvas.toDataURL("image/png");
  link.click();
}

async function copyReply() {
  if (!currentResult) return;
  await copyText(currentResult.reply, copyButton, "답장 복사");
}

async function copyText(text, button, label) {
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = "복사 완료";
    window.setTimeout(() => {
      button.textContent = label;
    }, 1200);
  } catch {
    button.textContent = "복사 실패";
    window.setTimeout(() => {
      button.textContent = label;
    }, 1200);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const message = String(formData.get("message") || "").trim();
  const relationship = String(formData.get("relationship") || "crush");

  if (!message) {
    messageInput.focus();
    return;
  }

  updateResult(analyze(message, relationship));
});

messageInput.addEventListener("input", updateCharCount);

document.querySelectorAll("[data-example]").forEach((button) => {
  button.addEventListener("click", () => {
    applyPreset(button.dataset.example, button.dataset.relation || "crush");
  });
});

randomButton.addEventListener("click", () => {
  const preset = VIRAL_PRESETS[Math.floor(Math.random() * VIRAL_PRESETS.length)];
  applyPreset(preset.message, preset.relationship);
});

resetButton.addEventListener("click", () => {
  messageInput.focus();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

saveButton.addEventListener("click", saveImage);
copyButton.addEventListener("click", copyReply);
captionButton.addEventListener("click", () => {
  if (currentResult) copyText(getCaption(currentResult), captionButton, "첫 게시글 캡션 복사");
});
scriptButton.addEventListener("click", () => {
  if (currentResult) copyText(getScript(currentResult), scriptButton, "15초 대본 복사");
});

updateCharCount();
updateResult(analyze("아 그래?", "crush"), false);
