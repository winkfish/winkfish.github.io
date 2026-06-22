export type ContactLink = {
  label: string;
  href: string;
  kind: "github" | "email" | "linkedin";
};

export type Project = {
  title: string;
  subtitle: string;
  descriptionKo: string;
  descriptionEn: string;
  tags: string[];
  metrics: string;
  links: {
    label: string;
    href: string;
  }[];
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type Highlight = {
  titleKo: string;
  titleEn: string;
  detailKo: string;
  detailEn: string;
};

export const profile = {
  name: "Sunhee Kim",
  roleKo: "사용자 경험을 코드로 구체화하는 프론트엔드 개발자",
  roleEn: "Frontend developer shaping product ideas into reliable interfaces.",
  location: "Seoul, South Korea",
  summaryKo:
    "문제 정의, 인터랙션 설계, 구현 품질을 함께 다루며 실제 사용자가 반복해서 쓰기 편한 웹 경험을 만듭니다.",
  summaryEn:
    "I connect product intent, interaction details, and engineering quality to build web experiences people can keep using.",
  availability: "Open to frontend and full-stack opportunities",
  contacts: [
    {
      label: "GitHub",
      href: "https://github.com/your-username",
      kind: "github",
    },
    {
      label: "Email",
      href: "mailto:hello@example.com",
      kind: "email",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/your-profile",
      kind: "linkedin",
    },
  ] satisfies ContactLink[],
};

export const projects: Project[] = [
  {
    title: "Insight Board",
    subtitle: "Analytics workspace for product teams",
    descriptionKo:
      "제품 지표를 팀 단위로 추적하고 주요 변화를 빠르게 읽을 수 있는 정적 대시보드 프로토타입입니다.",
    descriptionEn:
      "A static analytics workspace prototype that helps teams scan product metrics and spot meaningful changes quickly.",
    tags: ["React", "TypeScript", "Data Viz", "Design System"],
    metrics: "12 reusable views",
    links: [
      { label: "Case Study", href: "https://example.com/project/insight-board" },
      { label: "Source", href: "https://github.com/your-username/insight-board" },
    ],
  },
  {
    title: "Launch Kit",
    subtitle: "Reusable product landing system",
    descriptionKo:
      "신규 기능 소개 페이지를 빠르게 만들 수 있도록 콘텐츠 블록, 반응형 레이아웃, 접근성 기준을 정리했습니다.",
    descriptionEn:
      "A reusable landing system with content blocks, responsive layout rules, and accessibility-friendly defaults.",
    tags: ["Vite", "React", "CSS", "Accessibility"],
    metrics: "38% faster page setup",
    links: [
      { label: "Demo", href: "https://example.com/project/launch-kit" },
      { label: "Source", href: "https://github.com/your-username/launch-kit" },
    ],
  },
  {
    title: "Flow Notes",
    subtitle: "Local-first notes for engineering work",
    descriptionKo:
      "작업 메모, 결정 기록, 다음 액션을 한 화면에서 관리하는 로컬 우선 생산성 도구입니다.",
    descriptionEn:
      "A local-first productivity tool for engineering notes, decision logs, and next actions in one focused view.",
    tags: ["React", "State Design", "UX Writing", "Testing"],
    metrics: "4 core workflows",
    links: [
      { label: "Case Study", href: "https://example.com/project/flow-notes" },
      { label: "Source", href: "https://github.com/your-username/flow-notes" },
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    items: ["React", "TypeScript", "Vite", "Responsive UI", "Accessibility"],
  },
  {
    title: "Product",
    items: ["UX Systems", "Prototyping", "Data-heavy Interfaces", "User Flows"],
  },
  {
    title: "Engineering",
    items: ["Testing", "GitHub Actions", "Static Deploys", "API Integration"],
  },
];

export const highlights: Highlight[] = [
  {
    titleKo: "복잡한 정보를 읽기 쉬운 화면으로 정리",
    titleEn: "Clarifies complex product information",
    detailKo:
      "대시보드, 관리 도구, 설정 화면처럼 반복 사용되는 UI에서 탐색 비용을 줄이는 구조를 설계합니다.",
    detailEn:
      "Designs structures that reduce scanning and navigation cost in dashboards, admin tools, and settings surfaces.",
  },
  {
    titleKo: "작게 출시하고 빠르게 개선",
    titleEn: "Ships small and improves quickly",
    detailKo:
      "정적 프로토타입부터 프로덕션 컴포넌트까지 단계별로 검증 가능한 구현 범위를 잡습니다.",
    detailEn:
      "Defines implementable steps from static prototypes to production components with clear validation points.",
  },
  {
    titleKo: "배포 가능한 품질 기준 유지",
    titleEn: "Keeps deployable quality standards",
    detailKo:
      "타입 안정성, 반응형 레이아웃, 접근성, 빌드 자동화를 기본 품질 기준으로 다룹니다.",
    detailEn:
      "Treats type safety, responsive layout, accessibility, and automated builds as baseline quality.",
  },
];
