import { useEffect } from 'react';
import { projects, type Project } from './projects';
import { ProjectShowcase } from './ProjectShowcase';

type DetailContent = {
  overview: string;
  journey: { step: string; title: string; detail: string }[];
  background?: { title: string; detail: string }[];
  features?: { title: string; detail: string }[];
  roles?: { title: string; detail: string }[];
  screens: { detail: string; evidence: string }[];
  stories: { why: string; cause?: string; how: string; after: string }[];
};

const content: Record<string, DetailContent> = {
  ait: {
    overview: 'Ait는 개발자 면접 준비의 개인 연습과 팀 스터디를 연결한 웹 서비스입니다. 이력서·자기소개서·GitHub 저장소를 참고해 AI 면접 질문을 만들고, 음성 답변과 비언어 정보를 바탕으로 리포트를 제공합니다. 이후 화상 스터디에서 함께 연습하고 상호 평가하며, 대시보드에서 면접 기록과 점수 변화를 확인할 수 있습니다.',
    background: [
      { title: '흩어진 준비 과정', detail: '스터디 모집, 화상 연습, 자료 공유, 피드백을 여러 도구에서 따로 관리해야 하는 불편을 한 서비스의 흐름으로 연결했습니다.' },
      { title: '내 경험에 맞는 질문', detail: '일반적인 예상 질문을 반복하는 대신, 지원자의 서류와 GitHub 프로젝트를 참고하는 면접 연습을 목표로 했습니다.' },
      { title: '반복 가능한 피드백', detail: '혼자 연습한 결과를 리포트로 확인하고, 스터디원의 평가와 함께 다음 연습에 활용할 수 있도록 구성했습니다.' },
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
      { title: 'AI 면접 준비와 진행', detail: '면접 유형·지원 정보·면접관 스타일을 고르는 설문 흐름과 질문 생성 시점을 연결했습니다. 진행 화면의 사용자 흐름, 비언어 데이터 수집·전송 관련 작업에도 참여했습니다.' },
      { title: '화상 스터디 경험', detail: '입장 전 대기 화면과 회의방, 장치 설정, 그룹톡과 상호 평가의 화면 연동을 맡았습니다. 채팅 전송 실패를 재연결 안내로 이어 사용자에게 복구 경로를 보여줬습니다.' },
      { title: '인증·프로필·GitHub 연결', detail: '이메일 인증과 로그인 흐름, 프로필 수정, GitHub 저장소 연결 및 연결 상태에 따른 화면 갱신을 작업했습니다.' },
      { title: '기록과 탐색 화면', detail: '대시보드의 면접력 패널·최근 기록 캐러셀과 리포트 표시를 다듬었습니다. 스터디 검색은 서버 필터·정렬과 페이지 단위 조회로 전환했습니다.' },
      { title: '오류 영향 범위 조정', detail: '보호된 이미지 한 장의 요청 실패가 전체 로그아웃으로 이어지지 않게 인증 오류 처리를 분리했습니다. 실시간 연결 문제도 사용자에게 알리고 다음 행동을 이어갈 수 있게 했습니다.' },
    ],
    journey: [
      { step: '01', title: '면접 준비', detail: '면접 유형·지원 정보·스타일을 고르는 설문과 질문 생성 시점 연결' },
      { step: '02', title: '면접 및 스터디', detail: '면접 진행 화면, 화상방 입장, 장치 설정, 채팅과 상호평가 연동' },
      { step: '03', title: '기록 확인', detail: '최근 면접·스터디 기록, 면접력 패널과 리포트 화면 개선' },
    ],
    screens: [
      { detail: '최근 면접과 스터디 기록을 캐러셀로 모으고, 면접력 패널에 평가 정보를 반영했습니다. 점수 추이 그래프와 좁은 화면의 표시 문제도 수정했습니다.', evidence: '관련 작업: 0289bf6 · 6fc39f1 · 6248ebd · 5e6e49b' },
      { detail: 'AI 면접관의 질문을 보며 답변을 녹화하는 흐름입니다. 프로젝트의 핵심 경험을 보여주는 팀 화면으로 소개합니다.', evidence: '' },
      { detail: '면접 기록 리포트의 집계값과 차트 표시를 수정하고, 값이 있을 때 진행 시간을 노출하도록 보완했습니다.', evidence: '관련 작업: 7251ab8 · 1e99896' },
      { detail: '그룹톡을 서버와 연동하고 세션 입장 흐름, 스터디 상세 화면의 동작을 다뤘습니다. 화면 전체나 관리자 기능 모두를 단독 구현했다는 뜻은 아닙니다.', evidence: '관련 작업: 6c09b19 · 9015342 · 8d8517e' },
      { detail: '프로필과 등록한 레포지토리, 이력서·자기소개서를 한곳에서 관리하는 화면입니다. 화면에 보이던 개인 정보는 예시 정보로 대체했습니다.', evidence: '' },
    ],
    stories: [
      { why: '게시글 썸네일이나 그룹톡 이미지 한 장이 401로 실패했을 때, 화면 데이터는 정상이어도 사용자가 로그아웃되는 문제가 있었습니다.', cause: '이미지 요청 함수가 401 응답을 일반 API와 같은 전역 인증 만료 이벤트로 전달했습니다. 개별 파일의 로딩 실패와 실제 세션 만료를 구분하지 못한 상태였습니다.', how: '이미지 요청 경로에서는 전역 인증 만료 이벤트를 발생시키지 않고 해당 요청의 오류만 반환하도록 바꿨습니다. 화면 데이터를 가져오는 일반 API의 401 처리는 그대로 유지했습니다.', after: '이미지 한 장의 실패는 그 이미지에만 영향을 주고, 세션 만료는 화면 데이터 요청에서 별도로 판단합니다.' },
      { why: '화상방이 조용히 끊기면 연결 종료 이벤트가 오지 않아도 채팅 전송은 연결 상태 오류로 실패했습니다. 사용자는 전송 실패의 이유를 알기 어려웠습니다.', cause: '채팅 전송에서 LiveKit의 UnexpectedConnectionState가 발생했지만, 이를 화상방의 재연결 안내와 연결하지 않았습니다. 평가 진행률 전송이 카메라·마이크의 초기 연결 과정과 겹치는 상황도 확인했습니다.', how: '채팅 전송 오류를 상위 화상방에 전달해 기존 재연결 안내를 열고, 보내지 못한 메시지는 입력창에 복원했습니다. 평가 진행률은 1.5초 지연해 보내고 짧은 시간의 변경은 한 번으로 묶었습니다.', after: '연결 종료 이벤트를 놓쳐도 채팅 실패를 통해 재연결 안내로 진입할 수 있습니다. 초기 연결 중 데이터 전송이 겹치는 상황도 완화했습니다.' },
      { why: '스터디 목록을 최대 100개만 먼저 받아 화면에서 검색·정렬하면, 그 밖의 스터디는 결과에 나타날 수 없었습니다.', cause: '검색과 필터가 서버의 전체 목록이 아닌 브라우저에 이미 내려온 일부 데이터에만 적용됐습니다. 화면에 보이는 개수도 서버의 전체 건수와 달랐습니다.', how: '검색어·모집 상태·정렬을 서버 요청으로 옮기고 페이지당 6개씩 조회했습니다. 검색 입력에는 300ms 지연을 적용하고, 조건이 바뀌면 첫 페이지부터 다시 받아오도록 했습니다.', after: '더보기는 다음 페이지를 서버에서 가져옵니다. 전체 건수와 마지막 페이지 여부도 서버 응답을 기준으로 표시합니다.' },
    ],
  },
  dodam: {
    overview: '도담은 금융 목표를 기준으로 자산·소비·대출·예적금 데이터를 살펴보고, 목표 달성을 방해하는 요인과 개선 행동의 효과를 보여주는 개인 금융 코치 앱입니다. SSAFY 교육용 금융망 데이터를 바탕으로 현황 확인부터 진단, 시뮬레이션, AI 상담, 실행 이후의 변화 확인까지 한 흐름으로 연결합니다.',
    background: [
      { title: '목표와 떨어진 금융 현황', detail: '자산과 소비 내역을 보는 것만으로는 현재 상태가 내 목표 달성에 적절한지 판단하기 어려웠습니다. 목표 금액과 시점을 기준으로 현황을 해석하고자 했습니다.' },
      { title: '개선 행동의 우선순위', detail: '소비 증가, 높은 대출금리, 저축액 변경처럼 선택지가 여럿일 때 무엇이 목표 달성일을 얼마나 앞당기는지 비교할 방법이 필요했습니다.' },
      { title: '미리 보는 현금 부족', detail: '카드결제·대출상환·적금납입 등이 겹치는 날에는 월간 합계만으로 부족할 수 있습니다. 예정 입출금으로 위험 시점을 미리 확인하는 흐름을 마련했습니다.' },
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
      { title: '공통 화면과 인증 흐름', detail: '공통 API 클라이언트와 화면 상태·오류 재시도를 구성하고, 로그인·금융망 연결을 API에 연동했습니다. 토큰 재발급과 세션 만료 처리도 보강했습니다.' },
      { title: '목표·계좌·시뮬레이션', detail: '목표 생성·조회·수정, 연결 계좌와 진행 현황을 화면에 연결했습니다. 세이프박스의 보내기·되가져오기 화면과 소비 감소·저축액 변경 시뮬레이션 결과 조회를 구현했습니다.' },
      { title: '홈·가계부·자산', detail: '홈의 목표·브리핑·소비 요약, 가계부의 날짜 탐색과 거래 카테고리, 자산 조회 화면을 구현하고 실데이터를 연동했습니다.' },
      { title: '발견과 AI 상담 연결', detail: '발견 목록·상세의 진단과 추천 API를 연결하고 카테고리별 분석을 화면에 정리했습니다. 발견에서 상담으로 이동할 때 선택한 진단 맥락과 첫 조언을 전달했습니다.' },
      { title: '리포트·브리핑·알림', detail: '월간 리포트와 데일리 브리핑을 실제 데이터에 연결했습니다. 점수·비율·또래 위치의 의미와 기준 기간을 구분하고, 알림 목록의 읽음 상태와 이동 경로를 다듬었습니다.' },
    ],
    journey: [
      { step: '01', title: '현황 확인', detail: '홈과 가계부에서 목표 진행률, 지출과 거래 흐름 표시' },
      { step: '02', title: '금융 발견', detail: '소비·대출 관련 진단과 추천을 카드·목록으로 정리' },
      { step: '03', title: '해석과 상담', detail: '리포트의 지표 의미를 명확히 표시하고 진단 맥락을 AI 상담에 전달' },
    ],
    screens: [
      { detail: '목표 카드·월 지출·브리핑 진입 UI를 만들고 목표·브리핑·소비 요약을 실제 API 응답과 연결했습니다.', evidence: '관련 작업: 7b00d3d · 83e6631' },
      { detail: '금융 진단 요약과 목록 화면을 구현하고 진단·추천 API를 연결했습니다. 결과를 선택한 카테고리 중심으로 보여주도록 화면 구조를 다듬었습니다.', evidence: '관련 작업: 2fab1ca · 1744727 · d4280f7 · 6682173' },
      { detail: '월간 리포트 UI와 실데이터를 연결했습니다. 관리 점수, 실제 비율, 또래 내 위치가 같은 수치로 읽히지 않도록 라벨과 기준 기간을 구분했습니다.', evidence: '관련 작업: a00f445 · a5c2c7a · 3d193c0' },
      { detail: '가계부의 월별 흐름과 날짜 탐색 UI를 구현하고 거래 카테고리별 아이콘을 표시했습니다.', evidence: '관련 작업: d5e4a60 · 7c15b3d · 6b999ca' },
      { detail: '소비·목표·현금흐름을 함께 보여주는 브리핑 UI를 만들고 화면 데이터를 API와 연결했습니다.', evidence: '관련 작업: ebdc893 · 56c3ded' },
      { detail: '구독 목록 화면을 추가하고 서비스 아이콘을 서버가 제공하는 iconKey와 연결했습니다.', evidence: '관련 작업: ed86e45 · 76d16c9' },
    ],
    stories: [
      { why: '홈에서 목표 카드는 이번 달 예산을 보여주는데, 월 지출과 소비 TOP 3는 지난달 금액을 보여줬습니다. 한 화면에서 기간이 섞여 이번 달 소비를 확인하기 어려웠습니다.', cause: '홈 소비 요약의 조회 기준이 직전 완료 월로 설정돼 있었고, 목표 카드의 이번 달 기준과 맞지 않았습니다.', how: '월 지출과 카테고리 TOP 3의 조회 기준을 이번 달로 바꾸고, 증감 비교 대상도 지난달로 맞췄습니다. 카드 제목의 월 표시도 같은 기준을 사용하게 했습니다.', after: '홈의 목표 예산과 소비 카드가 모두 이번 달을 가리킵니다. 홈과 가계부가 같은 소비 API를 조회하는 기준도 유지했습니다.' },
      { why: '세이프박스에서 목표에 담거나 꺼낼 금액을 입력하면 숫자 키보드가 올라와 모달의 하단 버튼을 가렸습니다.', cause: '입력 모달이 화면 아래에 고정돼 있었고, 키보드가 나타날 때 모달 높이와 위치가 함께 조정되지 않았습니다.', how: '모달 안에 키보드 대응 레이아웃을 넣고 운영체제에 맞게 높이 또는 여백을 조정했습니다. 금액 입력창과 실행 버튼을 같은 영역 안에 배치했습니다.', after: '키보드가 열린 상태에서도 입력 금액과 실행 버튼을 확인하고 다음 동작을 할 수 있게 했습니다.' },
      { why: '금융 효율 화면의 관리 점수, 소비 유형의 기간 평균 비율, 리포트의 또래 위치가 비슷한 숫자로 보여 값이 서로 맞지 않는 것처럼 읽혔습니다.', cause: '각 수치의 단위와 기준 기간이 다른데도 짧은 라벨을 공유했고, 점수와 실제 비율의 차이를 화면에서 설명하지 않았습니다.', how: '관리 점수에는 기준월과 0~100점 척도를, 소비 비율에는 분석 개월 수를 표시했습니다. 또래 비교 차트는 실제 비율이 아닌 상대 위치라고 명시하고 코드의 필드 이름도 의미에 맞게 분리했습니다.', after: '사용자가 각 숫자의 의미와 기간을 구분할 수 있습니다. 금융 계산식은 바꾸지 않고 표시만 바로잡았습니다.' },
    ],
  },
  geomate: {
    overview: 'Geomate는 학생이 태블릿에서 도형을 직접 돌리고 펼치고 그리며 기하를 이해하도록 돕는 학습 서비스입니다. 문제 사진을 AI가 해석하면 학생이 조건을 확인하고, 학습 공간에서 도형과 힌트를 탐구한 뒤 답을 제출합니다. 선생님은 클래스를 운영하며 퀘스트와 피드백을 제공하고, 관리자 웹에서는 해석 오류 신고와 계정·반을 관리합니다.',
    background: [
      { title: '눈으로만 보는 기하의 한계', detail: '입체도형을 머릿속으로 돌리거나 전개도를 접어 보기는 어렵습니다. 답과 해설을 읽기 전에 학생이 직접 조작하며 확인할 공간이 필요했습니다.' },
      { title: '문제에서 탐구로', detail: '사진에서 읽은 문제 조건을 학생이 원본과 비교하고, 도형 조작과 단계별 힌트로 스스로 생각할 수 있도록 흐름을 구성했습니다.' },
      { title: '함께 이어지는 학습', detail: '선생님이 반별 퀘스트를 배포하고 질문·피드백을 주며, 학생은 학습 기록과 오답을 다시 확인할 수 있게 했습니다.' },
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
      { title: '관리자 웹', detail: 'React·Vite 기반 관리자 웹을 처음부터 만들어 대시보드, 신고 관리, 계정·반 조회, 선생님 권한 신청 화면을 구현했고, 실제 운영에서 신고 처리와 선생님 계정 승인에 사용했습니다. 공통 API 클라이언트와 세션 처리에서는 토큰 갱신을 한 번만 보내고 늦게 도착한 응답을 무시하도록 했습니다.' },
      { title: '선생님 앱', detail: '반 생성·설정과 참여 코드, 학생 현황, 퀘스트 만들기·배포, 질문함의 주요 화면과 API 연동을 작업했습니다. 요청이 겹치거나 응답을 놓치는 상황도 화면에 반영했습니다.' },
      { title: '학생 앱과 가입 체험', detail: '클래스 참여·홈·피드백, 학습 기록 화면을 구현했습니다. 가입 체험에서는 도형을 돌리고 접는 상호작용과 계산을 맡았고, 전체 화면 흐름은 팀원과 함께 만들었습니다.' },
      { title: '앱 안정성과 검증', detail: '서버 재시작 중 점검 화면을 띄우는 판단과, Android에서 키보드가 입력칸을 가리는 문제의 대응을 공통 기능으로 구현했습니다. 관리자 웹과 앱의 주요 판단 로직은 테스트로 확인했습니다.' },
    ],
    journey: [
      { step: '01', title: '문제 확인', detail: '문제 사진에서 읽은 조건을 원본과 비교' },
      { step: '02', title: '도형 탐구', detail: '도형을 조작하고 힌트로 풀이 방향 탐색' },
      { step: '03', title: '함께 학습', detail: '퀘스트·질문·피드백과 학습 기록으로 다시 확인' },
    ],
    screens: [
      { detail: '예제 체험과 내 문제 시작, 이어 풀기·복습·문제함이 한 화면에 모인 학생 홈입니다. 포트폴리오에는 테스트용 문제·폴더 이름을 바꾼 공개용 편집본을 사용했습니다.', evidence: '서비스 화면 · 개인 구현 범위에 포함하지 않음' },
      { detail: '별이 숨은 입체도형을 직접 돌려 찾는 가입 체험입니다. 세 단계 중 도형 상호작용·계산·강조 효과를 맡았으며, 진행 흐름은 팀원과 함께 작업했습니다.', evidence: '관련 작업: eda204ac · 882c336d' },
      { detail: '전개도를 접는 조작으로 평면과 입체의 관계를 체험합니다. 도형 계산과 상호작용을 구현했고, 가입 화면 전체를 단독으로 만든 것은 아닙니다.', evidence: '관련 작업: eda204ac · 882c336d' },
      { detail: '입체도형을 잘랐을 때의 단면을 상상하고 고릅니다. 도형 상호작용과 계산은 담당했으며, 가입 체험의 화면 흐름은 공동 작업입니다.', evidence: '관련 작업: eda204ac · 882c336d' },
      { detail: '학생이 참여 코드를 입력해 반에 들어가고 소속 반을 확인합니다. 클래스 참여·반 전환과 화면 높이 대응을 작업했습니다. 공개용 캡처에서는 선생님 이름을 가렸습니다.', evidence: '관련 작업: 50649ac8 · 30e5fa38' },
      { detail: '학생이 문제를 폴더와 카드로 정리하고 이어 풀거나 학습 완료 상태를 확인하는 문제함입니다. 테스트용 이름을 정리하고 교재 사진은 도형 그림으로 대체한 공개용 편집본입니다.', evidence: '서비스 화면 · 개인 구현 범위에 포함하지 않음' },
      { detail: '전개도를 접으면 만나는 점을 영상과 도형으로 확인합니다. 학습 콘텐츠와 렌더러는 팀원 작업이고, 저는 영상 배속 버튼을 개선했습니다.', evidence: '관련 작업: cc33377e' },
      { detail: '문제를 읽으며 직육면체를 직접 돌리는 풀이 공간입니다. 서비스의 핵심 학습 경험을 보여주는 팀 화면이며, 3D 렌더러와 풀이 기능은 제 담당이 아닙니다.', evidence: '서비스 화면 · 개인 구현 범위에 포함하지 않음' },
      { detail: '관리자 웹에서 학생의 문제 해석 오류 신고를 검색하고 상태별로 살펴봅니다. 신고 목록·상세·처리 흐름을 구현했고 실제 운영에서 신고 확인에 사용했습니다.', evidence: '관련 작업: 8ac7011e · dbfa0db1' },
      { detail: '관리자 웹에서 코인 지급 금액과 사유를 입력합니다. 입력값 검증과 결과를 알 수 없는 실패의 안내, 같은 내용의 중복 지급 방지를 구현했습니다.', evidence: '관련 작업: e004f9ca' },
    ],
    stories: [
      { why: '선생님이 도형 조작 과정을 답변으로 보내려 할 때, 웹에서는 되지만 실제 태블릿에서는 전송이 실패했습니다.', cause: 'Android의 React Native FormData는 파일을 uri·이름·형식으로 첨부해야 하는데, 웹 방식의 Blob을 보내고 있었습니다.', how: '조작 기록을 임시 파일로 저장하고 해당 uri를 첨부하도록 바꿨습니다. 전송이 끝나면 임시 파일을 정리하도록 했습니다.', after: '태블릿에서 답변 전송을 확인했고, 첨부 형식과 임시 파일 정리 동작을 테스트로 고정했습니다.' },
      { why: '서버가 배포나 재시작으로 잠시 멈추면 앱의 여러 화면에서 서로 다른 오류가 나타나, 사용자는 앱이 고장 난 것처럼 보였습니다.', cause: 'nginx가 보낸 502·503·504는 서버 장애의 단서지만, 오래 걸린 요청 하나도 504가 될 수 있어 응답만으로 점검 상태를 확정할 수 없었습니다.', how: '서버 상태를 재확인한 뒤에만 점검 화면을 띄우고 닫도록 했습니다. 여러 실패가 겹쳐도 확인 요청은 한 번만 보내고, 복구 후에는 실패한 조회만 다시 받게 했습니다.', after: '실제 복구 동작을 확인했습니다. 오탐 방지와 조회 재시도 판단은 테스트로 검증하고 프론트 CI 단계에 추가했습니다.' },
      { why: '선생님이 보낸 답변이 네트워크 문제로 앱에는 실패로 보이지만 서버에는 저장된 경우가 있었습니다. 다른 기기에서 먼저 답한 질문이 계속 \'답변 대기\'로 보이기도 했습니다.', cause: '요청의 결과에는 성공과 실패 외에 \'알 수 없음\'이 있는데, 화면이 앱에서 본 결과만 기준으로 삼았습니다. 퀘스트 배포·코인 지급처럼 결과를 모른 채 다시 시도하면 같은 작업이 두 번 처리될 수 있었습니다.', how: '실패로 보여도 서버에 저장된 답변은 그대로 보여주고 다시 답하지 못하게 했으며, 먼저 답한 질문은 다시 조회해 \'답변 완료\'로 바꿨습니다. 퀘스트 배포·코인 지급에는 멱등 키(Idempotency-Key)를 붙이고, 참여 코드 재발급 때는 이전 조회를 취소해 늦게 온 옛 코드가 새 코드를 덮지 않게 했습니다.', after: '결과를 알 수 없는 상황에서도 화면이 서버의 실제 상태를 따르고, 다시 시도해도 중복 처리되지 않습니다. 각 처리는 테스트로 확인했습니다.' },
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
      <div className="detail-hero-copy"><span className="label">{project.category} · {project.date}</span><h1>{project.name}</h1><p>{isAit ? '나만의 맞춤 면접 연습 공간' : project.tagline}</p></div>
    </section>
    <ProjectShowcase project={project} screens={detail.screens} />
    <section className="detail-overview detail-section"><div><span className="label">PROJECT OVERVIEW</span><h2>프로젝트 개요</h2><div className="tags overview-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div><div className="overview-body"><p>{detail.overview}</p></div></section>
    {detail.background && <section className="detail-section"><div className="detail-section-heading"><span className="label">WHY {project.name.toUpperCase()}</span><h2>개발 배경</h2></div><div className="context-grid">{detail.background.map((item, index) => <article className="context-item" key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div></section>}
    {detail.features && <section className="detail-section"><div className="detail-section-heading"><span className="label">SERVICE FEATURES</span><h2>주요 기능</h2></div><div className="feature-grid">{detail.features.map(item => <article className="feature-item" key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div></section>}
    {detail.roles && <section className="detail-section"><div className="detail-section-heading"><span className="label">MY ROLE · FRONTEND</span><h2>담당 역할</h2></div><div className="role-list">{detail.roles.map((item, index) => <article className="role-item" key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div></section>}
    {!detail.features && <section className="detail-section"><div className="detail-section-heading"><span className="label">USER FLOW</span><h2>사용자 흐름과 담당 영역</h2></div><div className="journey-grid">{detail.journey.map(step => <div className="journey-step" key={step.step}><span>{step.step}</span><h3>{step.title}</h3><p>{step.detail}</p></div>)}</div></section>}
    <section className="detail-section troubleshooting" aria-label={`${project.name} 문제 해결`}><div className="detail-section-heading"><span className="label">PROBLEM SOLVING</span><h2>문제 해결 <span>{String(project.caseStudies.length).padStart(2, '0')}</span></h2></div>{project.caseStudies.map((caseStudy, index) => <details className="story" key={caseStudy.title} open={index === 0}><summary className="detail-toggle"><span className="story-title"><span className="story-number">0{index + 1}</span><strong>{caseStudy.title}</strong></span><span className="story-sign" aria-hidden="true"/></summary><div className="case-content"><div><span className="label">상황</span><p>{detail.stories[index].why}</p></div><div><span className="label">원인</span><p>{detail.stories[index].cause}</p></div><div><span className="label">수정</span><p>{detail.stories[index].how}</p></div><div><span className="label">달라진 동작</span><p>{detail.stories[index].after}</p></div></div></details>)}</section>
    <div className="detail-bottom"><a href="#work">프로젝트 목록으로</a><a href={`#/${nextProject.id}`}>{nextProject.name} 살펴보기</a></div>
  </main>;
}
