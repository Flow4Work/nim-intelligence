export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Discovery & quick wins",
    "발견과 빠른 개선"
  ],
  [
    "Ship & measure",
    "출시와 측정"
  ],
  [
    "Scale the loop",
    "고도화"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Preview the whole Nim product",
    "ko": "Nim 제품 전체 미리보기",
    "channels": [
      "product",
      "claude"
    ],
    "steps": [
      "Create one video in Create, Templates, Chat and MCP.",
      "Note where the flow breaks and which models cost the most credits."
    ],
    "stepsKo": [
      "크리에이트·템플릿·챗·MCP에서 영상 하나씩 만들기",
      "흐름이 끊기는 곳과 크레딧을 많이 쓰는 모델 기록"
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "template-audit",
    "phase": 0,
    "start": 3,
    "end": 14,
    "kind": "research",
    "en": "Audit the template library",
    "ko": "템플릿 라이브러리 점검",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Sort the 500+ templates by usage, category and conversion.",
      "List the templates that start most first videos and those nobody opens."
    ],
    "stepsKo": [
      "템플릿 500개를 사용량·카테고리·전환 기준으로 분류",
      "첫 영상을 많이 만드는 템플릿과 아무도 안 여는 템플릿 정리"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "funnel-baseline",
    "phase": 0,
    "start": 3,
    "end": 10,
    "kind": "analytics",
    "en": "Map the signup and activation funnel",
    "ko": "가입과 활성화 퍼널 정리",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Trace landing, signup, first template and first paid run.",
      "Pull Mixpanel and GA4 numbers into one baseline sheet."
    ],
    "stepsKo": [
      "랜딩·가입·첫 템플릿·첫 유료 생성까지 단계별로 추적",
      "Mixpanel과 GA4 수치를 한 장 기준표로 정리"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "mcp-tool-test",
    "phase": 0,
    "start": 7,
    "end": 20,
    "kind": "testing",
    "en": "Test MCP tools end to end",
    "ko": "MCP 도구 전 구간 테스트",
    "channels": [
      "claude",
      "chatgpt"
    ],
    "steps": [
      "Run the listed MCP tools in Claude and ChatGPT.",
      "Check sign-in, errors, credits and how long each tool takes."
    ],
    "stepsKo": [
      "클로드와 챗GPT에서 MCP 도구를 직접 실행",
      "로그인·오류·크레딧·도구 응답 시간 확인"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "credit-cost-review",
    "phase": 0,
    "start": 10,
    "end": 24,
    "kind": "research",
    "en": "Review credits and plan pricing",
    "ko": "크레딧과 요금제 점검",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Compare plan prices with each model's credit cost.",
      "Find where a first paid video feels too expensive or confusing."
    ],
    "stepsKo": [
      "요금제 가격과 모델별 크레딧 소모 비교",
      "첫 유료 영상이 비싸거나 헷갈리는 지점 찾기"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "success-monitoring",
    "phase": 1,
    "start": 12,
    "end": 84,
    "kind": "monitoring",
    "en": "Track weekly generation failures",
    "ko": "주간 생성 실패 추적",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Log failed renders by model, credit cost and wait time.",
      "Review the log every Monday with support and engineering."
    ],
    "stepsKo": [
      "모델·크레딧·대기 시간별 실패 렌더 기록",
      "매주 월요일 지원팀·개발팀과 로그 확인"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline"
    ],
    "repeatEvery": 7
  },
  {
    "id": "user-interviews",
    "phase": 1,
    "start": 10,
    "end": 30,
    "kind": "research",
    "en": "Interview ten active creators",
    "ko": "활성 크리에이터 10명 인터뷰",
    "channels": [
      "product",
      "gmail"
    ],
    "steps": [
      "Ask what they tried, where they stopped and why.",
      "Recruit from Explore and template users, offer credits in return."
    ],
    "stepsKo": [
      "무엇을 해봤고 어디서 멈췄는지 묻기",
      "익스플로어와 템플릿 사용자 중 섭외해 크레딧 제공"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline"
    ]
  },
  {
    "id": "mcp-quickstart",
    "phase": 1,
    "start": 14,
    "end": 32,
    "kind": "documentation",
    "en": "Rewrite the MCP quickstart guide",
    "ko": "MCP 시작 가이드 다시 쓰기",
    "channels": [
      "docs",
      "claude"
    ],
    "steps": [
      "Cut connector setup to three steps per client.",
      "Add the errors new users actually hit during the tool test."
    ],
    "stepsKo": [
      "클라이언트별 연결을 세 단계로 줄이기",
      "도구 테스트에서 실제로 나온 오류 해결법 추가"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "mcp-tool-test"
    ]
  },
  {
    "id": "onboarding-checklist",
    "phase": 1,
    "start": 14,
    "end": 38,
    "kind": "building",
    "en": "Ship a guided first-video flow",
    "ko": "첫 영상 가이드 흐름 출시",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Lead new users from one template to a first render.",
      "Show credit cost before generate and mark the first result."
    ],
    "stepsKo": [
      "새 사용자를 템플릿 하나에서 첫 렌더까지 안내",
      "생성 전 크레딧 비용을 보여주고 첫 결과를 표시"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline",
      "template-audit"
    ]
  },
  {
    "id": "creator-story-video",
    "phase": 1,
    "start": 24,
    "end": 40,
    "kind": "video",
    "en": "Film a creator success story",
    "ko": "크리에이터 성공 사례 영상",
    "channels": [
      "youtube"
    ],
    "steps": [
      "Record a top template creator explaining their workflow.",
      "Publish the clip with a link back to that template."
    ],
    "stepsKo": [
      "상위 템플릿 제작자의 작업 과정 인터뷰 촬영",
      "템플릿 페이지로 연결되는 링크와 함께 영상 게시"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "template-audit",
      "user-interviews"
    ]
  },
  {
    "id": "template-ranking-test",
    "phase": 1,
    "start": 20,
    "end": 42,
    "kind": "experiment",
    "en": "Test a ranked template shelf",
    "ko": "템플릿 추천 진열 실험",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Show top converting templates first to half of new users.",
      "Compare first-video completion against the default order."
    ],
    "stepsKo": [
      "신규 사용자 절반에게 전환 높은 템플릿 먼저 노출",
      "기본 순서 대비 첫 영상 완성률 비교"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "template-audit"
    ]
  },
  {
    "id": "credits-ux",
    "phase": 2,
    "start": 34,
    "end": 56,
    "kind": "building",
    "en": "Clarify credit costs before generate",
    "ko": "생성 전 크레딧 비용 표시 개선",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Show each model's credit cost and remaining balance.",
      "Add a plain explanation for the priciest video models."
    ],
    "stepsKo": [
      "모든 도구에 모델별 크레딧 비용과 잔액 표시",
      "비싼 영상 모델은 쉬운 말로 설명 추가"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "credit-cost-review"
    ]
  },
  {
    "id": "pricing-test",
    "phase": 2,
    "start": 30,
    "end": 60,
    "kind": "conversion",
    "en": "Test a bigger Starter credit pack",
    "ko": "스타터 크레딧 증량 실험",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Offer half of new signups double Starter credits.",
      "Measure upgrade rate and credit burn after two weeks."
    ],
    "stepsKo": [
      "신규 가입자 절반에게 스타터 크레딧 두 배 제공",
      "2주 뒤 업그레이드율과 크레딧 소진율 측정"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "credit-cost-review",
      "funnel-baseline"
    ]
  },
  {
    "id": "monthly-review",
    "phase": 2,
    "start": 30,
    "end": 88,
    "kind": "planning",
    "en": "Run the monthly product review",
    "ko": "월간 프로덕트 리뷰 운영",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Review funnel, experiments and roadmap bets every month.",
      "Write one page of decisions and share it with the team."
    ],
    "stepsKo": [
      "매달 퍼널·실험·로드맵 가설 함께 점검",
      "결정 사항을 한 장으로 정리해 팀과 공유"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline",
      "success-monitoring"
    ],
    "repeatEvery": 30
  },
  {
    "id": "ad-factory-feedback",
    "phase": 2,
    "start": 38,
    "end": 64,
    "kind": "partner",
    "en": "Turn ad service learnings into product",
    "ko": "광고 서비스 노하우 제품화",
    "channels": [
      "slack",
      "docs"
    ],
    "steps": [
      "Interview the ads team and pick three repeatable workflows.",
      "Check which of them can become templates or agent skills."
    ],
    "stepsKo": [
      "광고팀을 인터뷰해 반복 워크플로 세 개 고르기",
      "그중 템플릿이나 에이전트 스킬로 만들 수 있는 것 확인"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "user-interviews"
    ]
  },
  {
    "id": "activation-experiment",
    "phase": 2,
    "start": 46,
    "end": 70,
    "kind": "experiment",
    "en": "Test a template-first signup flow",
    "ko": "템플릿 우선 가입 흐름 실험",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Send new users to one template, then ask them to sign up.",
      "Compare with the current landing-first signup path."
    ],
    "stepsKo": [
      "새 사용자를 템플릿으로 먼저 보내고 가입 요청",
      "현재 랜딩 우선 가입 경로와 비교"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "onboarding-checklist",
      "template-ranking-test"
    ]
  },
  {
    "id": "mcp-activation",
    "phase": 2,
    "start": 50,
    "end": 72,
    "kind": "growth",
    "en": "Lift activation after MCP installs",
    "ko": "MCP 설치 후 활성화 높이기",
    "channels": [
      "analytics",
      "claude",
      "gmail"
    ],
    "steps": [
      "Track the first tool call and the first rendered video.",
      "Email new connectors a short prompt that fits their client."
    ],
    "stepsKo": [
      "첫 도구 호출과 첫 영상 렌더까지 측정",
      "새 연결 사용자에게 클라이언트에 맞는 짧은 프롬프트 메일"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "mcp-quickstart",
      "mcp-tool-test"
    ]
  },
  {
    "id": "template-pipeline",
    "phase": 3,
    "start": 64,
    "end": 88,
    "kind": "building",
    "en": "Open a template request pipeline",
    "ko": "템플릿 요청 창구 만들기",
    "channels": [
      "product",
      "discord"
    ],
    "steps": [
      "Let creators request and vote on new templates in app.",
      "Rank requests monthly and hand the top ones to the team."
    ],
    "stepsKo": [
      "사용자가 새 템플릿을 요청하고 투표하게 만들기",
      "매달 요청을 정리해 상위 항목을 팀에 전달"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "template-audit",
      "user-interviews"
    ],
    "repeatEvery": 30
  },
  {
    "id": "retention-loop",
    "phase": 3,
    "start": 60,
    "end": 86,
    "kind": "campaign",
    "en": "Build a weekly returning-creator loop",
    "ko": "주간 재방문 루프 만들기",
    "channels": [
      "gmail",
      "analytics"
    ],
    "steps": [
      "Email users a new template matched to their last render.",
      "Measure how many come back and render again in seven days."
    ],
    "stepsKo": [
      "마지막 결과물과 맞는 새 템플릿을 메일로 추천",
      "7일 안에 돌아와 다시 렌더하는 사용자 수 측정"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "activation-experiment",
      "pricing-test"
    ],
    "repeatEvery": 7
  },
  {
    "id": "experiment-backlog",
    "phase": 3,
    "start": 76,
    "end": 90,
    "kind": "planning",
    "en": "Prioritise next quarter's experiments",
    "ko": "다음 분기 실험 우선순위 정리",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Rank ten test ideas by impact, cost and evidence.",
      "Agree a shortlist with design, engineering and the founder."
    ],
    "stepsKo": [
      "실험 아이디어 10개를 효과·비용·근거로 정렬",
      "디자인·개발·창립자와 함께 실행할 짧은 목록 확정"
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "pricing-test",
      "activation-experiment"
    ]
  }
];

const roadmapVersion = "20261229-nim-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'nim-growth-strategy-v1';
    const revisionKey = 'nim-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Use Nim as a new user across the self-service web app, the template library, Chat, and the MCP plugin, and note friction, cost and time to a first result. This is the orientation the posting's email-only application implies you do before anything else.",
    "briefKo": "셀프서비스 웹앱, 템플릿 라이브러리, 챗, MCP 플러그인을 신규 사용자처럼 직접 써보고 마찰·비용·첫 결과까지 걸린 시간을 기록한다.",
    "kpi": "One finished video per surface; a written list of the top 5 friction points.",
    "kpiKo": "표면별 완성 영상 1개씩, 마찰 지점 상위 5개 문서화",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "template-audit": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Nim advertises 500+ templates across dozens of categories such as UGC ads, product and brands, architecture and real estate. Rank them by how often they start a first video and by conversion, then mark dead weight and missing formats.",
    "briefKo": "Nim은 UGC 광고, 제품, 건축, 부동산 등 수십 개 카테고리에 500개 이상 템플릿을 제공한다. 첫 영상 시작 빈도와 전환 기준으로 순위를 매기고, 안 쓰는 템플릿과 빈 포맷을 표시한다.",
    "kpi": "Top 20 templates by first-video starts; bottom 50 unopened templates listed with a keep, merge or cut call.",
    "kpiKo": "첫 영상 시작 상위 20개 템플릿, 미오픈 하위 50개에 유지·통합·삭제 판단",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "funnel-baseline": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Define the activation path from landing to signup to first template to first paid generation, and pull the numbers from the site's Mixpanel and GA4 setup into one sheet. Every later experiment reads from this baseline.",
    "briefKo": "랜딩에서 가입, 첫 템플릿, 첫 유료 생성까지 활성화 경로를 정의하고 사이트에 설치된 Mixpanel과 GA4 수치를 한 장으로 모은다. 이후 모든 실험이 이 기준표를 참조한다.",
    "kpi": "Baseline conversion at each funnel step for the last 4 weeks.",
    "kpiKo": "최근 4주 각 퍼널 단계별 기준 전환율",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "mcp-tool-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Nim lists 16 MCP tools such as generate_image, generate_video, run_template, explore_templates and get_credit_balance, with OAuth 2.1 sign-in. Test them in Claude and ChatGPT, record errors, credit behaviour and latency, and file the worst issues.",
    "briefKo": "Nim은 generate_image, generate_video, run_template 등 16개 MCP 도구를 OAuth 2.1 로그인과 함께 제공한다. 클로드와 챗GPT에서 직접 실행하며 오류, 크레딧 처리, 응답 속도를 기록하고 심각한 문제를 등록한다.",
    "kpi": "All 16 tools tried in both clients; issue list with severity and repro steps.",
    "kpiKo": "두 클라이언트에서 16개 도구 전부 확인, 심각도와 재현 절차가 있는 이슈 목록",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "credit-cost-review": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Plans run from Starter at $17/mo (1,700 credits) to Team at $200/mo (30,000 shared credits), while video models cost between 20 credits (Grok Imagine 1.5 Lite) and 325 credits (Wan 3.0 Prime) per generation. Check whether plan copy and credit costs tell one coherent story.",
    "briefKo": "요금제는 스타터 월 $17(1,700크레딧)부터 팀 $200(공유 30,000크레딧)까지이고, 영상 모델은 생성당 20크레딧(Grok Imagine 1.5 Lite)에서 325크레딧(Wan 3.0 Prime)까지 쓴다. 요금제 문구와 크레딧 소모가 같은 이야기를 하는지 점검한다.",
    "kpi": "A cost map of credits per finished video by plan and model, with the top 3 pricing tensions.",
    "kpiKo": "요금제·모델별 완성 영상 1개당 크레딧 지도와 가격 마찰 상위 3개",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "success-monitoring": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Set a weekly standing report on failed or timed-out renders by model, credit cost and wait time, and review it with support and engineering. Nim's FAQ says credits are refunded when a generation fails, so failure rate is also a credit liability.",
    "briefKo": "실패하거나 시간 초과된 렌더를 모델·크레딧·대기 시간별로 매주 정리하고 지원팀·개발팀과 검토한다. 실패 시 크레딧을 환불한다는 안내가 있으므로 실패율은 곧 크레딧 비용이다.",
    "kpi": "Weekly failure rate by top 5 models; median time to first render.",
    "kpiKo": "상위 5개 모델 주간 실패율, 첫 렌더까지 중간 시간",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "user-interviews": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Talk to ten creators who have generated in the last 30 days, recruited from Explore and template users, and ask where they started, what they abandoned and what they paid for. Feed quotes into the template, onboarding and pricing work.",
    "briefKo": "최근 30일 안에 생성을 한 크리에이터 10명을 익스플로어와 템플릿 사용자에서 섭외해 어디서 시작했고 무엇을 포기했고 무엇에 돈을 냈는지 묻는다. 인용문은 템플릿·온보딩·가격 작업에 반영한다.",
    "kpi": "10 interviews done; top 5 recurring jobs and blockers tagged.",
    "kpiKo": "인터뷰 10건 완료, 반복되는 목적과 장벽 상위 5개 태그",
    "gate": "",
    "gateKo": "",
    "url": "/creator-scout"
  },
  "mcp-quickstart": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The MCP page offers Connect in ChatGPT and Connect in Claude but setup detail is thin. Rewrite the guide to three steps per client and add the real errors found in the tool test.",
    "briefKo": "MCP 페이지는 챗GPT 연결과 클로드 연결을 제공하지만 설정 안내가 얇다. 클라이언트별 세 단계로 다시 쓰고 도구 테스트에서 나온 실제 오류를 해결법과 함께 넣는다.",
    "kpi": "Setup completion rate for new MCP connectors; guide page views.",
    "kpiKo": "신규 MCP 연결의 설정 완료율, 가이드 페이지 조회수",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "onboarding-checklist": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Ship a guided path that takes a new user from one template to a finished first render, showing credit cost before generate so nobody is surprised. Target the drop between signup and first paid generation found in the baseline.",
    "briefKo": "신규 사용자가 템플릿 하나에서 첫 렌더까지 완주하도록 안내하고, 생성 전 크레딧 비용을 보여줘 놀라지 않게 한다. 기준표에서 발견한 가입과 첫 유료 생성 사이 이탈을 겨냥한다.",
    "kpi": "Signup to first render completion rate; time to first render.",
    "kpiKo": "가입 대비 첫 렌더 완료율, 첫 렌더까지 걸린 시간",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "creator-story-video": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Record one strong creator walking through how they use a top template, and place the clip next to that template. It doubles as a user research artifact and a template page asset.",
    "briefKo": "상위 템플릿을 쓰는 우수 크리에이터 한 명의 작업 과정을 촬영해 해당 템플릿 옆에 배치한다. 사용자 리서치 자료이자 템플릿 페이지 자산으로 쓰인다.",
    "kpi": "One published clip; template page conversion for the featured template.",
    "kpiKo": "영상 1건 게시, 해당 템플릿 페이지 전환율",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "template-ranking-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Half of new users see the template shelf ordered by measured conversion instead of the default order. The library is large enough that ordering alone may move first-video completion.",
    "briefKo": "신규 사용자 절반에게 측정된 전환 순으로 정렬한 템플릿 진열을 보여준다. 라이브러리가 커서 순서만 바꿔도 첫 영상 완성률이 움직일 수 있다.",
    "kpi": "First-video completion rate; template click-through.",
    "kpiKo": "첫 영상 완성률, 템플릿 클릭률",
    "gate": "Run only if the baseline shows a healthy daily signup volume.",
    "gateKo": "기준표에서 일일 가입량이 충분할 때만 실행",
    "url": "/market-research/opportunities"
  },
  "credits-ux": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Show each model's credit cost and the remaining balance on every generate surface, with a plain-language note for premium models. The pricing page publishes per-model credit costs, so the information exists but is not visible at the moment of choice.",
    "briefKo": "모든 생성 화면에 모델별 크레딧 비용과 남은 잔액을 표시하고, 고가 모델에는 쉬운 설명을 붙인다. 가격 페이지에 모델별 크레딧 비용이 공개돼 있지만 선택하는 순간에는 보이지 않는다.",
    "kpi": "Credits per completed video; upgrade rate from Starter to Pro.",
    "kpiKo": "완성 영상 1개당 크레딧, 스타터에서 프로로 업그레이드율",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "pricing-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test whether giving new signups double Starter credits lifts the first paid generation and later upgrades, without raising refunds or failure complaints. Starter at $17/mo includes 1,700 credits, and a single Seedance 2.5 video costs 250 credits.",
    "briefKo": "신규 가입자에게 스타터 크레딧을 두 배로 주면 첫 유료 생성과 이후 업그레이드가 늘어나는지, 환불·실패 불만은 늘지 않는지 시험한다. 스타터는 월 $17에 1,700크레딧이고 Seedance 2.5 영상 한 개는 250크레딧이다.",
    "kpi": "First paid generation rate within 14 days; Starter to Pro upgrade rate.",
    "kpiKo": "14일 내 첫 유료 생성률, 스타터→프로 업그레이드율",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "monthly-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run a monthly review of funnel numbers, live and finished experiments, and roadmap bets, with one page of decisions shared with the team. Keeps experiments from piling up without a call.",
    "briefKo": "퍼널 수치, 진행·완료 실험, 로드맵 가설을 매달 검토하고 결정 사항을 한 장으로 정리해 팀과 공유한다. 실험이 결정 없이 쌓이지 않게 한다.",
    "kpi": "One review held every month; decision page shared within one day.",
    "kpiKo": "매달 리뷰 1회, 결정 문서 하루 안에 공유",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "ad-factory-feedback": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Nim also runs an ad production service where it acts as an agency delivering hundreds of video ads a month for large brands. Interview that team and turn the workflows they repeat by hand into templates, skills or product defaults.",
    "briefKo": "Nim은 대형 브랜드에 매달 수백 개 영상 광고를 전달하는 광고 제작 서비스도 운영한다. 그 팀을 인터뷰해 손으로 반복하는 작업을 템플릿·스킬·제품 기본값으로 바꾼다.",
    "kpi": "Three repeatable ad workflows documented; two accepted for product.",
    "kpiKo": "반복 광고 워크플로 3개 문서화, 2개 제품 반영 승인",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "activation-experiment": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Send new visitors to one relevant template before asking for an account, then compare against the current landing-first signup path. Tests whether showing the output first raises qualified signups.",
    "briefKo": "신규 방문자를 계정 가입보다 먼저 관련 템플릿으로 보내고 현재 랜딩 우선 가입 경로와 비교한다. 결과물을 먼저 보여주는 것이 질 좋은 가입을 늘리는지 시험한다.",
    "kpi": "Qualified signup rate; first render within 24 hours.",
    "kpiKo": "유효 가입률, 24시간 내 첫 렌더 비율",
    "gate": "Depends on onboarding flow shipping first.",
    "gateKo": "온보딩 흐름 출시 후 실행",
    "url": "/market-research/opportunities"
  },
  "mcp-activation": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Measure what happens after a user connects Nim to Claude or ChatGPT: first tool call, first rendered video, return within a week. Then email new connectors one short prompt that fits their client.",
    "briefKo": "사용자가 Nim을 클로드나 챗GPT에 연결한 뒤 첫 도구 호출, 첫 영상 렌더, 일주일 내 재방문까지 측정한다. 그리고 새 연결 사용자에게 클라이언트에 맞는 짧은 프롬프트 하나를 메일로 보낸다.",
    "kpi": "Connected to first render rate; 7-day return rate of connected users.",
    "kpiKo": "연결 대비 첫 렌더 비율, 연결 사용자 7일 재방문율",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "template-pipeline": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Give creators an in-app way to request and vote on new templates, then rank requests monthly and hand the top ones to the team. Feeds the growing library from real demand instead of guesses.",
    "briefKo": "사용자가 앱 안에서 새 템플릿을 요청하고 투표하게 만든 뒤 매달 정리해 상위 항목을 팀에 전달한다. 추측이 아닌 실제 수요로 라이브러리를 키운다.",
    "kpi": "Requests and votes per month; share of shipped templates that came from requests.",
    "kpiKo": "월 요청·투표 수, 출시 템플릿 중 요청 기반 비율",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "retention-loop": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Send returning creators a new template matched to what they last rendered, then measure seven-day return and second renders. Tests whether a light lifecycle loop lifts repeat creation.",
    "briefKo": "돌아온 크리에이터에게 최근 결과물과 맞는 새 템플릿을 보내고 7일 재방문과 두 번째 렌더를 측정한다. 가벼운 리텐션 루프가 반복 생성을 늘리는지 시험한다.",
    "kpi": "7-day return rate; second render rate within 14 days.",
    "kpiKo": "7일 재방문율, 14일 내 두 번째 렌더 비율",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "experiment-backlog": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Close the quarter with a ranked experiment backlog for the next one, judged on impact, cost and evidence from the first 90 days. Agree a shortlist with design, engineering and the founder.",
    "briefKo": "90일간의 근거를 바탕으로 다음 분기 실험 백로그를 효과·비용·근거 순으로 정리한다. 디자인·개발·창립자와 실행할 짧은 목록을 확정한다.",
    "kpi": "Ranked backlog of 10 experiments agreed by design, engineering and founder.",
    "kpiKo": "디자인·개발·창립자가 합의한 실험 10개 우선순위 목록",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  }
};
