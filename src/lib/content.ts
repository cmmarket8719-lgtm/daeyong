// 홈페이지 본문 데이터.
// 출처: 2026 오피스디포 B2B 회사소개서, 오피스디포 소개 및 B2B 제안서(2024), MRO 도입 기안 보고서, 2026.10 MRO 도입 제안서,
//       김대용 네이버 블로그(blog.naver.com/dyoffice82). 수치가 바뀌면 이 파일만 고치면 됩니다.

export const heroStats = [
  { value: "약 1,830", unit: "여억 원", label: "연 매출 · 업계 1위" },
  { value: "5,000", unit: "곳 이상", label: "B2B몰 이용 기업" },
  { value: "약 8만", unit: "여 종", label: "취급 상품" },
  { value: "약 99.5", unit: "%", label: "출하 성공률" },
] as const;

export const statsNote = "B2B 이용 기업 수는 오피스디포 공식 홈페이지, ‘약’이 붙은 수치는 2026 회사소개서 기준";

/* ───────── 회사 소개 ───────── */

export const companyFacts = [
  { k: "회사명", v: "㈜오피스디포코리아" },
  { k: "설립", v: "1998년" },
  { k: "본사", v: "서울 강남구 언주로 711 건설회관" },
  { k: "매출액", v: "약 1,830여억 원 (2024년 결산)" },
  { k: "전국 매장", v: "188개 (직영 22 · 가맹 166, 2024년 2월)" },
  { k: "B2B 고객", v: "5,000곳 이상 · MRO 운영 24년 (2002년~)" },
] as const;

export const businessAreas = [
  { title: "법인사업", desc: "기업 전용몰 구축과 전담 영업사원 배정. 소모품·판촉물·구매대행까지 토탈 구매 솔루션." },
  { title: "직영사업", desc: "서울·경기·부산 업계 최다 22개 직영점. 긴급 배송과 카피센터 서비스의 거점." },
  { title: "가맹사업", desc: "전국 166개 가맹점 네트워크와 사무용품 도매(홀세일) 비즈니스 운영." },
  { title: "플랫폼운영", desc: "B2C·모바일 쇼핑몰과 쿠팡·11번가 등 오픈마켓 운영." },
] as const;

export const history = [
  { year: "1998", text: "㈜베스트오피스 법인 설립" },
  { year: "2000", text: "물류센터 설립 · 직영매장 1호점(용산) 개점" },
  { year: "2002", text: "법인 고객 전문 MRO 사이트 오픈" },
  { year: "2007", text: "오피스디포 코리아로 브랜드명 전환" },
  { year: "2008", text: "ISO 9001 · ISO 14001 인증 획득" },
  { year: "2019", text: "오피스웨이 합병" },
  { year: "2020", text: "업계 최초 편의점 숍인숍 도입 (이마트24 제휴)" },
  { year: "2022", text: "주주 및 대표이사 변경" },
  { year: "2026", text: "대한민국 퍼스트브랜드 대상 9년 연속 수상" },
] as const;

export const awards = [
  { year: "2012", title: "한국 소비자 만족 지수 1위", sub: "2년 연속 수상 (2011, 2012)" },
  { year: "2014", title: "한국 프랜차이즈 대상", sub: "산업통상자원부 표창" },
  { year: "2016", title: "대한민국 굿컴퍼니", sub: "머니투데이 선정 대상" },
  { year: "2017", title: "Korea Top Brand Awards", sub: "고객감동브랜드 대상" },
  { year: "2013~", title: "매일경제 100대 프랜차이즈", sub: "매년 연속 선정" },
  { year: "2018~", title: "대한민국 퍼스트브랜드 대상", sub: "문구사무용품전문점 부문 9년 연속" },
] as const;

export const finance = {
  note: "단위: 백만원 · 신용정보 회사 크레탑 확인 기준",
  rows: [
    { year: "2021", assets: 40628, debts: 35383, ratio: 115 },
    { year: "2022", assets: 51257, debts: 41234, ratio: 124 },
    { year: "2023", assets: 61538, debts: 45844, ratio: 134 },
    { year: "2024", assets: 49677, debts: 46905, ratio: 106 },
  ],
} as const;

/* ───────── 공식몰 vs MRO몰 ───────── */

export const mallCompare = [
  { item: "가격", official: "누구에게나 같은 판매가", mro: "기업 할인가 + 주요 품목 연 단위 견적가" },
  { item: "구매 관리", official: "개인 구매 · 내역 분산", mro: "부서·직원 계정, 승인, 예산 관리" },
  { item: "결제", official: "건별 카드 결제", mro: "법인카드 간편결제 또는 월 후불 정산" },
  { item: "증빙", official: "건별 영수증 취합", mro: "부서·ID별 세금계산서와 정산 엑셀" },
  { item: "담당자", official: "일반 고객센터", mro: "전담 영업·정산 담당자 1:1 응대" },
] as const;

export const mroBenefits = [
  { n: "01", title: "기업 전용 할인가", desc: "공식몰 판매가가 아닌 기업 계약 단가로 구매합니다. 구매량 상위 품목은 연 단위로 다시 비교견적합니다." },
  { n: "02", title: "복사용지 특별가", desc: "가장 많이 쓰는 복사용지와 정기·대량 품목은 별도 단가를 상시 협의합니다." },
  { n: "03", title: "전담 담당자 1:1", desc: "주문·정산·반품 문의를 전담 영업·정산 담당자가 직접 챙깁니다. 고객센터에서 순서를 기다리지 않아요." },
  { n: "04", title: "구축·운영 무료", desc: "전용몰 구축과 운영에 비용이 들지 않고, 위약 조항도 없습니다." },
] as const;

/* ───────── MRO몰 기능 ───────── */

export type Feature = {
  id: string;
  tag: string;
  title: string;
  desc: string;
  points: string[];
  link?: { label: string; href: string };
};

export const features: Feature[] = [
  {
    id: "approval",
    tag: "구매 승인",
    title: "직원이 담고, 관리자가 승인합니다",
    desc: "구매 요청 시 사유를 적고, 승인권자가 확인한 뒤에만 발주됩니다. 기존 그룹웨어 결재선 그대로 옮길 수 있습니다.",
    points: ["1차~9차까지 승인자 지정", "승인 요청 시 승인자에게 이메일 자동 발송", "승인메모로 구매 사유 확인 후 승인·반려"],
  },
  {
    id: "budget",
    tag: "예산 관리",
    title: "부서별 예산 안에서만 주문됩니다",
    desc: "월·분기·연 단위로 부서와 직원에게 예산을 부여합니다. 예산을 넘으면 주문이 막히고, 관리팀 허가 후에만 추가 주문할 수 있습니다.",
    points: ["부서·회원별 월/분기/연 예산 부여", "잔여 예산 실시간 확인", "미사용 예산 소멸 또는 이월 설정"],
    link: { label: "예산관리 기능 자세히 보기", href: "https://blog.naver.com/dyoffice82/223898364311" },
  },
  {
    id: "account",
    tag: "계정 관리",
    title: "부서·직원 계정을 직접 관리합니다",
    desc: "인사 개편이나 부서 이동이 생겨도 관리자 화면에서 바로 바꿉니다. 사업자등록만으로 아이디 하나부터 시작할 수 있습니다.",
    points: ["부서별 ID 생성·삭제, 비밀번호 리셋", "부서 추가·삭제와 승인자 변경", "사무용품·전산용품 등 계정별 장바구니 분리"],
  },
  {
    id: "settle",
    tag: "정산·증빙",
    title: "월 1회 정산, 엑셀 한 번에 끝",
    desc: "‘배송완료’ 기준으로 정산 데이터가 만들어집니다. 구매처마다 내역을 찾고 영수증을 모으던 지출 품의가 간단해집니다.",
    points: ["기간·회원·부서별 주문 내역 엑셀 다운로드", "부서·ID별 세금계산서 합산/개별 발행", "당월 사용분 익월 원하는 날짜에 결제"],
  },
  {
    id: "pay",
    tag: "간편 결제",
    title: "법인카드 간편결제와 후불 중 선택",
    desc: "공인인증서 없이 이름·이메일·휴대폰·카드 정보만으로 결제합니다. 현장·지사 구매자는 삼성페이를 포함한 카드 결제도 가능합니다.",
    points: ["법인카드 선불 간편결제", "월 후불 정산", "KG이니시스 카드 결제 지원"],
  },
  {
    id: "agency",
    tag: "구매대행",
    title: "몰에 없는 상품도 오피스디포로",
    desc: "쿠팡·네이버에서 사던 상품도 링크만 보내면 오피스디포가 대신 구매해 같은 정산에 넣어 드립니다. 법인카드 개별 사용이 줄어듭니다.",
    points: ["외부 쇼핑몰 상품 구매대행", "MRO몰 미등록 상품 등록 요청", "모든 구매를 한 곳의 내역으로"],
  },
  {
    id: "print",
    tag: "명함·인쇄",
    title: "명함과 도장도 몰에서 신청",
    desc: "회사 명함 템플릿을 등록해 두면 직원이 몰에서 신청하고, 승인 후 3일 안팎으로 받아 봅니다. 도장·고무인도 같은 방식입니다.",
    points: ["부서·브랜드별 명함 템플릿 등록", "신청 → 승인(+1) → 제작(+2) → 배송", "도장·고무인·인쇄물 주문 제작"],
    link: { label: "명함 신청 방법 보기", href: "https://blog.naver.com/dyoffice82/223487083478" },
  },
  {
    id: "custom",
    tag: "커스터마이징",
    title: "우리 회사 쇼핑몰처럼 꾸며 드립니다",
    desc: "전용 URL과 회사 맞춤 메인 화면, 자주 사는 품목 코너를 구성합니다. 30일 이내 구축하며, 오래된 MRO몰 리모델링도 가능합니다.",
    points: ["전용 도메인·맞춤 배너와 카테고리", "본사·지점별 노출 품목 분리 운영", "고객사 시스템 연동 개발"],
    link: { label: "MRO몰 리모델링 사례 보기", href: "https://blog.naver.com/dyoffice82/223493132163" },
  },
];

export const approvalFlow = [
  { step: "직원 주문", sub: "부서 계정으로 신청" },
  { step: "1차 승인", sub: "부서장 · 필요성·수량 검토" },
  { step: "2차 승인", sub: "총무팀 · 예산·품목 확인" },
  { step: "오피스디포 출고", sub: "승인 완료 건 익일 납품" },
] as const;

export const mallBuildSteps = ["상담 & 컨설팅", "시스템 구축", "쇼핑몰 개설", "주문 & 배송", "관리 & 리뷰"] as const;

/* ───────── 비교견적 ───────── */

export const priceCompare = {
  title: "일반 쇼핑몰 구매가 vs 오피스디포 MRO 제안가",
  basis: "2026년 10월 실제 제안 견적 · VAT·배송비 포함 · 같은 브랜드·규격·구매단위 기준 (브랜드명 비공개)",
  note: "온라인 구매가와 MRO 제안가 모두 같은 브랜드·같은 규격 제품으로 비교했으며, 브랜드명은 공개하지 않습니다. 품목별 비교이며 전체 구매금액의 절감률을 보장하는 수치가 아닙니다. 할인율은 품목과 구매량에 따라 다릅니다.",
  rows: [
    // mroText가 있으면 정확한 금액 대신 이 문구를 보여 줍니다 (절감률 계산은 mro 값 사용)
    { cat: "복사용지", name: "A4 복사용지 75g", unit: "2,500매", now: 30000, mro: 19800, mroText: "약 2만원 미만대" },
    { cat: "복사용지", name: "A4 복사용지 85g", unit: "2,500매", now: 31000, mro: 21800, mroText: "약 2만원 초반대" },
    { cat: "생수", name: "무라벨 생수 330mL", unit: "20병", now: 10300, mro: 4900 },
    { cat: "종이컵", name: "무지 종이컵 6.5oz", unit: "1,000개", now: 14500, mro: 9900 },
    { cat: "건전지", name: "알카라인 건전지 AA·AAA", unit: "각 2개", now: 940, mro: 640 },
    { cat: "화장지", name: "3겹 화장지 30m", unit: "30롤", now: 16500, mro: 11900 },
    { cat: "화장지", name: "3겹 화장지 25m", unit: "30롤", now: 16200, mro: 13900 },
    { cat: "물티슈", name: "캡형 물티슈", unit: "100매", now: 1000, mro: 890 },
  ],
} as const;

export const quoteSteps = [
  { title: "기본 정보 파악", desc: "인원, 사업장, 주요 구매 품목과 현재 구매처를 여쭙니다." },
  { title: "구매 내역 전달", desc: "최근 구매 내역(거래명세서·엑셀·장바구니 캡처)을 보내 주세요." },
  { title: "비교견적 작성", desc: "동일 상품·동일 규격으로 현재가와 제안가를 비교합니다." },
  { title: "검토·보고 지원", desc: "내부 보고용 도입 기안·제안서까지 함께 준비해 드립니다." },
] as const;

/* ───────── 도입 사례 (블로그) ───────── */

export type CaseItem = {
  region: string;
  industry: string;
  size: string;
  before: string;
  pains: string[];
  result: string;
  highlight?: string;
  href?: string;
};

export const cases: CaseItem[] = [
  {
    region: "서울 용산",
    industry: "IT기업",
    size: "월 구매 약 100만원",
    before: "쿠팡·네이버 등 온라인마켓에서 복사용지·사무용품·탕비용품 구매",
    pains: ["더 저렴한 단가 필요", "편리한 구매 시스템 요구"],
    result: "구매 리스트 기준 비교견적 결과 쿠팡 대비 17% 저렴, 월 125,650원 차이",
    highlight: "-17%",
    href: "https://blog.naver.com/dyoffice82/223493414889",
  },
  {
    region: "경기 남양주",
    industry: "제조사 (A사)",
    size: "임직원 150명 · 연 2,500만원",
    before: "타 사무용품사 일반몰에 회원가입만 해 할인율 0%로 구매",
    pains: ["모든 배송 건에 배송비 부과", "총무부서가 전 부서 주문을 취합", "본사·생산공장·물류센터 분산"],
    result: "기업 할인가와 부서별 계정으로 총무팀 취합 업무 축소",
    highlight: "할인 0% → 기업가",
    href: "https://blog.naver.com/dyoffice82/223489387390",
  },
  {
    region: "인천",
    industry: "제조·도매유통사 (B사)",
    size: "임직원 200명 · 연 약 3,000만원",
    before: "타사 MRO 이용 중, 기타 품목은 승인 후 쿠팡 구매",
    pains: ["구매 시스템이 단순하고 느림", "상품 상세정보 부족", "배송이 느리고 가격이 비쌈"],
    result: "본사·서울사무소·연구소·제주공장을 묶는 전사 통합구매 시스템 구축",
    highlight: "4개 사업장 통합",
    href: "https://blog.naver.com/dyoffice82/224182902317",
  },
  {
    region: "서울 용산",
    industry: "소프트웨어 개발사 (D사)",
    size: "임직원 30여 명",
    before: "인근 문구점과 쿠팡을 함께 이용",
    pains: ["직원별 무분별한 구매", "월말 정산·지출 품의의 어려움", "총지출 통계 부재"],
    result: "사업자등록만으로 개설. 아이디 하나로 총무팀이 구매해 본사·용인 사업장에 각각 배송",
    highlight: "ID 1개로 시작",
    href: "https://blog.naver.com/dyoffice82/224196990554",
  },
  {
    region: "서울 서초",
    industry: "IT 중견기업 (E사)",
    size: "임직원 약 150명",
    before: "복사용지·사무용품을 인터넷으로 구매",
    pains: ["부서별 주문을 총무팀이 일일이 취합", "한곳에서 받아 부서별로 재분배"],
    result: "부서별 계정과 승인 기능으로 각 부서가 직접 주문하고 총무팀은 승인만",
    href: "https://blog.naver.com/dyoffice82/223329216749",
  },
  {
    region: "서울 여의도",
    industry: "IT서비스 그룹사 본사",
    size: "8개 부서 시범 운영",
    before: "일반 쇼핑몰·쿠팡 등 3곳에서 분산 구매",
    pains: ["구매처별 내역 취합과 결제 대사", "쿠팡 구매 내역을 다시 찾아 품의에 첨부", "구매 전 예산 통제 불가"],
    result: "2단계 승인(부서장·총무팀)과 부서당 분기 예산으로 3개월 시범 운영 후 계열사 확대 검토",
    highlight: "2단계 승인",
    href: "https://blog.naver.com/dyoffice82/224451279077",
  },
];

/* ───────── 상품 ───────── */

export const categories = [
  { name: "산업·MRO 자재", count: 32439 },
  { name: "사무용품", count: 9288 },
  { name: "생활·미용위생", count: 8638 },
  { name: "디자인문구·학용품", count: 5046 },
  { name: "디지털·PC", count: 4580 },
  { name: "파일·바인더", count: 4077 },
  { name: "식음료", count: 3770 },
  { name: "가전", count: 2200 },
  { name: "판촉용품", count: 1956 },
  { name: "사무기기", count: 1654 },
  { name: "잉크·토너", count: 1562 },
  { name: "금고·사무용가구", count: 885 },
  { name: "복사용지·지류", count: 369 },
] as const;

export const extraServices = ["제작물", "판촉물", "사무용 가구", "꽃배달", "도장·고무인", "출력·제본", "렌탈", "명절 선물세트", "웰컴키트"] as const;

export const buyingPower = [
  "문구·사무용품 업계 최고 매입량",
  "약 600여 개 협력사, 주요 상품은 제조사 직거래",
  "대금 100% 현금 결제 · 지급일 100% 준수",
  "단종 감지 시 재고를 먼저 확보해 가격 유지",
] as const;

export const welcomeKits = [
  { name: "심플 S1", price: "1만원대", desc: "가성비 기본 구성" },
  { name: "심플 S2", price: "2만원대", desc: "텀블러·무선충전패드" },
  { name: "실속형", price: "3만원대", desc: "가장 많이 찾는 구성" },
  { name: "베이직 C", price: "4만원대", desc: "양산·무선충전기 포함" },
  { name: "프리미엄", price: "5만원대", desc: "고급 텀블러·칫솔살균기" },
] as const;

/* ───────── 물류·배송 ───────── */

export const logisticsStats = [
  { value: "약 3,900", unit: "여 평", label: "물류센터 규모" },
  { value: "약 60", unit: "여 대", label: "자체 배송 차량" },
  { value: "약 200", unit: "여억 원", label: "상시 보유 재고" },
  { value: "약 0.1", unit: "% 이하", label: "오출하율" },
  { value: "약 99.5", unit: "%", label: "출하 성공률" },
  { value: "약 30만", unit: "여 라인", label: "월평균 발주" },
] as const;

export const automation = [
  { name: "DPS", full: "Digital Picking System", desc: "매대 번호에 피킹 위치·수량을 표시해 작업 오류 방지" },
  { name: "WMS", full: "Warehouse Management System", desc: "실시간 전산 재고 조회, 6개월 판매 예측으로 2개월분 재고 보유" },
  { name: "메자닌 랙", full: "Mezzanine Rack", desc: "재고 확보 최적화 매대로 약 200여억 원어치 재고 보관" },
  { name: "오토 컨베이어", full: "Auto Conveyor", desc: "피킹·패킹 시간을 줄여 당일 출고 처리 속도 향상" },
] as const;

export const deliveryZones = [
  { area: "서울·경기·부산", sub: "직배송 (일부 지역 제외)", cut: "16:00", when: "주문일 +1일" },
  { area: "그 외 전국", sub: "CJ대한통운 택배", cut: "12:00", when: "주문일 +1일" },
  { area: "도서·산간", sub: "CJ대한통운 택배", cut: "12:00", when: "주문일 +3~4일" },
] as const;

export const emergency = [
  "본사 영업 담당자 긴급 배송 지원",
  "인근 직영점 인원 긴급 투입",
  "상시 대기 배송 차량 긴급 투입",
  "퀵 서비스 긴급 배송",
] as const;

/* ───────── 품질·고객지원 ───────── */

export const qualitySteps = [
  { step: "1차 검수", where: "납품업체 입고 전 사전 검수" },
  { step: "2차 검수", where: "본사 물류센터 입고 시 검수" },
  { step: "3차 검수", where: "본사 물류센터 출하 시 검수" },
] as const;

export const qualityItems = [
  { title: "납품업체 관리", desc: "불량 납품 시 1차 서면경고 → 2차 패널티 → 3차 계약 해지" },
  { title: "외부 업체 감사", desc: "약 20여 곳 제조사 대상 품질·환경·법률 준수 감사" },
  { title: "ISO 9001 · 14001", desc: "품질·환경 경영시스템 인증 보유" },
  { title: "유통기한 관리", desc: "커피·차, 잉크·토너는 입고와 출하 때 유효기간 확인" },
  { title: "파손 방지 포장", desc: "6종 규격 박스, 에어쿠션 랩핑과 에어백 완충재 보강" },
  { title: "재고관리반", desc: "평균 7년 경력 전문 인력이 SCM으로 계약 상품 2개월분 재고 유지" },
] as const;

export const supportItems = [
  { title: "자동 호분배 · 콜백", desc: "상담 대기를 줄이고, 통화 중일 땐 콜백으로 다시 연락드립니다." },
  { title: "A/S·반품 전담 파트", desc: "업계 유일 별도 운영. 접수 후 5일 이내 100% 정상 상품으로 교환합니다." },
  { title: "반품 비용 당사 부담", desc: "고객 귀책이 아니면 반품을 100% 수용하고 비용은 오피스디포가 부담합니다." },
  { title: "클레임 재발 방지", desc: "같은 상품 품질 클레임 3회 시 판매 중지, 가격 클레임은 시장 조사 후 즉시 반영합니다." },
] as const;

/* ───────── 직영점 ───────── */

export const stores = [
  { region: "서울 강남·서초", list: ["서초점", "신사논현점", "강남국기원점", "건설회관점", "삼성점", "선릉역점", "역삼점"] },
  { region: "서울 도심·서부", list: ["시청역점", "남대문점", "종로구청점", "청계천점", "상암DMC점"] },
  { region: "서울 여의도·서남", list: ["여의도점", "동여의도점", "구로점", "서울대점"] },
  { region: "경기·부산", list: ["과천지식센터점", "분당점", "부산점"] },
] as const;

export const copyCenter = [
  "복사·인쇄",
  "배너·현수막",
  "대형 출력",
  "명함·봉투",
  "스티커·서식",
  "판촉물 제작",
  "무선·와이어 제본",
  "코팅",
] as const;

/* ───────── 거래 절차 ───────── */

export const steps = [
  { title: "문의", desc: "전화·문자·이메일·견적 폼 어느 것이든 편하게 남겨 주세요." },
  { title: "1:1 상담", desc: "상품·가격·배송·결제 조건을 전담 담당자가 설명드립니다." },
  { title: "제안서·방문", desc: "1차 제안서를 보내 드리고, 원하시면 직접 방문해 협의합니다." },
  { title: "비교견적", desc: "현재 구매 내역과 비교한 품목별 견적서를 드립니다." },
  { title: "전용몰 개설", desc: "계정·승인·예산을 세팅하고 30일 이내 오픈합니다." },
] as const;

export const prep = [
  { title: "구매 품목 리스트", desc: "거래명세서, 엑셀, 쇼핑몰 주문내역 캡처 무엇이든 괜찮습니다." },
  { title: "월 사용량·금액", desc: "품목별 대략적인 월 수량이나 월 총 구매 금액" },
  { title: "사업장·조직", desc: "배송지 주소와 부서 수, 승인이 필요한 단계" },
] as const;

/* ───────── FAQ ───────── */

export const faqs = [
  {
    q: "전용 MRO몰을 만드는 데 비용이 드나요? 최소 주문 금액은요?",
    a: "구축과 운영 모두 무료이며 위약 조항도 없습니다. 직원 30명 규모 회사도 사업자등록만으로 아이디 하나부터 시작할 수 있습니다.",
  },
  {
    q: "구축까지 얼마나 걸리나요?",
    a: "요구사항 확인 후 30일 이내 구축합니다. 승인·예산 없이 바로 쓰는 기본 구성은 더 빨리 열 수 있습니다.",
  },
  {
    q: "쿠팡·네이버보다 정말 싼가요?",
    a: "품목마다 다릅니다. 그래서 동일 상품·동일 규격으로 비교견적을 먼저 드립니다. 실제 사례에서는 쿠팡 대비 17% 낮게 나왔고, 복사용지·생수처럼 자주 사는 품목에서 차이가 큽니다.",
  },
  {
    q: "배송은 언제, 어떻게 오나요?",
    a: "서울·경기·부산 중 직배송 지역(일부 지역 제외, 경기도는 직배송 불가 지역이 많습니다)은 16시, 그 외 지역은 12시까지 주문하면 다음 날 도착합니다. 도서·산간은 3~4일 걸리며, 배송비 조건은 상담 때 안내해 드립니다.",
  },
  {
    q: "결제와 세금계산서는 어떻게 하나요?",
    a: "법인카드 간편결제와 월 후불 정산 중 고를 수 있습니다. 후불은 당월 사용분을 익월에 정산하고, 세금계산서는 부서·ID별로 합산 또는 개별 발행합니다.",
  },
  {
    q: "몰에 없는 상품은 어떻게 사나요?",
    a: "상품 등록을 요청하시거나 구매대행 서비스를 이용하시면 됩니다. 쿠팡·네이버 상품 링크를 보내 주시면 오피스디포가 대신 구매해 같은 정산에 포함합니다.",
  },
  {
    q: "도입하려면 내부 보고자료가 필요한데요.",
    a: "비교견적표와 함께 도입 기안·제안서를 고객사 상황에 맞춰 만들어 드립니다. 시범 운영안(부서·기간·예산)까지 함께 설계합니다.",
  },
] as const;

/* ───────── 블로그 ───────── */

export const blogPosts = [
  { title: "새해 첫 출근 전에 총무팀이 챙길 사무실 체크리스트", date: "2026.12", href: "https://blog.naver.com/dyoffice82/224533585718" },
  { title: "2027 기업 다이어리, 지금 주문해도 늦지 않을까?", date: "2026.12", href: "https://blog.naver.com/dyoffice82/224526163660" },
  { title: "연말에 남은 사무용품 예산, 이렇게 쓰면 내년이 편해요", date: "2026.12", href: "https://blog.naver.com/dyoffice82/224515788233" },
  { title: "회사 사무용품 예산관리, 부서별로 새는 돈 막는 3가지 방법", date: "2026.12", href: "https://blog.naver.com/dyoffice82/224510053600" },
  { title: "기업 사무용품 구매관리, 견적부터 내부 보고자료까지", date: "2026.10", href: "https://blog.naver.com/dyoffice82/224451279077" },
  { title: "오피스디포 PB상품, 정말 비쌀까? 건전지·OPP테이프 실제 비교", date: "2026.09", href: "https://blog.naver.com/dyoffice82/224397523690" },
  { title: "[MRO 도입 사례] 인천 B 제조·도매유통사", date: "2026.02", href: "https://blog.naver.com/dyoffice82/224182902317" },
  { title: "왜 MRO를 도입해야 하는가 – 예산관리 기능", date: "2025.06", href: "https://blog.naver.com/dyoffice82/223898364311" },
  { title: "온라인에 비해 오피스디포 상품은 왜 비싸 보일까?", date: "2025.02", href: "https://blog.naver.com/dyoffice82/223770721199" },
  { title: "네이버쇼핑 vs 오피스디포 단가 비교 분석", date: "2024.07", href: "https://blog.naver.com/dyoffice82/223499784328" },
] as const;
