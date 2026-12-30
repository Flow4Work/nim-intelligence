type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "funnel",
    "name": [
      "Weekly funnel review",
      "주간 퍼널 점검"
    ],
    "steps": [
      "Pull landing, signup, first template, first render and first paid numbers each week and compare them with the baseline.",
      "주간 단위로 랜딩·가입·첫 템플릿·첫 렌더·첫 결제 수치를 뽑아 기준표와 비교한다."
    ],
    "measurement": [
      "Step conversion at each funnel stage and week-over-week change.",
      "퍼널 단계별 전환율과 전주 대비 변화"
    ],
    "channels": [
      "analytics",
      "slack"
    ]
  },
  {
    "id": "templates",
    "name": [
      "Template library loop",
      "템플릿 라이브러리 루프"
    ],
    "steps": [
      "Rank templates by first-video starts and conversion, collect what creators ask for, and route the best gaps to design and engineering.",
      "첫 영상 시작과 전환 기준으로 템플릿 순위를 매기고 사용자 요청을 모아 가장 큰 빈틈을 디자인·개발에 전달한다."
    ],
    "measurement": [
      "Active templates per category, template click-through and first-video completion.",
      "카테고리별 활성 템플릿 수, 템플릿 클릭률, 첫 영상 완성률"
    ],
    "channels": [
      "product",
      "analytics",
      "discord"
    ]
  },
  {
    "id": "mcp",
    "name": [
      "MCP and agent surface loop",
      "MCP·에이전트 표면 루프"
    ],
    "steps": [
      "Test the MCP tools in Claude and ChatGPT every release, track connect to first render, and fix setup and tool errors.",
      "매 릴리스마다 클로드와 챗GPT에서 MCP 도구를 시험하고 연결에서 첫 렌더까지 추적하며 설정·도구 오류를 고친다."
    ],
    "measurement": [
      "MCP connections, first tool call rate, connected to first render rate.",
      "MCP 연결 수, 첫 도구 호출률, 연결 대비 첫 렌더 비율"
    ],
    "channels": [
      "claude",
      "chatgpt",
      "analytics"
    ]
  },
  {
    "id": "pricing",
    "name": [
      "Credits and pricing loop",
      "크레딧·가격 루프"
    ],
    "steps": [
      "Track credit cost per finished video by model and plan, watch failures and refunds, and test plan or credit changes against upgrade and retention.",
      "모델·요금제별 완성 영상 당 크레딧 비용을 추적하고 실패·환불을 보며 요금제·크레딧 변경을 업그레이드·유지율로 시험한다."
    ],
    "measurement": [
      "Credits per completed video, Starter to Pro upgrade rate, refund rate.",
      "완성 영상 당 크레딧, 스타터→프로 업그레이드율, 환불율"
    ],
    "channels": [
      "analytics",
      "product"
    ]
  },
  {
    "id": "experiments",
    "name": [
      "Experiment review loop",
      "실험 운영 루프"
    ],
    "steps": [
      "Write one hypothesis and one metric per test, run it for a fixed period with a guardrail, then decide ship, stop or iterate in the monthly review.",
      "실험마다 가설과 지표를 하나씩 정하고 보호 지표와 함께 정해진 기간만 운영한 뒤 월간 리뷰에서 출시·중단·반복을 결정한다."
    ],
    "measurement": [
      "Win rate of finished experiments and share of tests with a pre-registered metric.",
      "종료 실험 승률과 사전 지표를 정한 실험 비율"
    ],
    "channels": [
      "analytics",
      "docs"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "product-preview": "funnel",
  "template-audit": "templates",
  "funnel-baseline": "funnel",
  "mcp-tool-test": "mcp",
  "credit-cost-review": "pricing",
  "success-monitoring": "funnel",
  "user-interviews": "funnel",
  "mcp-quickstart": "mcp",
  "onboarding-checklist": "funnel",
  "creator-story-video": "templates",
  "template-ranking-test": "templates",
  "credits-ux": "pricing",
  "pricing-test": "pricing",
  "monthly-review": "experiments",
  "ad-factory-feedback": "templates",
  "activation-experiment": "experiments",
  "mcp-activation": "mcp",
  "template-pipeline": "templates",
  "retention-loop": "funnel",
  "experiment-backlog": "experiments"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
