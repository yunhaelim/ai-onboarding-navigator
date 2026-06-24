const knowledgeBase = {
  vacation: {
    keywords: ["휴가", "연차", "반차", "근태"],
    intent: "휴가/근태",
    owner: "People & Culture Team",
    sla: "당일 승인 가능",
    confidence: 94,
    source: "HR Guide v3.2 · 2026.06 업데이트",
    link: "Notion > HR Guide > 휴가/근태 정책",
    guide: "근태 시스템에서 휴가 유형을 선택하고 팀장 승인 후 확정합니다.",
    policy: "연차는 반차/반반차 단위로 사용할 수 있으며, 긴급 휴가는 사후 승인 가능합니다.",
    actions: [
      "근태 시스템에서 휴가 유형과 날짜를 선택합니다.",
      "업무 인수인계 메모를 팀 채널에 남깁니다.",
      "팀장 승인 후 캘린더에 부재 일정을 등록합니다."
    ],
    queue: "반반차 예시와 승인 예외 케이스를 HR 문서에 추가"
  },
  card: {
    keywords: ["법인카드", "카드", "비용", "정산", "영수증"],
    intent: "비용/정산",
    owner: "Finance Team",
    sla: "1~2영업일",
    confidence: 91,
    source: "Finance Rulebook · 법인카드 신청/정산",
    link: "Notion > Finance > 법인카드 신청",
    guide: "신청 사유, 사용 기간, 예상 금액을 입력한 뒤 재무팀 승인을 요청합니다.",
    policy: "개인성 지출은 제한되며, 영수증은 사용 후 3영업일 내 등록해야 합니다.",
    actions: [
      "비용 사용 목적과 예상 금액을 신청서에 입력합니다.",
      "팀 리드 승인 후 Finance Team 검토를 요청합니다.",
      "사용 후 영수증과 거래 목적을 정산 시스템에 등록합니다."
    ],
    queue: "비용 항목별 승인 기준을 신규 입사자용 체크리스트에 반영"
  },
  project: {
    keywords: ["프로젝트", "투입", "체크리스트", "산출물", "고객사"],
    intent: "프로젝트 투입",
    owner: "PMO / Delivery Office",
    sla: "투입 전 D-2까지",
    confidence: 88,
    source: "Project Playbook · 투입 체크리스트",
    link: "Confluence > Project Playbook > 투입 체크리스트",
    guide: "프로젝트 개요, R&R, 일정, 산출물 템플릿, 커뮤니케이션 채널을 먼저 확인합니다.",
    policy: "투입 전 보안 서약, 계정 권한, 산출물 저장 위치 확인이 필수입니다.",
    actions: [
      "프로젝트 킥오프 문서와 R&R을 확인합니다.",
      "고객사 보안 서약과 접근 권한 요청을 완료합니다.",
      "산출물 템플릿, 회의 채널, 보고 주기를 북마크합니다."
    ],
    queue: "프로젝트 투입 전 필수 권한 목록을 PMO 체크리스트에 통합"
  },
  equipment: {
    keywords: ["노트북", "계정", "권한", "장비", "slack", "gmail", "vpn"],
    intent: "장비/계정",
    owner: "IT Service Desk",
    sla: "입사 당일 오전",
    confidence: 86,
    source: "ITSM · New Joiner Provisioning",
    link: "ITSM > 신규 입사자 장비/계정 프로비저닝",
    guide: "노트북 수령, SSO 계정 활성화, VPN, 협업툴 권한을 ITSM 티켓 기준으로 순차 확인합니다.",
    policy: "보안 교육 완료 전에는 일부 고객사·프로덕션 권한이 제한됩니다.",
    actions: [
      "SSO 초기 비밀번호를 변경하고 MFA를 등록합니다.",
      "노트북 자산번호와 수령 확인을 ITSM에 남깁니다.",
      "VPN, Slack, Google Workspace, GitHub 권한을 체크합니다."
    ],
    queue: "입사 당일 계정 활성화 순서를 한 장짜리 가이드로 정리"
  }
};

const fallbackAnswer = {
  intent: "문서 공백 후보",
  owner: "Onboarding Desk",
  sla: "담당자 확인 필요",
  confidence: 63,
  source: "Company Wiki · 신규 입사자 가이드",
  link: "Notion > Company Wiki > 신규 입사자 가이드",
  guide: "질문 의도를 분류한 뒤 관련 문서, 담당 부서, 기본 절차를 확인해야 합니다.",
  policy: "답변되지 않은 질문은 FAQ 후보로 저장되어 온보딩 지식베이스 개선에 활용됩니다.",
  actions: [
    "질문 내용을 온보딩 데스크 큐에 등록합니다.",
    "가장 가까운 담당 부서를 추정해 확인 요청을 보냅니다.",
    "확정 답변이 나오면 FAQ와 문서 링크를 업데이트합니다."
  ],
  queue: "신규 질문에 대한 공식 답변과 담당 부서 정의 필요",
  isFallback: true
};

let questionCount = 0;
let faqCandidateCount = 0;
let confidenceTotal = 0;
const queueItems = [];

function findAnswer(question) {
  const normalizedQuestion = question.toLowerCase();
  const matchedEntry = Object.values(knowledgeBase).find((entry) =>
    entry.keywords.some((keyword) => normalizedQuestion.includes(keyword))
  );

  return matchedEntry || fallbackAnswer;
}

function appendText(parent, tagName, text, className) {
  const element = document.createElement(tagName);
  element.textContent = text;
  if (className) element.className = className;
  parent.appendChild(element);
  return element;
}

function createAnswerRow(label, value) {
  const row = document.createElement("div");
  row.className = "answer-row";
  appendText(row, "b", label);
  row.append(document.createTextNode(value));
  return row;
}

function createActionList(actions) {
  const list = document.createElement("ol");
  list.className = "action-list";
  actions.forEach((action) => appendText(list, "li", action));
  return list;
}

function createMetaItem(label, value) {
  const item = document.createElement("span");
  item.append(document.createTextNode(label));
  appendText(item, "b", value);
  return item;
}

function createMessage(type, content) {
  const chatLog = document.getElementById("chatLog");
  const message = document.createElement("div");
  message.className = `message ${type}`;

  if (type === "user") {
    appendText(message, "strong", "New Joiner");
    appendText(message, "p", content);
  } else {
    appendText(message, "strong", "AI Navigator");
    appendText(message, "p", "질문을 업무 실행 단위로 정리했습니다.");

    const answerCard = document.createElement("div");
    answerCard.className = "answer-card";

    const meta = document.createElement("div");
    meta.className = "answer-meta";
    meta.append(
      createMetaItem("의도", content.intent),
      createMetaItem("예상 처리", content.sla),
      createMetaItem("신뢰도", `${content.confidence}%`)
    );

    const actionsRow = createAnswerRow("다음 액션", "");
    actionsRow.appendChild(createActionList(content.actions));

    answerCard.append(
      meta,
      createAnswerRow("담당부서", content.owner),
      createAnswerRow("문서 위치", content.link),
      createAnswerRow("실행 가이드", content.guide),
      createAnswerRow("관련 정책", content.policy),
      createAnswerRow("근거 소스", content.source),
      actionsRow
    );
    message.appendChild(answerCard);
  }

  chatLog.appendChild(message);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function renderQueue() {
  const queueList = document.getElementById("queueList");
  queueList.replaceChildren();

  if (queueItems.length === 0) {
    appendText(queueList, "li", "질문을 입력하면 문서 공백 후보가 자동으로 쌓입니다.");
    return;
  }

  queueItems.slice(-4).reverse().forEach((item) => {
    appendText(queueList, "li", item);
  });
}

function updateMetrics(answer) {
  questionCount += 1;
  confidenceTotal += answer.confidence;
  if (answer.isFallback) faqCandidateCount += 1;
  if (!queueItems.includes(answer.queue)) queueItems.push(answer.queue);

  const averageConfidence = Math.round(confidenceTotal / questionCount);
  document.getElementById("questionCount").textContent = String(questionCount);
  document.getElementById("faqCount").textContent = String(faqCandidateCount);
  document.getElementById("confidenceScore").textContent = `${averageConfidence}%`;
  renderQueue();
}

function submitQuestion(question) {
  const trimmedQuestion = question.trim();
  if (!trimmedQuestion) return;

  const answer = findAnswer(trimmedQuestion);
  createMessage("user", trimmedQuestion);
  updateMetrics(answer);
  window.setTimeout(() => createMessage("bot", answer), 260);
}

document.getElementById("questionForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.getElementById("questionInput");
  submitQuestion(input.value);
  input.value = "";
});

document.querySelectorAll("[data-question]").forEach((button) => {
  button.addEventListener("click", () => {
    submitQuestion(button.dataset.question);
  });
});
