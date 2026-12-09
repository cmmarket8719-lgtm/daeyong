// 네이버·빙(Bing)에 "홈페이지 주소가 새로 생기거나 바뀌었다"고 바로 알리는 스크립트 (IndexNow).
// 사용법: 배포(반영)가 끝난 뒤  npm run indexnow
//   - 실제 사이트의 sitemap.xml에서 주소를 읽어 한 번에 보냅니다.
//   - 특정 주소만 보내려면:  npm run indexnow -- https://www.officedepot-b2bmro.co.kr/price
// 구글은 IndexNow를 지원하지 않으므로 구글 서치콘솔에서 "색인 생성 요청"을 따로 합니다.

const SITE = "https://www.officedepot-b2bmro.co.kr";
const KEY = "7229d316cfe7a4d3f3807fd406291860"; // public/<KEY>.txt 와 같아야 합니다
const ENDPOINTS = [
  { name: "네이버", url: "https://searchadvisor.naver.com/indexnow" },
  { name: "빙(Bing)", url: "https://www.bing.com/indexnow" },
];

async function urlsFromSitemap() {
  const res = await fetch(`${SITE}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml 읽기 실패: ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

const argUrls = process.argv.slice(2).filter((a) => a.startsWith("http"));
const urlList = argUrls.length ? argUrls : await urlsFromSitemap();

// 키 파일이 실제 사이트에 올라가 있는지 먼저 확인 (없으면 검색엔진이 거절함)
const keyRes = await fetch(`${SITE}/${KEY}.txt`);
const keyText = keyRes.ok ? (await keyRes.text()).trim() : "";
if (keyText !== KEY) {
  console.error(`키 파일이 실제 사이트에 없습니다: ${SITE}/${KEY}.txt (배포가 끝났는지 확인하세요)`);
  process.exit(1);
}

const body = JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList });
console.log(`알릴 주소 ${urlList.length}개`);
urlList.forEach((u) => console.log(`  ${u}`));

let failed = false;
for (const ep of ENDPOINTS) {
  try {
    const res = await fetch(ep.url, { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" }, body });
    const ok = res.status === 200 || res.status === 202;
    if (!ok) failed = true;
    const text = ok ? "" : ` ${(await res.text()).slice(0, 200)}`;
    console.log(`${ep.name}: ${res.status} ${ok ? "접수됨" : "실패"}${text}`);
  } catch (e) {
    failed = true;
    console.log(`${ep.name}: 연결 실패 ${e.message}`);
  }
}
process.exit(failed ? 1 : 0);
