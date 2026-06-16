const CACHE_NAME = "studyflow-v2-cache";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json"
];

// 백그라운드 인프라 설치 및 에셋 캐싱
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// 오프라인 상태에서도 캐시 데이터 우선 서빙 (네트워크 가용성 제한 극복)
self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => {
      return res || fetch(e.request);
    })
  );
});