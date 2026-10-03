// 프로젝트 데이터의 양식을 엄격하게 통일하기 위한 타입 정의
export interface Screenshot {
  src: string;            // 사이트 루트 기준 이미지 경로
  caption: string;        // 이미지 설명 (alt 및 캡션)
}

export interface Project {
  id: string;             // 프로젝트 고유 ID
  slug: string;           // hash 라우팅용 slug
  title: string;          // 프로젝트명
  period: string;         // 진행 기간
  type: string;           // 개인/팀 구분
  role: string;           // 역할
  description: string;    // 한 줄 요약
  techStack: string[];    // 사용 기술 스택
  githubUrl?: string;     // 깃허브 레포지토리 URL (선택)
  demoUrl?: string;       // 배포/데모 URL (선택)
  details: string[];      // 주요 구현 내용 및 성과
  challenge?: string;     // 핵심 도전 과제
  screenshots?: Screenshot[]; // 화면 캡처 (public/screenshots/ 아래 파일)
  featured: boolean;      // 메인 프로젝트 여부
}

// 실제 프로젝트 데이터 목록 — 기술적 깊이 + 최신성 + 실배포 기준 정렬
export const PROJECTS: Project[] = [
  {
    id: 'daypoo',
    slug: 'daypoo',
    title: 'DayPoo',
    period: '2026.03 ~ 2026.04',
    type: '팀 프로젝트 (3인)',
    role: 'Backend — 인증·보안 / 결제 / CI·CD 담당',
    description: '전국 5만여 건 공공 화장실 데이터를 지도로 시각화하고, 배변 기록을 AI로 분석해 건강 인사이트를 제공하는 위치 기반 생활 편의 서비스',
    techStack: ['Java 21', 'Spring Boot 3.4', 'Spring Security', 'JWT', 'OAuth2', 'PostgreSQL+PostGIS', 'Redis', 'Docker', 'GitHub Actions'],
    githubUrl: 'https://github.com/hayohio-bit/daypoo',
    details: [
      'Java 21 가상 스레드(Virtual Threads) 기반 공공데이터 5만 건 병렬 동기화 엔진 구축',
      'PostGIS Geography 타입 ST_DWithin으로 구면 거리 정밀 계산 기반 화장실 반경 위치 인증',
      'JWT Access/Refresh Token 전략 수립, OAuth2 카카오 소셜 로그인 구현',
      'Redis 다목적 활용 — GeoIndex, ZSET 랭킹, JWT 블랙리스트, Rate Limiting',
      '토스페이먼츠 SDK 기반 결제 승인/취소 API + 멱등성 보장 중복 결제 방지',
      'Docker 멀티스테이지 빌드 + GitHub Actions 3-Job 병렬 배포 파이프라인 구축',
      'BCrypt JVM 워밍업으로 t2.micro 환경 첫 요청 지연 방지',
    ],
    challenge: '5만 건 공공데이터 실연동 + PostGIS 공간 검색 + AI 마이크로서비스 + 결제 — 복합 기술 스택 통합',
    screenshots: [
      { src: '/screenshots/daypoo/01-main-hero.jpg', caption: '메인 화면' },
      { src: '/screenshots/daypoo/03-map.jpg', caption: '화장실 지도' },
      { src: '/screenshots/daypoo/06-toilet-detail.jpg', caption: '화장실 상세' },
      { src: '/screenshots/daypoo/07-swagger.jpg', caption: 'Swagger API 문서' },
    ],
    featured: true,
  },
  {
    id: 'syncbridge',
    slug: 'syncbridge',
    title: 'SyncBridge',
    period: '2026.04 ~ 진행 중',
    type: '개인 프로젝트',
    role: 'Backend·Frontend 풀스택',
    description: 'IT 부서와 비IT 부서 간 언어 장벽을 줄이기 위한 전사 협업 플랫폼. Spring AI 기반 직무별 용어 자동 번역 + 구조화된 업무 요청 시스템',
    techStack: ['Spring Boot 3.4', 'Spring AI', 'Spring Security', 'JWT', 'WebSocket(STOMP)', 'MySQL 8', 'React 19', 'TypeScript', 'Docker'],
    githubUrl: 'https://github.com/hayohio-bit/syncbridge',
    details: [
      'DDD(도메인 주도 설계) 방식으로 user, project, task, jargon, notification, analytics 도메인 분리',
      'Spring AI + GPT 기반 미등록 IT 용어 직무별 설명 자동 생성 → DB 캐싱 파이프라인 구축',
      'WebSocket(STOMP) 기반 실시간 알림 — Task 생성/상태 변경/멘션 이벤트 발행',
      'JWT Role 기반 직무 판별 → 요청자 리스트 뷰 / 실무자 칸반 뷰 역할별 화면 구성',
      'CommonResponse<T> 제네릭 응답 + @RestControllerAdvice 전역 예외 처리 표준화',
      'Docker Compose + start.bat 통합 실행 → 원커맨드 개발 환경 구축',
    ],
    challenge: '추상적인 "용어 번역" 요구를 AI, 캐시 전략, 도메인 모델, 실시간 알림으로 구체화하는 설계',
    screenshots: [
      { src: '/screenshots/syncbridge/04-dashboard.jpg', caption: '대시보드' },
      { src: '/screenshots/syncbridge/06-kanban.jpg', caption: '칸반 보드' },
      { src: '/screenshots/syncbridge/10-jargon-tooltip.jpg', caption: '직무별 용어 해설' },
      { src: '/screenshots/syncbridge/12-analytics.jpg', caption: '데이터 분석' },
    ],
    featured: true,
  },
  {
    id: 'knotnote',
    slug: 'knotnote',
    title: 'KnotNote',
    period: '2026.04 ~ 진행 중',
    type: '개인 프로젝트',
    role: 'Backend·Frontend 풀스택',
    description: '노트 간 연결과 지식 그래프를 핵심으로 하는 개인 지식 관리 메모 서비스. NoteLink 기반 양방향 연결 + NoteEmbedding AI 확장 설계',
    techStack: ['Java 21', 'Spring Boot 3.2', 'Spring Data JPA', 'Spring Security', 'JWT', 'MySQL', 'React 18', 'Vite'],
    githubUrl: 'https://github.com/hayohio-bit/knotnote',
    details: [
      'NoteLink 엔티티로 노트 간 N:N 양방향 연결 모델링 — UNIQUE 제약조건 + 양방향 조회',
      'JWT Access(15분) + Refresh(7일) Token 구조 + Axios 인터셉터 자동 재발급',
      'SimpleEditor(블록 에디터) + MarkdownEditor(마크다운 렌더러) 2종 에디터 직접 구현',
      '카드/리스트/피드 3가지 보기 모드 + 태그 필터 + 디바운스 검색 + localStorage 설정 영속화',
      'NoteEmbedding 엔티티 선제 설계 — AI 시맨틱 검색·자동 연결 제안 확장 대비',
      'Springdoc OpenAPI(Swagger UI) API 문서화 + 공통 ApiResponse 응답 포맷 통일',
    ],
    challenge: '"노트 간 연결"이라는 추상적 요구를 데이터 모델·API·UI·AI 확장까지 포함하는 구체적 설계로 구현',
    screenshots: [
      { src: '/screenshots/knotnote/03-dashboard.jpg', caption: '대시보드' },
      { src: '/screenshots/knotnote/05-editor.jpg', caption: '메모 편집기' },
      { src: '/screenshots/knotnote/06-graph.jpg', caption: '지식 그래프' },
      { src: '/screenshots/knotnote/08-stats.jpg', caption: '통계 대시보드' },
    ],
    featured: true,
  },
  {
    id: 'spring-mvc-migration',
    slug: 'spring-mvc',
    title: 'Spring MVC Migration',
    period: '2025.12 ~ 2026.01',
    type: '개인 프로젝트',
    role: 'Backend 전담',
    description: 'JSP/Servlet Model2 기반 팀 게시판을 Spring Legacy (Spring MVC 6.2 + MyBatis 3.5) 계층형 아키텍처로 직접 재설계·마이그레이션한 프로젝트',
    techStack: ['Java 21', 'Spring Framework 6.2', 'Spring MVC', 'Spring Security 6.2', 'MyBatis 3.5', 'MySQL 8', 'JSP', 'Docker', 'Render'],
    githubUrl: 'https://github.com/hayohio-bit/daechul-spring-legacy',
    demoUrl: 'https://daechul-spring-legacy.onrender.com/',
    details: [
      'ActionFactory 수동 라우팅 → DispatcherServlet + @RequestMapping 선언적 라우팅으로 전환',
      'JDBC 직접 연결(try-catch 반복) → MyBatis XML 매퍼로 SQL과 비즈니스 로직 완전 분리',
      'getInstance() 수동 Singleton → @Autowired DI(Spring IoC 컨테이너)로 결합도 감소',
      '@PreAuthorize("principal.username == #board.writer")로 메서드 레벨 접근 제어 적용',
      '@Transactional 선언적 트랜잭션으로 조회수 증가·데이터 조회 원자적 처리',
      'delflag 기반 논리 삭제(Soft Delete) + replyCnt 비정규화 설계',
      'Docker Multi-stage Build(Maven → Tomcat) + Render.com 배포',
    ],
    challenge: '"왜 Spring이 필요한가"를 직접 체감 — 프레임워크 없이 수동 관리하던 코드를 Spring으로 전환하며 구조적 차이를 코드 레벨에서 증명',
    screenshots: [
      { src: '/screenshots/spring-mvc/home.png', caption: '홈 화면' },
      { src: '/screenshots/spring-mvc/board-list.png', caption: '게시판 목록' },
      { src: '/screenshots/spring-mvc/login.png', caption: '로그인 화면' },
    ],
    featured: true,
  },
  {
    id: 'creative-archive',
    slug: 'creative-archive',
    title: 'Creative Archive',
    period: '2025.12.19 ~ 2025.12.24',
    type: '개인 프로젝트',
    role: 'Frontend 전담',
    description: 'BGF 재직 시절 제작한 디자인 자산물을 아카이빙한 React 기반 포트폴리오 카탈로그 사이트. Redux Toolkit 실습 목적',
    techStack: ['React 18', 'Vite', 'Redux Toolkit', 'React Router v6', 'CSS Modules', 'GitHub Pages'],
    githubUrl: 'https://github.com/hayohio-bit/hayohio-portfolio',
    details: [
      'Redux Slice 패턴 + createSelector 메모이제이션으로 무한 렌더링 해결',
      'useCallback + debounce 300ms 기반 실시간 검색 구현',
      'Context API 테마(다크/라이트) + localStorage 상태 지속',
      '모바일/태블릿/데스크톱 완전 반응형 대응',
    ],
    challenge: 'Redux 전역 상태 관리 패턴 실습 — useSelector의 참조 동일성 문제를 createSelector로 해결한 경험',
    screenshots: [
      { src: '/screenshots/creative-archive/home.png', caption: '홈 화면' },
      { src: '/screenshots/creative-archive/work.png', caption: '작업물 목록과 필터' },
    ],
    featured: true,
  },
  {
    id: 'dn-platform',
    slug: '62dangnyang',
    title: '62댕냥 (DN Platform)',
    period: '2026.02.03 ~ 2026.02.27',
    type: '팀 프로젝트 (4인)',
    role: 'Backend (Spring Boot + JPA + Security)',
    description: '공공데이터포털 유기동물 API 연동 기반 입양·임시보호 매칭, 봉사·후원 신청을 제공하는 반려동물 복지 플랫폼',
    techStack: ['Java 21', 'Spring Boot 3.2', 'Spring Security', 'JWT', 'JPA', 'MySQL 8', 'React', 'TypeScript', 'AWS EC2', 'GitHub Actions'],
    githubUrl: 'https://github.com/cjoh0407-ctrl/62DN',
    details: [
      '공공데이터포털 API 증분 동기화(AnimalSyncService) — desertionNo 기준 upsert + PROPAGATION_REQUIRES_NEW 단건 실패 격리',
      'JWT + OAuth 2.0 백채널 인증 — 인가 코드를 서버에서 Access Token으로 교환, 토큰 브라우저 미노출',
      'ConcurrentHashMap 품종코드→품종명 캐싱으로 중복 API 호출 방지',
      'CustomException + GlobalExceptionHandler(@RestControllerAdvice) 전역 예외 처리 구조화',
      '쇼핑몰 도메인 모델(상품→동물, 주문→입양신청)을 비영리로 재해석한 JPA 엔티티 설계',
      'GitHub Actions CI/CD — JAR + React dist 패키징 → EC2 SCP + systemd 자동 재시작',
    ],
    challenge: '공공데이터 포털 API 실연동 + 도메인 모델 재해석 설계',
    screenshots: [
      { src: '/screenshots/62dangnyang/landing.webp', caption: '메인 화면' },
      { src: '/screenshots/62dangnyang/animals.webp', caption: '유기동물 목록' },
      { src: '/screenshots/62dangnyang/animal-detail.webp', caption: '유기동물 상세' },
      { src: '/screenshots/62dangnyang/admin.webp', caption: '관리자 화면' },
    ],
    featured: false,
  },
  {
    id: 'mermaid-studio',
    slug: 'mermaid-studio',
    title: 'Mermaid Studio',
    period: '2026.01',
    type: '개인 프로젝트',
    role: 'Frontend 전담',
    description: 'Mermaid DSL로 작성한 다이어그램을 React Flow 그래프로 변환하고, 노드 스타일 편집 + PNG 내보내기를 지원하는 경량 웹 툴',
    techStack: ['React', 'Vite', '@xyflow/react', 'Mermaid', 'html-to-image'],
    githubUrl: 'https://github.com/hayohio-bit/mermaid-studio',
    details: [
      'Mermaid SVG → React Flow 그래프 변환: svgToFlow 함수로 DOM 파싱, getBoundingClientRect 좌표 계산',
      '노드 클릭 시 사이드 패널에서 텍스트·배경색·테두리·폰트 크기 실시간 편집',
      'html-to-image toPng로 서버 없이 브라우저에서 PNG 다운로드',
      '좌측 코드 에디터 + 중앙 React Flow 캔버스 + 우측 스타일 패널 3분할 레이아웃',
    ],
    challenge: '라이브러리 내부 DOM 구조 의존 파싱의 한계를 인식 — DSL 파싱·상태 모델링·뷰 렌더링 분리 아키텍처 인사이트',
    screenshots: [
      { src: '/screenshots/mermaid-studio/02-flowchart.jpg', caption: '플로우차트 편집' },
      { src: '/screenshots/mermaid-studio/03-node-panel.jpg', caption: '노드 스타일 패널' },
      { src: '/screenshots/mermaid-studio/05-dark-mode.jpg', caption: '다크 모드' },
      { src: '/screenshots/mermaid-studio/06-sequence.jpg', caption: '시퀀스 다이어그램' },
    ],
    featured: false,
  },
  {
    id: 'portmanager',
    slug: 'portmanager',
    title: 'PortManager',
    period: '2026.01 ~ 2026.02',
    type: '개인 프로젝트',
    role: '기획·개발·배포 전담',
    description: '개발 중 반복되는 포트 충돌(EADDRINUSE) 문제를 해결하기 위한 Windows 포트 관리 데스크톱 앱',
    techStack: ['Electron 33', 'Node.js 20+', 'HTML/CSS', 'JavaScript'],
    githubUrl: 'https://github.com/hayohio-bit/PortManager',
    details: [
      'contextIsolation + contextBridge 보안 설계 — 최소 권한 API만 노출',
      'PID 정수 검증으로 커맨드 인젝션 방지, CSP 적용',
      'LISTEN 중인 TCP/UDP 포트 실시간 조회, 200ms 디바운싱 통합 검색',
      '설치 없이 실행 가능한 포터블 exe 배포',
    ],
    challenge: '불편함을 직접 도구로 만드는 개발자 마인드셋 — 문제 인식 → 설계 → 구현 → 배포',
    screenshots: [
      { src: '/screenshots/portmanager/screenshot.png', caption: '포트 목록과 검색' },
    ],
    featured: false,
  },
];
