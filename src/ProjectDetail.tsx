import { useEffect } from 'react';
import { projects, type Project } from './projects';
import { ProjectShowcase } from './ProjectShowcase';

type DetailContent = {
  overview: string;
  goal: string;
  journey: { step: string; title: string; detail: string }[];
  background?: { title: string; detail: string }[];
  features?: { title: string; detail: string }[];
  roles?: { title: string; detail: string }[];
  screens: { detail: string; evidence: string }[];
  stories: { why: string; cause?: string; how: string; after: string }[];
};

const content: Record<string, DetailContent> = {
  ait: {
    overview: '개인 연습과 팀 스터디를 연결한 개발자 면접 준비 웹 서비스. 이력서·자기소개서·GitHub 저장소를 바탕으로 AI 질문 생성. 음성 답변과 비언어 정보를 담은 리포트, 화상 스터디와 상호 평가, 대시보드의 면접 기록과 점수 추이 제공.',
    goal: '지원자에게 맞는 질문으로 연습하고, AI 리포트와 스터디원 피드백을 다음 연습에 활용하는 면접 준비 흐름 제공.',
    background: [
      { title: '흩어진 준비 과정', detail: '스터디 모집부터 화상 연습, 자료 공유, 피드백까지 한 서비스로 연결.' },
      { title: '내 경험에 맞는 질문', detail: '지원자의 서류와 GitHub 프로젝트를 참고해 개인 경험에 맞는 질문 생성.' },
      { title: '반복 가능한 피드백', detail: '개인 연습 리포트와 스터디원 평가를 바탕으로 다음 연습 계획 수립.' },
    ],
    features: [
      { title: '자료 기반 질문', detail: '이력서·자기소개서·GitHub 저장소를 참고해 기술·인성·CS 면접 질문 생성' },
      { title: 'AI 모의면접', detail: '면접관 스타일 선택, 음성 질문과 답변, 답변에 따른 꼬리 질문' },
      { title: '면접 리포트', detail: '답변 내용과 표정·시선 정보를 함께 정리한 평가와 역량 차트' },
      { title: '화상 스터디', detail: '실시간 화상 세션과 화면 공유를 통한 동료 면접 연습' },
      { title: '스터디 협업', detail: '그룹톡·자료실·스터디원 상호 평가로 연습 과정 공유' },
      { title: '성장 대시보드', detail: '최근 면접·스터디 기록과 회차별 점수 변화 확인' },
    ],
    roles: [
      { title: 'AI 면접 준비와 진행', detail: '면접 유형·지원 정보·면접관 스타일 설문과 질문 생성 시점 연결. 진행 화면의 사용자 흐름과 비언어 데이터 수집·전송 작업에 참여.' },
      { title: '화상 스터디 경험', detail: '입장 대기 화면·회의방·장치 설정·그룹톡·상호 평가 연동. 채팅 전송 실패 시 재연결 경로 안내.' },
      { title: '인증·프로필·GitHub 연결', detail: '이메일 인증, 로그인, 프로필 수정, GitHub 저장소 연결과 연결 상태에 따른 화면 갱신 구현.' },
      { title: '기록과 탐색 화면', detail: '면접력 패널·최근 기록 캐러셀·리포트 표시 개선. 스터디 검색을 서버 필터·정렬과 페이지 단위 조회로 전환.' },
      { title: '오류 영향 범위 조정', detail: '이미지 한 장의 로딩 실패로 전체 로그아웃이 발생하지 않도록 인증 오류 처리 분리. 실시간 연결 오류 발생 시 다음 행동 안내.' },
    ],
    journey: [
      { step: '01', title: '면접 준비', detail: '면접 유형·지원 정보·스타일을 고르는 설문과 질문 생성 시점 연결' },
      { step: '02', title: '면접 및 스터디', detail: '면접 진행 화면, 화상방 입장, 장치 설정, 채팅과 상호평가 연동' },
      { step: '03', title: '기록 확인', detail: '최근 면접·스터디 기록, 면접력 패널과 리포트 화면 개선' },
    ],
    screens: [
      { detail: '최근 면접·스터디 기록과 면접 점수 추이를 확인하는 대시보드.', evidence: '관련 작업: 0289bf6 · 6fc39f1 · 6248ebd · 5e6e49b' },
      { detail: 'AI 면접관의 질문과 타이머를 보며 답변을 녹화하는 화면.', evidence: '' },
      { detail: '종합 점수·역량 차트·질문별 피드백으로 면접 결과를 돌아보는 화면.', evidence: '관련 작업: 7251ab8 · 1e99896' },
      { detail: '스터디 상세 정보와 구성원을 확인하고 세션이나 그룹톡에 참여하는 화면.', evidence: '관련 작업: 6c09b19 · 9015342 · 8d8517e' },
      { detail: '프로필·GitHub 저장소·이력서·자기소개서를 한곳에서 관리하는 화면. 캡처에는 예시 개인정보 사용.', evidence: '' },
    ],
    stories: [
      { why: '이미지 요청 한 건의 401 응답으로 전체 로그아웃 발생.', cause: '이미지 요청과 일반 API가 전역 인증 만료 이벤트를 공유.', how: '이미지 요청은 해당 오류만 반환하도록 분리. 일반 API의 401 응답은 기존 세션 만료 처리 적용.', after: '이미지 로딩 실패의 영향을 해당 이미지로 제한.' },
      { why: '화상방 연결 종료 이벤트가 누락되면 채팅 실패 원인과 복구 방법을 알기 어려운 상황.', cause: 'LiveKit의 UnexpectedConnectionState가 재연결 안내로 이어지지 않음. 평가 진행률 전송과 장치 초기 연결이 겹치는 상황도 확인.', how: '채팅 오류를 화상방에 전달해 재연결 안내 표시 및 미전송 메시지 복원. 평가 진행률 전송은 1.5초 지연하고 짧은 시간의 변경은 한 번으로 묶음.', after: '채팅 실패 시 재연결 가능. 초기 연결과 데이터 전송이 겹치는 상황 완화.' },
      { why: '최대 100개 스터디 선조회로 범위 밖의 검색 결과 누락.', cause: '검색·필터가 브라우저에 내려온 일부 데이터에만 적용. 화면 건수와 서버 전체 건수 불일치.', how: '검색어·모집 상태·정렬을 서버 요청으로 옮기고 페이지당 6개 조회. 검색 입력에 300ms 지연 적용 및 조건 변경 시 첫 페이지 재조회.', after: '더보기로 다음 페이지 조회. 전체 건수와 마지막 페이지 여부는 서버 응답 기준으로 표시.' },
    ],
  },
  dodam: {
    overview: '금융 목표를 설정하고 과거의 나의 소비 데이터와 자산 데이터를 분석해 나의 ‘금융 비효율’을 찾아 알려주고, 시뮬레이션과 AI 상담을 통해 나의 행동 변화에 따른 목표 달성일의 변화를 눈으로 보게 해줌으로써 행동 변화를 유도하는 금융 코칭 앱.',
    goal: '나의 비효율적인 금융 습관을 찾아주고 더 나은 금융 생활을 유도하는 코칭 제공',
    background: [
      { title: '목표와 떨어진 금융 현황', detail: '자산·소비 내역만으로는 목표 달성 가능성을 판단하기 어려운 상황. 목표 금액과 시점을 기준으로 금융 현황 해석.' },
      { title: '개선 행동의 우선순위', detail: '소비·대출금리·저축액 변경이 목표 달성 예상일에 미치는 영향 비교.' },
      { title: '미리 보는 현금 부족', detail: '카드 결제·대출 상환·적금 납입이 겹칠 때 예정 입출금을 기준으로 현금 부족 시점 확인.' },
    ],
    features: [
      { title: '목표와 세이프박스', detail: '모으기·줄이기 목표 설정, 목표별 금액 관리와 계좌 간 보내기·되가져오기' },
      { title: '발견과 진단', detail: '소비 증가·고금리 대출·목표 지연 등을 찾고 개선할 항목을 우선순위로 제시' },
      { title: '행동 시뮬레이션', detail: '소비·저축·대출 조건을 바꿨을 때 목표 달성 예상일과 절감 효과 비교' },
      { title: '금융 리포트', detail: '금융 효율 점수, 소비 유형·또래 비교, 예상 소비와 기준 기간 표시' },
      { title: '토리 AI 코치', detail: '선택한 진단과 추천 정보를 이어받아 금융 상황에 맞는 상담 제공' },
      { title: '현금흐름 예측', detail: '예정 입출금을 바탕으로 잔액이 부족해질 수 있는 시점 안내' },
      { title: '가계부와 자산', detail: '거래 내역·카테고리별 소비와 계좌·카드·대출·예적금 현황 조회' },
      { title: '브리핑과 알림', detail: '소비·목표·현금흐름을 홈에서 요약하고 필요한 금융 일정을 알림으로 연결' },
    ],
    roles: [
      { title: '공통 화면과 인증 흐름', detail: '공통 API 클라이언트와 화면 상태·오류 재시도 구성. 로그인·금융망 API 연동 및 토큰 재발급·세션 만료 처리 보강.' },
      { title: '목표·계좌·시뮬레이션', detail: '목표 생성·조회·수정과 연결 계좌·진행 현황 연동. 세이프박스 입출금 화면과 소비 감소·저축액 변경 시뮬레이션 결과 조회 구현.' },
      { title: '홈·가계부·자산', detail: '홈의 목표·브리핑·소비 요약, 가계부 날짜 탐색과 거래 카테고리, 자산 조회 화면 구현 및 실데이터 연동.' },
      { title: '발견과 AI 상담 연결', detail: '발견 화면의 진단·추천 API 연동 및 카테고리별 분석 표시. AI 상담으로 이동할 때 선택한 진단 맥락과 첫 조언 전달.' },
      { title: '리포트·브리핑·알림', detail: '월간 리포트·데일리 브리핑 실데이터 연동. 점수·비율·또래 위치의 의미와 기준 기간 구분. 알림 읽음 상태와 이동 경로 개선.' },
    ],
    journey: [
      { step: '01', title: '현황 확인', detail: '홈과 가계부에서 목표 진행률, 지출과 거래 흐름 표시' },
      { step: '02', title: '금융 발견', detail: '소비·대출 관련 진단과 추천을 카드·목록으로 정리' },
      { step: '03', title: '해석과 상담', detail: '리포트의 지표 의미를 명확히 표시하고 진단 맥락을 AI 상담에 전달' },
    ],
    screens: [
      { detail: '목표 진행 상황과 월 지출을 보고 데일리 브리핑으로 이동하는 홈.', evidence: '관련 작업: 7b00d3d · 83e6631' },
      { detail: '금융 진단 요약과 우선 확인할 항목을 살펴보는 화면.', evidence: '관련 작업: 2fab1ca · 1744727 · d4280f7 · 6682173' },
      { detail: '월간 금융 효율 점수와 또래 비교 차트를 확인하는 화면.', evidence: '관련 작업: a00f445 · a5c2c7a · 3d193c0' },
      { detail: '월 지출과 소비 항목을 살펴보고 날짜별 거래 내역을 확인하는 화면.', evidence: '관련 작업: d5e4a60 · 7c15b3d · 6b999ca' },
      { detail: '소비·현금흐름과 목표 달성 예상일을 한곳에서 확인하는 화면.', evidence: '관련 작업: ebdc893 · 56c3ded' },
      { detail: '이용 중인 구독 서비스와 월 요금을 확인하는 화면.', evidence: '관련 작업: ed86e45 · 76d16c9' },
    ],
    stories: [
      { why: '홈에서 목표 예산은 이번 달, 월 지출과 소비 TOP 3는 지난달 기준으로 표시.', cause: '소비 요약이 직전 완료 월을 조회해 목표 카드와 기준월 불일치.', how: '월 지출·소비 TOP 3·카드 제목은 이번 달 기준으로 통일하고 증감 비교는 지난달 기준으로 조정.', after: '홈의 목표 예산과 소비 카드의 기준월 통일. 홈과 가계부의 공통 소비 API 조회 기준 유지.' },
      { why: '세이프박스 금액 입력 시 숫자 키보드가 모달 하단 실행 버튼을 가리는 문제.', cause: '키보드가 나타나도 하단 고정 모달의 높이와 위치가 그대로 유지.', how: '키보드 대응 레이아웃 적용 및 운영체제별 높이·여백 조정. 금액 입력창과 실행 버튼을 같은 영역에 배치.', after: '키보드를 연 상태에서도 입력 금액 확인 및 실행 가능.' },
      { why: '관리 점수·기간 평균 소비 비율·또래 위치가 비슷한 숫자로 보여 의미를 혼동하기 쉬운 화면.', cause: '단위와 기준 기간이 다른 지표에 비슷한 라벨 사용.', how: '관리 점수에는 기준월과 0~100점 척도, 소비 비율에는 분석 개월 수 표시. 또래 비교는 상대 위치로 명시하고 코드의 필드 이름도 의미에 맞게 분리.', after: '계산식을 유지하면서 화면에서 각 지표의 의미와 기간을 구분.' },
    ],
  },
  geomate: {
    overview: '평면에 표현된 입체도형을 머릿속으로 상상하기 어려운 학생들을 위한 태블릿 기반 기하 학습 서비스. 학생이 도형 문제를 촬영하거나 등록하면 문제 속 입체도형을 3D 모델로 시각화함. 학생은 도형을 직접 회전하거나 전개도를 접고 펼치며, 도형을 잘라 단면을 확인하는 등 다양한 조작을 통해 입체도형의 구조와 성질을 직관적으로 이해할 수 있음.',
    goal: '도형을 어려워하는 학생들에게 도형에 대한 접근 방식과 풀이 능력을 스스로 기르는 학습 공간 제공',
    background: [
      { title: '눈으로만 보는 기하의 한계', detail: '입체도형의 회전과 전개도 접기를 머릿속으로만 그리기 어려운 문제. 해설을 읽기 전에 학생이 도형을 직접 조작할 공간 마련.' },
      { title: '문제에서 탐구로', detail: '사진에서 읽은 문제 조건을 원본과 비교하고, 도형 조작과 단계별 힌트로 풀이를 탐색하는 흐름 구성.' },
      { title: '함께 이어지는 학습', detail: '반별 퀘스트 배포와 질문·피드백을 연결하고, 학생이 학습 기록과 오답을 다시 확인할 수 있도록 구성.' },
    ],
    features: [
      { title: '문제 등록과 조건 확인', detail: '사진·갤러리·PDF로 문제를 가져오고, AI가 읽은 조건을 원본과 비교' },
      { title: '도형 탐구', detail: '입체도형 회전·전개도·단면 조작과 필기, 단계별 힌트' },
      { title: '답 제출과 변형문제', detail: '제출 뒤 서버 판정과 결과 확인, 숫자를 바꾸거나 거꾸로 푸는 문제' },
      { title: '개념학습과 학습 기록', detail: '영상·예제로 개념을 익히고 풀이 기록·오답·자주 틀리는 개념 확인' },
      { title: '클래스와 퀘스트', detail: '반 참여, 선생님의 퀘스트 배포, 질문 답변과 풀이 피드백' },
      { title: '운영자 관리', detail: '문제 해석 오류 신고 처리, 선생님 권한 신청과 계정·반 조회' },
    ],
    roles: [
      { title: '관리자 웹', detail: 'React·Vite 기반 관리자 웹의 대시보드, 신고 관리, 계정·반 조회, 선생님 권한 신청 화면 구현. 실제 운영의 신고 처리와 선생님 계정 승인에 사용. 공통 API 클라이언트에서 토큰 갱신 요청 중복 방지 및 늦게 도착한 응답 무시.' },
      { title: '선생님 앱', detail: '반 생성·설정, 참여 코드, 학생 현황, 퀘스트 만들기·배포, 질문함 화면 구현 및 API 연동. 요청이 겹치거나 응답을 놓친 상황을 화면에 반영.' },
      { title: '학생 앱과 가입 체험', detail: '클래스 참여·홈·피드백과 학습 기록 화면 구현. 가입 체험의 도형 회전·접기 상호작용과 계산 담당.' },
      { title: '앱 안정성과 검증', detail: '서버 재시작 시 점검 화면 표시 판단과 Android 키보드 가림 대응을 공통 기능으로 구현. 관리자 웹과 앱의 주요 판단 로직을 테스트로 검증.' },
    ],
    journey: [
      { step: '01', title: '문제 확인', detail: '문제 사진에서 읽은 조건을 원본과 비교' },
      { step: '02', title: '도형 탐구', detail: '도형을 조작하고 힌트로 풀이 방향 탐색' },
      { step: '03', title: '함께 학습', detail: '퀘스트·질문·피드백과 학습 기록으로 다시 확인' },
    ],
    screens: [
      { detail: '예제 체험과 내 문제 풀기를 시작하고, 풀던 문제나 복습할 문제를 확인하는 학생 홈.', evidence: '서비스 화면 · 개인 구현 범위에 포함하지 않음' },
      { detail: '가입 과정에서 입체도형을 직접 돌려 숨은 별을 찾는 체험.', evidence: '관련 작업: eda204ac · 882c336d' },
      { detail: '전개도를 접어 입체도형이 완성되는 과정을 살펴보는 체험.', evidence: '관련 작업: eda204ac · 882c336d' },
      { detail: '입체도형을 잘랐을 때 어떤 단면이 생기는지 예상하고 고르는 체험.', evidence: '관련 작업: eda204ac · 882c336d' },
      { detail: '학생이 참여 코드를 입력해 반에 들어가고, 소속 반을 확인하거나 전환하는 화면.', evidence: '관련 작업: 50649ac8 · 30e5fa38' },
      { detail: '문제를 폴더와 카드로 정리하고, 풀던 문제를 이어 풀거나 학습 완료 상태를 확인하는 화면.', evidence: '서비스 화면 · 개인 구현 범위에 포함하지 않음' },
      { detail: '전개도를 접었을 때 어떤 점들이 만나는지 영상과 도형으로 확인하는 화면.', evidence: '관련 작업: cc33377e' },
      { detail: '문제를 읽으면서 직육면체를 직접 돌려 여러 각도에서 살펴보는 풀이 화면.', evidence: '서비스 화면 · 개인 구현 범위에 포함하지 않음' },
      { detail: '학생이 보낸 문제 해석 오류 신고를 검색하고, 처리 상태별로 확인하는 관리자 화면.', evidence: '관련 작업: 8ac7011e · dbfa0db1' },
      { detail: '관리자가 계정을 찾아 지급할 코인 수량과 지급 사유를 입력하는 화면.', evidence: '관련 작업: e004f9ca' },
    ],
    stories: [
      { why: '웹에서 성공한 도형 조작 기록의 답변 첨부가 실제 태블릿에서 실패.', cause: 'Android의 React Native FormData에 파일 URI·이름·형식 대신 웹 방식의 Blob을 첨부.', how: '조작 기록을 임시 파일로 저장해 URI를 첨부하고 전송 후 임시 파일 정리.', after: '태블릿에서 답변 전송 확인. 첨부 형식과 임시 파일 정리 동작을 테스트로 검증.' },
      { why: '서버 배포·재시작 중 앱의 여러 화면에 서로 다른 오류가 표시.', cause: 'nginx의 502·503·504는 장애 가능성을 나타내지만 개별 요청 지연으로도 504 발생 가능.', how: '서버 상태를 재확인해 점검 화면 표시·종료 결정. 요청이 연달아 실패해도 확인 요청은 한 번만 보내고 복구 후 실패한 조회만 재시도.', after: '실제 복구 동작 확인. 오탐 방지와 조회 재시도 판단을 테스트로 검증하고 프론트엔드 CI에 추가.' },
      { why: '실패로 표시된 답변이 서버에 저장되거나 다른 기기에서 답한 질문이 계속 답변 대기로 표시되는 문제.', cause: '앱에서 본 응답만으로 성공·실패 판단. 결과가 불명확한 퀘스트 배포·코인 지급을 재시도하면 중복 처리 가능.', how: '서버에 저장된 답변을 다시 조회해 답변 완료로 표시하고 재답변 방지. 배포·지급에는 멱등 키(Idempotency-Key) 적용. 참여 코드 재발급 시 이전 조회를 취소해 오래된 응답의 덮어쓰기 방지.', after: '화면을 서버 상태와 동기화하고 재시도 시 중복 처리 방지. 각 동작을 테스트로 검증.' },
    ],
  },
};

export function ProjectDetail({ project }: { project: Project }) {
  const detail = content[project.id];
  const isAit = project.id === 'ait';
  const nextProject = projects[(projects.findIndex(item => item.id === project.id) + 1) % projects.length];
  useEffect(() => {
    document.title = `${project.name} | 이진웅 포트폴리오`;
    window.scrollTo({ top: 0 });
  }, [project.id, project.name]);

  return <main id="main" className="container detail-page">
    <nav className="detail-breadcrumb" aria-label="현재 위치"><a href="#work">프로젝트</a><span aria-hidden="true">/</span><span>{project.name}</span></nav>
    <section className={`detail-hero detail-hero-${project.id}`}>
      <div className="detail-hero-copy"><span className="label">{project.category} · {project.date}</span><h1>{project.name}</h1><p>{isAit ? '나만의 맞춤 면접 연습 공간' : project.description}</p></div>
    </section>
    <section className="detail-overview detail-section"><div><span className="label">PROJECT OVERVIEW</span><h2>프로젝트 개요</h2><div className="tags overview-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div><div className="overview-body"><p>{detail.overview}</p></div></section>
    {detail.background && <section className="detail-section"><div className="detail-section-heading"><span className="label">WHY {project.name.toUpperCase()}</span><h2>개발 배경과 목표</h2></div><div className="context-grid">{detail.background.map((item, index) => <article className="context-item" key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div><p className="project-goal"><strong>목표</strong> {detail.goal}</p></section>}
    <ProjectShowcase project={project} screens={detail.screens} />
    {detail.features && <section className="detail-section"><div className="detail-section-heading"><span className="label">SERVICE FEATURES</span><h2>주요 기능</h2></div><div className="feature-grid">{detail.features.map(item => <article className="feature-item" key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div></section>}
    {detail.roles && <section className="detail-section"><div className="detail-section-heading"><span className="label">MY ROLE · FRONTEND</span><h2>담당 역할</h2></div><div className="role-list">{detail.roles.map((item, index) => <article className="role-item" key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div></section>}
    {!detail.features && <section className="detail-section"><div className="detail-section-heading"><span className="label">USER FLOW</span><h2>사용자 흐름과 담당 영역</h2></div><div className="journey-grid">{detail.journey.map(step => <div className="journey-step" key={step.step}><span>{step.step}</span><h3>{step.title}</h3><p>{step.detail}</p></div>)}</div></section>}
    <section className="detail-section troubleshooting" aria-label={`${project.name} 문제 해결`}><div className="detail-section-heading"><span className="label">PROBLEM SOLVING</span><h2>문제 해결 <span>{String(project.caseStudies.length).padStart(2, '0')}</span></h2></div>{project.caseStudies.map((caseStudy, index) => <details className="story" key={caseStudy.title} open={index === 0}><summary className="detail-toggle"><span className="story-title"><span className="story-number">0{index + 1}</span><strong>{caseStudy.title}</strong></span><span className="story-sign" aria-hidden="true"/></summary><div className="case-content"><div><span className="label">상황</span><p>{detail.stories[index].why}</p></div><div><span className="label">원인</span><p>{detail.stories[index].cause}</p></div><div><span className="label">수정</span><p>{detail.stories[index].how}</p></div><div><span className="label">달라진 동작</span><p>{detail.stories[index].after}</p></div></div></details>)}</section>
    <div className="detail-bottom"><a href="#work">프로젝트 목록으로</a><a href={`#/${nextProject.id}`}>{nextProject.name} 살펴보기</a></div>
  </main>;
}
