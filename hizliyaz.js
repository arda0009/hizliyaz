/**
 * ardakaya.tr/hizliyaz — E-Spor & Monkeytype Kalitesinde Çoklu Oyunculu Hız Yazma Motoru
 * - Oyun Türleri: Süreye Karşı (30s/60s/120s), Metin Yarışı, AI 1v1, Çift PC Canlı Kapışma
 * - Zorluk Seviyeleri: Kolay, Orta, Zor, Kod Modu
 * - Çift PC Senkronizasyon: PeerJS (WebRTC P2P) + Aynı PC Testi İçin BroadcastChannel
 * - Renk Kodları: Oyuncu A = Mavi (#38BDF8) | Oyuncu B = Kırmızı (#FB7185)
 */

const TEXT_BANK = {
  kolay: [
    {
      topic: "Sabah Kahvesi & Odak",
      text: "sabah erken kalkip pencereyi actim ve temiz havayi icime cektim bugun yeni projeler uretmek icin guzel bir gun kahvemi alip masama oturdum klavye sesleri odada yankilanirken odaklanmak cok daha kolay oldu her dogru kelime hizimi biraz daha artirdi",
    },
    {
      topic: "Sahil Yürüyüşü",
      text: "deniz kenarinda yuruyus yapmak insanin zihnini dinlendirir dalgalarin sesi ve serin ruzgar dusunceleri toparlamaya yardimci olur aksam eve dondugunde yeni fikirler gelistirmek icin kendini cok daha enerjik hissedersin",
    },
    {
      topic: "Düzenli Pratik",
      text: "teknoloji her gecen gun hayatimizi kolaylastiriyor ancak onemli olan araclari dogru amacla kullanmak planli calisan bir ogrenci kisa surede buyuk mesafe kat edebilir duzenli pratik basarinin en temel anahtaridir",
    },
    {
      topic: "Gece Treni Yolculuğu",
      text: "perondan kalkan gece treni raylarin ritmik sesiyle karanlik vadilerden gecti cam kenarinda oturan yolcu defterini acip kucuk notlar aldi uzak koylerin soluk isiklari yagmur damlalariyla camda guzel bir iz birakti",
    },
    {
      topic: "Yağmurlu Kitapçı",
      text: "disarida saganak yagmur baslayinca kosedeki eski kitapciya sigindik icerisi taze kagit ve kahve kokuyordu ahsap raflarin arasinda dolasirken yillardir aradigimiz o ince romanin kapagini tesadufen fark ettik",
    },
    {
      topic: "Orman Bisiklet Parkuru",
      text: "sabah serinliginde orman yoluna ciktik cam agaclarinin golgesinde pedal cevirirken kus sesleri bize eslik etti dik yokusun sonunda karsimiza cikan gol manzarasi butun yorgunlugumuzu bir anda unutturdu",
    },
    {
      topic: "Sokak Kedisi Dostluğu",
      text: "apartmanin girisindeki sari kedi her aksam ayni basamakta beni bekler cantamdan mama kabini cikardigimda kuyrugunu sallayarak etrafimda doner yagmurlu gunlerde bile onun neşesi icimi isitmaya yeter",
    },
    {
      topic: "Eski Atari Salonu",
      text: "okul cikisinda mahalledeki kucuk salona ugrayip eski piksel oyunlari oynardik arkadaslarla sira beklerken rekor kirma heyecani hic bitmezdi bir jetonla bolum sonuna ulasmak o gunlerde buyuk bir zafer gibiydi",
    },
    {
      topic: "Mutfakta İlk Tarif",
      text: "pazar ogleden sonra mutfaga girip sifirdan ince hamur acmayi denedim un her yere dagilsa da firindan cikan sicak kokular tum ugrasa degdi ilk deneme bekledigimden daha basarili olunca yuzumde buyuk bir gulumseme belirdi",
    },
    {
      topic: "Yıldızlı Kamp Gecesi",
      text: "sehir isiklarindan uzak bir yaylada cadirimizi kurduk kamp atesinin etrafinda sicak cay icerken gokyuzu birden acildi samanyolu bulutunun altinda parlayan yildizlari izlemek zamanin nasil gectigini unutturdu",
    },
    {
      topic: "Analog Fotoğraf Makinesi",
      text: "dedemden kalan eski mekanik kamerayi temizleyip icine yeni bir rulo film taktim her kareyi cekmeden once isigi olcmek ve netligi elle ayarlamak bana sabirli olmayi yeniden ogretti",
    },
    {
      topic: "Sessiz Kütüphane Akşamı",
      text: "sinav haftasinda kutuphanenin en ust katindaki genis masaya yerlestik tek duyulan ses cevirilen sayfalar ve hafif kalem tikirtisiydi uc saatlik kesintisiz calismanin ardindan tum konular zihnimde yerine oturdu",
    },
    {
      topic: "Hafta Sonu Pazarı",
      text: "cumartesi sabahi kurulan mahalle pazarinda taze meyve ve baharat kokulari birbirine karisiyordu filemi rengarenk sebzelerle doldurup kosedeki firindan sicak ekmek alarak eve dogru yurudum",
    },
  ],
  orta: [
    {
      topic: "Yapay Zekâ Mühendisliği",
      text: "Yapay zekâ sistemleri yalnızca büyük modelleri eğitmekten ibaret değildir; temiz veri toplamak, sızıntısız ön işleme kurmak ve kullanıcıya hızlı bir arayüz sunmak mühendisliğin kalbidir.",
    },
    {
      topic: "FastAPI Mimarisi",
      text: "FastAPI ile geliştirilen modern servisler, Pydantic doğrulaması sayesinde gelen istekleri saniyeler içinde kontrol eder ve otomatik OpenAPI dokümantasyonu üretir. Doğru mimari kurulduğunda bakım maliyeti hızla düşer.",
    },
    {
      topic: "Eğitim & Üretim Yolculuğu",
      text: "Sakarya ve Ankara arasında devam eden eğitim yolculuğunda gerçek problemler çözen projeler üretmek, teorik bilgiyi pratiğe dökmenin en etkili yoludur. Her satır kod yeni bir deneyim kazandırır.",
    },
    {
      topic: "James Webb Teleskobu",
      text: "Uzayın derinliklerine kızılötesi gözlerle bakan James Webb Teleskobu, evrenin ilk yüz milyon yılındaki genç galaksilerden gelen zayıf ışığı yakalıyor. Altın kaplı altıgen aynaları mutlak sıfıra yakın sıcaklıkta çalışıyor.",
    },
    {
      topic: "Derin Okyanus Işıkları",
      text: "Güneş ışığının ulaşamadığı iki bin metre derinlikte yaşayan canlıların büyük bölümü kendi ışığını biyolüminesans kimyasıyla üretir. Bu soğuk mavi parıltı kimi zaman av çekmek, kimi zaman da tehlikeden kaçmak için kullanılır.",
    },
    {
      topic: "Mimar Sinan ve Akustik",
      text: "Süleymaniye Camii inşa edilirken kubbe etrafına yerleştirilen içi boş ses küpleri, konuşma frekanslarının duvarlarda yankılanıp boğulmasını engeller. Yüzyıllar önce yapılan bu pasif akustik hesap günümüz mühendislerini hâlâ şaşırtıyor.",
    },
    {
      topic: "Uyku ve Hafıza Pekiştirme",
      text: "Gün içinde öğrendiğimiz karmaşık bilgiler uyku sırasında hipokampustan beyin kabuğuna taşınarak kalıcı hâle gelir. Özellikle derin uyku evresini kesintiye uğratmak, ertesi gün problem çözme hızını belirgin biçimde düşürür.",
    },
    {
      topic: "Satrançta Zaman Baskısı",
      text: "Büyükustalar açılış teorisinde ilk on beş hamleyi neredeyse ezberden oynar; asıl savaş konuma özgü planlar kurulduğunda başlar. Saatte yalnızca saniyeler kaldığında ise sezgi ve desen tanıma becerisi öne çıkar.",
    },
    {
      topic: "Kahve Kavurma Kimyası",
      text: "Yeşil kahve çekirdekleri yüksek ısıya girdiğinde şeker ve amino asitler Maillard reaksiyonuna girerek yüzlerce aromatik bileşik oluşturur. Kavurma süresindeki on saniyelik fark bile fincandaki asidite ve gövdeyi tamamen değiştirir.",
    },
    {
      topic: "Bağımsız Oyun Tasarımı",
      text: "Küçük ekiplerle yapılan bağımsız oyunları unutulmaz kılan şey gerçekçi grafiklerden çok vuruş hissi ve akıcı kontrol tepkisidir. Karakter zıpladığında eklenen iki karelik esneme animasyonu bile oyunu bambaşka hissettirir.",
    },
    {
      topic: "İpek Yolu Kervansarayları",
      text: "Orta Çağ boyunca Çin'den Akdeniz'e uzanan ticaret hatlarında tüccarlar her otuz kilometrede bir taş kervansaraylarda konaklardı. Bu yapılar yalnızca güvenlik değil, farklı kültürlerden bilginin ve buluşların takas edildiği duraklardı.",
    },
    {
      topic: "Ses Mühendisliği ve Armonik",
      text: "Aynı notayı basan bir piyano ile bir kemanın kulağa tamamen farklı gelmesinin sebebi temel frekansın üzerine eklenen armonik doğuşkanlardır. Ekolayzer ayarları aslında bu frekans dengesini sahnenin karakterine göre yeniden şekillendirir.",
    },
    {
      topic: "İskenderiye Kütüphanesi",
      text: "Antik dünyanın en büyük bilgi merkezi olan İskenderiye Kütüphanesi'nde limana yanaşan her gemideki el yazmaları kopyalanır ve raflara eklenirdi. Arşimet ve Eratosthenes gibi bilginler dünyanın çevresini bu arşivlerde hesapladı.",
    },
  ],
  zor: [
    {
      topic: "PriceLens Z-Skor Analizi",
      text: "2026 yılı itibarıyla PriceLens motoru, %98,4 doğruluk ve 128GB vs 256GB çakışma korumasıyla 14.500+ ilanı 0,42 saniyede kümeledi! Z-Skoru < -1,50 olduğunda 'Gerçek Fırsat' etiketi üretilir.",
    },
    {
      topic: "ML Veri Sızıntısı Uyarısı",
      text: "Dikkat: StandardScaler().fit_transform(X) işlemini train_test_split() öncesinde uygularsanız, test seti istatistikleri eğitime sızar (Data Leakage); sonuç sahte %100 başarı olur!",
    },
    {
      topic: "API Hız Sınırı & Backoff",
      text: "HTTP 429 (Too Many Requests) hatasıyla karşılaşıldığında üstel geri çekilme (exponential backoff: 1s, 2s, 4s, 8s) uygulamak, API limitlerini aşmadan güvenli veri akışı sağlar.",
    },
    {
      topic: "Voyager 1 Yıldızlararası Görev",
      text: "5 Eylül 1977'de fırlatılan Voyager 1, bugün Dünya'dan 24,5 milyar km uzaklıkta (~22,7 ışık saati) ilerliyor; 45+ yıllık plütonyum jeneratörü hâlâ 220W civarı güçle 160 bit/sn telemetri yolluyor.",
    },
    {
      topic: "CRISPR-Cas9 Gen Düzenleme",
      text: "CRISPR-Cas9 kompleksi, 20 nükleotidlik rehber RNA (gRNA) eşleşmesini bulduğunda DNA çift sarmalında PAM dizisi (5'-NGG-3') bitişiğinde kesim yapar; hedef dışı mutasyon riski < %0,5 düzeyine indirgenebilir.",
    },
    {
      topic: "Kriptografi & Bcrypt Tuzlama",
      text: "Parola hash'lemede salt uzunluğu 16 byte (128-bit) tutulmazsa gökkuşağı tabloları saniyede 10^9 deneme yapabilir; bcrypt cost=12 ayarı her doğrulamayı ~250ms kılarak kaba kuvvet saldırısını kilitler.",
    },
    {
      topic: "CERN Büyük Hadron Çarpıştırıcısı",
      text: "27 km çevreli süperiletken halkada -271,3°C sıcaklıkta tutulan 1.232 dipol mıknatıs, proton demetlerini ışık hızının %99,9999991'ine çıkarıp 13,6 TeV enerjiyle saniyede 40 milyon kez çarpıştırır.",
    },
    {
      topic: "Formula 1 Telemetri & G-Kuvveti",
      text: "Monza düzlüğünde 342 km/s hıza ulaşan bir F1 aracı, 1. virajda 110 metrede 5,4G yavaşlama üretir; 1.200°C'ye çıkan karbon fren diskleri ve 300+ sensör 400 Hz frekansla pit duvarına veri akıtır.",
    },
    {
      topic: "Mariana Çukuru Hidrostatik Basınç",
      text: "Challenger Deep tabanında (10.984 m derinlik) su sütununun oluşturduğu basınç 1.086 bar'a ulaşır; bu değer deniz seviyesindeki 1 atm atmosfer basıncının 1.072 katından fazladır!",
    },
    {
      topic: "Bileşik Getiri vs Enflasyon",
      text: "Nominal yıllık %24 getiri sağlayan bir portföy, %18 enflasyon ortamında reel olarak yalnızca [(1,24 / 1,18) - 1] = %5,08 büyür; net alım gücünü görmek için logaritmik deflatör şarttır.",
    },
    {
      topic: "Kuantum Hata Düzeltme Eşiği",
      text: "Yüzey kodu (Surface Code) mimarisinde fiziksel kübit kapı hatası %0,1'in altına çekilmediği sürece, 1 mantıksal kübit (logical qubit) için 1.000+ fiziksel kübit gerekebilir; T1 koherans süresi kritiktir.",
    },
    {
      topic: "Nöroplastisite ve Miyelinleşme",
      text: "Zorlayıcı bir motor beceri 10+ gün boyunca bilinçli tekrar edildiğinde oligodendrositler akson çevresindeki miyelin kılıfını kalınlaştırır; sinaptik iletim hızı 2 m/s'den 120 m/s'ye kadar fırlayabilir.",
    },
  ],
  kod: [
    {
      topic: "FastAPI + Scikit-learn Pipeline",
      text: "from fastapi import FastAPI app = FastAPI() @app.get('/health') def health(): return {'status': 'ok', 'wpm': 95} pipe = Pipeline([('sc', StandardScaler()), ('rf', RandomForestClassifier())])",
    },
    {
      topic: "JavaScript Filter & Git Flow",
      text: "const match = scores.filter(x => x.wpm >= 60).map(u => ({ name: u.id, net: u.ok - u.err })); git commit -m 'feat: add multiplayer typing arena' && git push origin main",
    },
    {
      topic: "Pandas & Train/Test Split",
      text: "import pandas as pd df = pd.read_csv('data.csv', encoding='utf-8-sig') X_train, X_test = train_test_split(df, test_size=0.2, random_state=42)",
    },
    {
      topic: "Python Asyncio HTTPX Gather",
      text: "async def fetch_all(urls): async with httpx.AsyncClient(timeout=8.0) as client: tasks = [client.get(u) for u in urls] return await asyncio.gather(*tasks, return_exceptions=True)",
    },
    {
      topic: "SQL Window Rank Sorgusu",
      text: "SELECT user_id, wpm, DENSE_RANK() OVER (PARTITION BY mode ORDER BY wpm DESC) AS rank_no FROM match_logs WHERE accuracy >= 95.0 ORDER BY created_at DESC LIMIT 20;",
    },
    {
      topic: "Pytest Fixture & TestClient",
      text: "@pytest.fixture def api(): with TestClient(app) as c: yield c def test_match_score(api): res = api.post('/match', json={'title': 'RTX 4060 8GB'}); assert res.status_code == 200",
    },
    {
      topic: "React Debounce Custom Hook",
      text: "useEffect(() => { const id = setTimeout(() => setQuery(raw.trim()), 240); return () => clearTimeout(id); }, [raw]); const rows = useMemo(() => filterItems(data, query), [data, query]);",
    },
    {
      topic: "Docker Multi-Stage Build",
      text: "FROM python:3.12-slim AS runner WORKDIR /app COPY --from=builder /wheels /wheels RUN pip install --no-cache /wheels/* && rm -rf /wheels CMD [\"uvicorn\", \"main:app\", \"--host\", \"0.0.0.0\"]",
    },
    {
      topic: "TypeScript Generic TTL Cache",
      text: "class TtlCache<T> { private map = new Map<string, { val: T; exp: number }>(); get(k: string): T | null { const hit = this.map.get(k); return hit && hit.exp > Date.now() ? hit.val : null; } }",
    },
    {
      topic: "WebRTC PeerJS DataChannel",
      text: "const conn = peer.connect(roomId, { reliable: true }); conn.on('open', () => conn.send({ type: 'start_match', seed: Date.now(), words: pack })); conn.on('data', handleRemoteState);",
    },
    {
      topic: "Python Regex Log Parser",
      text: "PAT = re.compile(r'^(?P<ip>\\S+) .* \"(?P<method>GET|POST) (?P<path>\\S+)\" (?P<code>\\d{3})') hits = [m.groupdict() for line in logs if (m := PAT.match(line)) and m['code'] == '500']",
    },
    {
      topic: "TF-IDF Cosine Retrieval",
      text: "vec = TfidfVectorizer(ngram_range=(3, 5), analyzer='char_wb') mat = vec.fit_transform(titles) sims = cosine_similarity(mat[0:1], mat[1:]).flatten() best_idx = int(sims.argmax())",
    },
  ],
};

const RECENT_PICK_IDX = { kolay: [], orta: [], zor: [], kod: [] };
let currentTopic = "";

const DIFF_MULTIPLIER = { kolay: 1.0, orta: 1.25, zor: 1.55, kod: 1.7 };
const AI_WPM_PRESETS = { kolay: 34, orta: 56, zor: 82, kod: 65 };
const HIGHSCORE_KEY = "ardakaya_hizliyaz_scores_v1";

const MODE_LABELS = {
  timed: "Süreye Karşı",
  sprint: "Metin Yarışı",
  race: "Metin Yarışı",
  ai: "AI 1v1",
  duel: "Çift PC",
};

const DIFF_LABELS = {
  kolay: "Kolay",
  orta: "Orta",
  zor: "Zor",
  kod: "Kod Modu",
};

const RING_CIRCUMFERENCE = 94.25;

let gameMode = "timed"; // "timed" | "sprint" | "ai" | "duel"
let difficulty = "orta"; // "kolay" | "orta" | "zor" | "kod"
let timeLimit = 60;

let words = [];
let myRole = "A"; // "A" (Mavi) | "B" (Kırmızı)
let isStarted = false;
let isFinished = false;
let startTs = 0;
let timerInterval = null;
let aiInterval = null;
let remainingSec = 60;
let lastScoreShown = 0;
let totalTypedChars = 0;
let wpmHistory = [];
let tabArmedUntil = 0;

// İki Oyuncunun Canlı Durumu
let stateA = { idx: 0, ok: 0, err: 0, wpm: 0, acc: 100, done: false };
let stateB = { idx: 0, ok: 0, err: 0, wpm: 0, acc: 100, done: false };
let wordResults = []; // "ok" | "err" | null
let combo = 0;
let maxCombo = 0;

// Çoklu Oyuncu Bağlantısı (PeerJS WebRTC + sync.php Sunucu Rölesi + BroadcastChannel)
let peer = null;
let conn = null;
let roomCode = "";
let bc = null;
let phpRelayAvailable = true;
let phpPollTimer = null;
let appliedMatchVersion = 0;
let currentMatchVersion = 1;
let peerRetryCount = 0;
let peerRetryTimer = null;

const PEER_OPTIONS = {
  debug: 1,
  config: {
    iceServers: [
      { urls: "stun:stun.l.google.com:19302" },
      { urls: "stun:stun1.l.google.com:19302" },
      { urls: "stun:stun2.l.google.com:19302" },
      { urls: "stun:global.stun.twilio.com:3478" },
    ],
  },
};

function normalizeRoomCode(raw) {
  let code = String(raw || "").toUpperCase().replace(/\s+/g, "").trim();
  if (/^\d{3,5}$/.test(code)) code = `ARDA-${code}`;
  return code;
}

const el = (id) => document.getElementById(id);

/* ==========================================================================
   GPU Dostu Canvas Parçacık & Konfeti Motoru
   ========================================================================== */
const fxParticles = [];
let fxRafId = null;

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

function resizeFxCanvas() {
  const canvas = el("hz-fx-canvas");
  if (!canvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  const ctx = canvas.getContext("2d");
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function spawnParticles(x, y, count, colors, speed = 3.5, isConfetti = false) {
  if (prefersReducedMotion()) return;
  for (let i = 0; i < count; i++) {
    const angle = isConfetti ? -Math.PI / 2 + (Math.random() - 0.5) * 1.9 : Math.random() * Math.PI * 2;
    const vel = (isConfetti ? 4.5 : 1.8) + Math.random() * speed;
    fxParticles.push({
      x,
      y,
      vx: Math.cos(angle) * vel,
      vy: Math.sin(angle) * vel - (isConfetti ? 2.8 : 0.8),
      size: isConfetti ? 5 + Math.random() * 5 : 2.2 + Math.random() * 2.4,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      decay: isConfetti ? 0.011 + Math.random() * 0.008 : 0.036 + Math.random() * 0.025,
      gravity: isConfetti ? 0.16 : 0.08,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.2,
      isConfetti,
    });
  }
  if (!fxRafId) fxRafId = requestAnimationFrame(tickFxCanvas);
}

function tickFxCanvas() {
  const canvas = el("hz-fx-canvas");
  if (!canvas) {
    fxRafId = null;
    return;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    fxRafId = null;
    return;
  }

  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  for (let i = fxParticles.length - 1; i >= 0; i--) {
    const p = fxParticles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.rot += p.vRot;
    p.alpha -= p.decay;

    if (p.alpha <= 0) {
      fxParticles.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.fillStyle = p.color;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    if (p.isConfetti) {
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  if (fxParticles.length > 0) {
    fxRafId = requestAnimationFrame(tickFxCanvas);
  } else {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    fxRafId = null;
  }
}

function burstWordSparks(wordIdx, isCorrect) {
  const targetEl = document.getElementById(`w-${wordIdx}`);
  if (!targetEl) return;
  const rect = targetEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const palette = isCorrect
    ? combo >= 5
      ? ["#fbbf24", "#2dd4bf", "#38bdf8"]
      : myRole === "A"
        ? ["#38bdf8", "#2dd4bf", "#7dd3fc"]
        : ["#fb7185", "#fbbf24", "#fda4af"]
    : ["#f87171", "#fb7185"];
  spawnParticles(cx, cy, isCorrect ? (combo >= 5 ? 12 : 7) : 6, palette, 2.8, false);
}

function burstCelebrationConfetti() {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight * 0.36;
  const palette = ["#2dd4bf", "#38bdf8", "#fbbf24", "#fb7185", "#a78bfa"];
  spawnParticles(cx - 120, cy, 34, palette, 6.2, true);
  spawnParticles(cx + 120, cy, 34, palette, 6.2, true);
}

/* ==========================================================================
   Metin Seçimi & Yükleme
   ========================================================================== */
function pickEntry(diff) {
  const bank = TEXT_BANK[diff] || TEXT_BANK.orta;
  const recent = RECENT_PICK_IDX[diff] || (RECENT_PICK_IDX[diff] = []);
  let candidates = bank.map((_, i) => i).filter((i) => !recent.includes(i));
  if (!candidates.length) {
    const last = recent[recent.length - 1];
    recent.length = 0;
    candidates = bank.map((_, i) => i).filter((i) => bank.length <= 1 || i !== last);
  }
  const idx = candidates[Math.floor(Math.random() * candidates.length)];
  recent.push(idx);
  const raw = bank[idx];
  return typeof raw === "string" ? { topic: DIFF_LABELS[diff] || "Metin", text: raw } : raw;
}

function pickText(diff, extraJoin = false, updateTopic = true) {
  const first = pickEntry(diff);
  if (updateTopic) {
    currentTopic = first.topic;
    const topicEl = el("hz-topic-badge");
    if (topicEl) topicEl.textContent = `Konu: ${currentTopic}`;
  }
  if (!extraJoin) return first.text.split(/\s+/);
  const second = pickEntry(diff);
  return (first.text + " " + second.text).split(/\s+/);
}

function loadPassage(customWords = null) {
  words = customWords || pickText(difficulty, gameMode === "timed", true);
  if (customWords) {
    const topicEl = el("hz-topic-badge");
    if (topicEl) topicEl.textContent = "Konu: Özel Oda Metni";
  }
  wordResults = new Array(words.length).fill(null);
  stateA = { idx: 0, ok: 0, err: 0, wpm: 0, acc: 100, done: false };
  stateB = { idx: 0, ok: 0, err: 0, wpm: 0, acc: 100, done: false };
  combo = 0;
  maxCombo = 0;
  totalTypedChars = 0;
  lastScoreShown = 0;
  wpmHistory = [];
  isStarted = false;
  isFinished = false;
  remainingSec = timeLimit;
  clearInterval(timerInterval);
  clearInterval(aiInterval);

  document.body.classList.remove("is-typing");
  el("hz-result").classList.add("hidden");
  el("hz-new-record-badge")?.classList.add("hidden");
  el("hz-input").value = "";
  el("hz-input").disabled = false;
  el("hz-live-chars").textContent = "HAZIR";

  // Refresh butonunu kısa süre döndür
  const refreshBtn = el("hz-restart-btn");
  if (refreshBtn) {
    refreshBtn.classList.add("spinning");
    setTimeout(() => refreshBtn.classList.remove("spinning"), 420);
  }

  renderStats();
  renderWords();
  renderLanes();
  renderSparkline();
}

function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/* ==========================================================================
   3 Satırlı Maskelenmiş Yazım Arenası & Harf Bazlı Canlı Eşleştirme
   ========================================================================== */
function buildActiveWordHtml(word, typed, aHere, bHere) {
  const showDual = gameMode === "duel" || gameMode === "ai";
  let badges = "";
  if (showDual && (aHere || bHere)) {
    badges = `<span class="w-badge-wrap">${aHere ? '<span class="w-badge w-badge-a">A</span>' : ""}${bHere ? '<span class="w-badge w-badge-b">B</span>' : ""}</span>`;
  }

  const chars = [...word];
  const typedChars = [...typed];
  let lettersHtml = "";

  for (let i = 0; i < chars.length; i++) {
    const ch = escapeHtml(chars[i]);
    if (i < typedChars.length) {
      const ok = typedChars[i] === chars[i];
      lettersHtml += `<span class="ch ${ok ? "ch-ok" : "ch-err"}">${ch}</span>`;
    } else if (i === typedChars.length) {
      lettersHtml += `<span class="ch ch-pending ch-cur">${ch}</span>`;
    } else {
      lettersHtml += `<span class="ch ch-pending">${ch}</span>`;
    }
  }

  if (typedChars.length > chars.length) {
    const extra = escapeHtml(typedChars.slice(chars.length).join(""));
    lettersHtml += `<span class="ch-extra">${extra}</span>`;
  }

  return badges + lettersHtml;
}

function renderWords() {
  const stage = el("hz-words");
  if (!stage) return;
  const showB = gameMode === "duel" || gameMode === "ai";
  const myIdx = myRole === "A" ? stateA.idx : stateB.idx;
  const typed = el("hz-input")?.value || "";

  stage.innerHTML = words
    .map((w, i) => {
      const aHere = stateA.idx === i;
      const bHere = showB && stateB.idx === i;
      let cls = "w-token";
      if (wordResults[i] === "ok") cls += " w-ok";
      else if (wordResults[i] === "err") cls += " w-err";

      if (aHere && bHere) cls += " w-active-both";
      else if (aHere) cls += " w-active-a";
      else if (bHere) cls += " w-active-b";

      const inner =
        i === myIdx
          ? buildActiveWordHtml(w, typed.trimStart(), aHere, bHere)
          : `${showB && (aHere || bHere) ? `<span class="w-badge-wrap">${aHere ? '<span class="w-badge w-badge-a">A</span>' : ""}${bHere ? '<span class="w-badge w-badge-b">B</span>' : ""}</span>` : ""}${escapeHtml(w)}`;

      return `<span class="${cls}" id="w-${i}">${inner}</span>`;
    })
    .join("");

  updateStageOffset();
}

function updateActiveWordLive(typed) {
  const me = myRole === "A" ? stateA : stateB;
  const activeEl = document.getElementById(`w-${me.idx}`);
  if (!activeEl) return;

  const showB = gameMode === "duel" || gameMode === "ai";
  const aHere = stateA.idx === me.idx;
  const bHere = showB && stateB.idx === me.idx;
  const expected = words[me.idx] || "";
  activeEl.innerHTML = buildActiveWordHtml(expected, typed, aHere, bHere);

  const partialMatch = expected.startsWith(typed);
  if (typed.length > 0 && !partialMatch) {
    activeEl.classList.remove("w-shake");
    void activeEl.offsetWidth;
    activeEl.classList.add("w-shake");
  }
}

function updateStageOffset() {
  const stage = el("hz-words");
  const viewport = el("hz-words-viewport");
  if (!stage || !viewport) return;

  const myIdx = myRole === "A" ? stateA.idx : stateB.idx;
  const activeEl = document.getElementById(`w-${myIdx}`);
  const firstEl = document.getElementById("w-0");
  if (!activeEl || !firstEl) {
    stage.style.transform = "translateY(0px)";
    return;
  }

  const lineH = parseFloat(getComputedStyle(viewport).getPropertyValue("--word-line-h")) || 50;
  const deltaY = activeEl.offsetTop - firstEl.offsetTop;
  // Aktif kelime 2. satıra geçtiğinde 1 satır yukarı kaydır (her zaman 3 temiz satır)
  const shiftLines = Math.max(0, Math.round(deltaY / lineH) - 1);
  stage.style.transform = `translateY(-${shiftLines * lineH}px)`;
}

/* ==========================================================================
   Canlı Telemetri HUD & Sparkline & VS Pisti
   ========================================================================== */
function getBestStoredScore() {
  try {
    const cur = JSON.parse(localStorage.getItem(HIGHSCORE_KEY) || "[]");
    return cur.reduce((m, s) => Math.max(m, Number(s.score) || 0), 0);
  } catch {
    return 0;
  }
}

function renderSparkline() {
  const lineEl = el("spark-line");
  const areaEl = el("spark-area");
  if (!lineEl || !areaEl) return;

  const pts = wpmHistory.length >= 2 ? wpmHistory : [0, wpmHistory[0] || 0];
  const maxVal = Math.max(40, ...pts);
  const w = 120;
  const h = 34;

  const coords = pts.map((v, i) => {
    const x = pts.length === 1 ? w : (i / (pts.length - 1)) * w;
    const y = h - 4 - (v / maxVal) * (h - 8);
    return [Number(x.toFixed(1)), Number(y.toFixed(1))];
  });

  const lineD = coords.map((c, idx) => `${idx === 0 ? "M" : "L"}${c[0]},${c[1]}`).join(" ");
  const areaD = `${lineD} L${w},${h} L0,${h} Z`;
  lineEl.setAttribute("d", lineD);
  areaEl.setAttribute("d", areaD);
}

function renderStats() {
  const me = myRole === "A" ? stateA : stateB;
  const elapsedSec = isStarted ? Math.max(1, Math.round((Date.now() - startTs) / 1000)) : 0;

  // 1. Süre & Dairesel SVG Halka
  const timeCard = el("hud-time-card");
  const ring = el("hud-time-ring");
  const timeSub = el("hud-time-sub");

  if (gameMode === "timed") {
    el("stat-time").textContent = `${remainingSec}s`;
    const ratio = Math.max(0, Math.min(1, remainingSec / Math.max(1, timeLimit)));
    if (ring) ring.style.strokeDashoffset = String((1 - ratio) * RING_CIRCUMFERENCE);
    timeCard?.classList.toggle("warn-amber", isStarted && remainingSec <= 10 && remainingSec > 5);
    timeCard?.classList.toggle("warn-red", isStarted && remainingSec <= 5 && remainingSec > 0);
    if (timeSub) {
      timeSub.textContent = isFinished ? "Süre Doldu" : !isStarted ? "Hazır" : remainingSec <= 5 ? "Son saniyeler!" : "Aktif";
    }
  } else {
    el("stat-time").textContent = `${elapsedSec}s`;
    if (ring) ring.style.strokeDashoffset = "0";
    timeCard?.classList.remove("warn-amber", "warn-red");
    if (timeSub) timeSub.textContent = isFinished ? "Tamamlandı" : isStarted ? "Kronometre" : "Hazır";
  }

  // 2. Hız (WPM) & CPM
  el("stat-wpm").textContent = me.wpm;
  const cpm = isStarted ? Math.round((totalTypedChars / Math.max(0.05, (Date.now() - startTs) / 60000))) : 0;
  const cpmBadge = el("hud-cpm-badge");
  if (cpmBadge) cpmBadge.textContent = `${cpm} CPM`;

  // 3. Doğruluk & Mikro Bar
  el("stat-acc").textContent = `%${me.acc}`;
  const errBadge = el("hud-err-badge");
  if (errBadge) errBadge.textContent = `${me.err} Hata`;
  const accBar = el("hud-acc-bar");
  if (accBar) {
    accBar.style.width = `${Math.max(4, me.acc)}%`;
    accBar.classList.remove("acc-great", "acc-mid", "acc-low");
    accBar.classList.add(me.acc >= 95 ? "acc-great" : me.acc >= 85 ? "acc-mid" : "acc-low");
  }

  // 4. Skor, Pop & Combo
  const score = Math.round(me.wpm * (me.acc / 100) * (DIFF_MULTIPLIER[difficulty] || 1) * 10 + maxCombo * 5);
  const scoreEl = el("stat-score");
  if (scoreEl) {
    scoreEl.textContent = score;
    if (score > lastScoreShown) {
      scoreEl.classList.remove("score-pop");
      void scoreEl.offsetWidth;
      scoreEl.classList.add("score-pop");
      setTimeout(() => scoreEl.classList.remove("score-pop"), 220);
    }
    lastScoreShown = score;
  }

  const comboNum = el("hud-combo-num");
  const comboBadge = el("hud-combo-badge");
  if (comboNum) comboNum.textContent = `${combo} Seri`;
  comboBadge?.classList.toggle("hot", combo >= 5);

  const bestSub = el("hud-best-sub");
  if (bestSub) bestSub.textContent = `En iyi: ${Math.max(score, getBestStoredScore())}`;
}

function renderLanes() {
  const total = Math.max(1, words.length);
  const pctA = Math.min(100, Math.round((stateA.idx / total) * 100));
  const pctB = Math.min(100, Math.round((stateB.idx / total) * 100));
  const showDual = gameMode === "duel" || gameMode === "ai";

  el("lane-a-info").textContent = `${stateA.wpm} WPM • %${stateA.acc} • ${stateA.idx}/${words.length}`;
  el("lane-b-info").textContent = `${stateB.wpm} WPM • %${stateB.acc} • ${stateB.idx}/${words.length}`;
  el("lane-a-bar").style.width = `${pctA}%`;
  el("lane-b-bar").style.width = `${pctB}%`;

  const lanesWrap = el("hz-lanes-wrap");
  lanesWrap?.classList.toggle("solo-mode", !showDual);
  lanesWrap?.classList.toggle("dual-mode", showDual);

  el("lane-b-box").classList.toggle("hidden", !showDual);
  el("hz-vs-header")?.classList.toggle("hidden", !showDual);

  const titleA = el("lane-a-title");
  if (titleA) {
    const labelA = showDual ? "Oyuncu A (Mavi)" : "İlerleme";
    titleA.innerHTML = `<span class="lane-dot dot-a"></span><span>${labelA}</span>`;
  }

  const titleB = el("lane-b-title");
  if (titleB) {
    const labelB = gameMode === "ai" ? "Oyuncu B — AI Rakip" : "Oyuncu B (Kırmızı)";
    titleB.innerHTML = `<span class="lane-dot dot-b"></span><span>${labelB}</span>`;
  }

  const leadBadge = el("hz-lead-badge");
  if (leadBadge && showDual) {
    leadBadge.classList.remove("lead-a", "lead-b");
    const diff = stateA.idx - stateB.idx;
    if (stateA.idx === 0 && stateB.idx === 0) {
      leadBadge.textContent = "Başlangıç Çizgisi";
    } else if (diff > 0) {
      leadBadge.textContent = `Oyuncu A +${diff} kelime önde`;
      leadBadge.classList.add("lead-a");
    } else if (diff < 0) {
      leadBadge.textContent = `Oyuncu B +${Math.abs(diff)} kelime önde`;
      leadBadge.classList.add("lead-b");
    } else {
      leadBadge.textContent = "Başabaş!";
    }
  }
}

/* ==========================================================================
   Zamanlayıcı, AI Rakip ve Oyun Bitişi
   ========================================================================== */
function computeWpm(okCount) {
  const elapsedMin = Math.max(0.05, (Date.now() - startTs) / 60000);
  return Math.round(okCount / elapsedMin);
}

function startGameClock() {
  if (isStarted) return;
  isStarted = true;
  startTs = Date.now();
  document.body.classList.add("is-typing");

  timerInterval = setInterval(() => {
    if (isFinished) return;
    if (gameMode === "timed") {
      remainingSec--;
      if (remainingSec <= 0) {
        remainingSec = 0;
        finishGame("time");
      }
    }
    const me = myRole === "A" ? stateA : stateB;
    me.wpm = computeWpm(me.ok);
    wpmHistory.push(me.wpm);
    if (wpmHistory.length > 26) wpmHistory.shift();
    renderSparkline();
    renderStats();
  }, 1000);

  if (gameMode === "ai") {
    const targetWpm = AI_WPM_PRESETS[difficulty] || 50;
    const msPerWord = Math.round(60000 / targetWpm);
    aiInterval = setInterval(() => {
      if (isFinished) return;
      stateB.idx++;
      stateB.ok++;
      stateB.wpm = computeWpm(stateB.ok);
      stateB.acc = 96;
      renderWords();
      renderLanes();
      if (stateB.idx >= words.length) {
        stateB.done = true;
        finishGame("b_won");
      }
    }, msPerWord);
  }
}

function finishGame(reason) {
  if (isFinished) return;
  isFinished = true;
  clearInterval(timerInterval);
  clearInterval(aiInterval);
  document.body.classList.remove("is-typing");
  el("hz-input").disabled = true;

  const me = myRole === "A" ? stateA : stateB;
  const opp = myRole === "A" ? stateB : stateA;
  const score = Math.round(me.wpm * (me.acc / 100) * (DIFF_MULTIPLIER[difficulty] || 1) * 10 + maxCombo * 5);
  const prevBest = getBestStoredScore();
  const isNewRecord = score > 0 && score > prevBest;

  let pillText = "Yarış Tamamlandı";
  let headline = `${score} Puanla Tamamladın!`;
  let wonMatch = true;

  if (gameMode === "duel" || gameMode === "ai") {
    if (reason === "a_won" || (reason === "time" && stateA.idx > stateB.idx)) {
      headline = `Oyuncu A (Mavi) Kazandı — ${stateA.wpm} vs ${stateB.wpm} WPM`;
      wonMatch = myRole === "A";
      pillText = wonMatch ? "Zafer (Mavi)" : "Rakip Kazandı";
    } else if (reason === "b_won" || (reason === "time" && stateB.idx > stateA.idx)) {
      headline = `Oyuncu B (Kırmızı) Kazandı — ${stateB.wpm} vs ${stateA.wpm} WPM`;
      wonMatch = myRole === "B";
      pillText = wonMatch ? "Zafer (Kırmızı)" : "Rakip Kazandı";
    } else if (me.idx >= opp.idx) {
      headline = `Tebrikler, Yarışı Kazandın (${me.wpm} WPM)`;
      pillText = "Zafer";
    } else {
      headline = `Rakip Önde Bitirdi (${me.wpm} WPM vs ${opp.wpm} WPM)`;
      wonMatch = false;
      pillText = "2. Sıra";
    }
  }

  saveHighScore({
    date: new Date().toLocaleDateString("tr-TR"),
    mode: gameMode,
    diff: difficulty,
    wpm: me.wpm,
    acc: me.acc,
    score,
  });
  renderHighScores();
  renderStats();

  el("hz-result-pill").textContent = pillText;
  el("hz-new-record-badge")?.classList.toggle("hidden", !isNewRecord);
  el("hz-result-title").textContent = headline;
  el("hz-result-sub").textContent = `Doğru: ${me.ok} • Hatalı: ${me.err} • En Uzun Seri: ${maxCombo} kelime`;
  el("res-wpm").textContent = me.wpm;
  el("res-acc").textContent = `%${me.acc}`;
  el("res-score").textContent = score;
  el("hz-result").classList.remove("hidden");

  if (isNewRecord || ((gameMode === "ai" || gameMode === "duel") && wonMatch)) {
    burstCelebrationConfetti();
  }
}

/* ==========================================================================
   Çift PC WebRTC (PeerJS) + sync.php Röle + BroadcastChannel Senkronizasyonu
   ========================================================================== */
async function postPhpRelay(payload) {
  if (!phpRelayAvailable || !roomCode) return null;
  try {
    const res = await fetch("sync.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const ct = res.headers.get("content-type") || "";
    if (!ct.includes("application/json")) {
      phpRelayAvailable = false;
      return null;
    }
    const data = await res.json();
    return { status: res.status, data };
  } catch {
    return null;
  }
}

function stopPhpPolling() {
  if (phpPollTimer) {
    clearInterval(phpPollTimer);
    phpPollTimer = null;
  }
}

function applyRemoteProgress(fromRole, progressData) {
  if (!progressData || fromRole === myRole) return;
  const target = fromRole === "A" ? stateA : stateB;
  const incomingIdx = Number(progressData.idx) || 0;
  if (incomingIdx < target.idx && !progressData.done) return;

  target.idx = incomingIdx;
  target.ok = Number(progressData.ok) || 0;
  target.err = Number(progressData.err) || 0;
  target.wpm = Number(progressData.wpm) || 0;
  target.acc = Number(progressData.acc ?? 100);
  if (!isStarted && target.idx > 0) startGameClock();
  renderWords();
  renderLanes();
  if (progressData.done && !isFinished) {
    finishGame(fromRole === "A" ? "a_won" : "b_won");
  }
}

function startPhpPolling() {
  stopPhpPolling();
  if (!phpRelayAvailable || !roomCode) return;

  phpPollTimer = setInterval(async () => {
    if (!phpRelayAvailable || !roomCode || gameMode !== "duel") return;
    try {
      const res = await fetch(`sync.php?room=${encodeURIComponent(roomCode)}`, { cache: "no-store" });
      const ct = res.headers.get("content-type") || "";
      if (!ct.includes("application/json")) {
        phpRelayAvailable = false;
        stopPhpPolling();
        return;
      }
      if (!res.ok) return;
      const json = await res.json();
      const st = json?.state;
      if (!st) return;

      if (myRole === "A" && st.bJoined && !(conn && conn.open)) {
        setConnStatus(`Oyuncu B (Kırmızı) odaya bağlandı (${roomCode})! Yazmaya başlayabilirsiniz.`);
      }

      if (myRole === "B" && Array.isArray(st.words) && st.words.length > 0 && st.matchVersion > appliedMatchVersion) {
        appliedMatchVersion = st.matchVersion;
        difficulty = st.diff || difficulty;
        gameMode = "duel";
        syncChips();
        loadPassage(st.words);
        setConnStatus(`Bağlandı! Oda: ${roomCode} (Sen: Oyuncu B - Kırmızı)`);
      }

      const oppRole = myRole === "A" ? "B" : "A";
      if (st[oppRole]) {
        applyRemoteProgress(oppRole, st[oppRole]);
      }
    } catch {}
  }, 450);
}

function sendSync(payload) {
  const msg = Object.assign({ from: myRole, room: roomCode }, payload);
  if (payload.type === "start_match" && myRole === "A") {
    currentMatchVersion++;
    msg.matchVersion = currentMatchVersion;
  }
  if (conn && conn.open) {
    try {
      conn.send(msg);
    } catch {}
  }
  if (bc && roomCode) {
    try {
      bc.postMessage(msg);
    } catch {}
  }
  if (phpRelayAvailable && roomCode) {
    postPhpRelay(Object.assign({ action: "sync" }, msg));
  }
}

function handleIncomingSync(msg) {
  if (!msg || msg.room !== roomCode || msg.from === myRole) return;

  if (msg.type === "hello" && myRole === "A") {
    sendSync({ type: "start_match", diff: difficulty, words });
    setConnStatus(`Oyuncu B (Kırmızı) bağlandı (${roomCode})! Yazmaya başla.`);
    return;
  }

  if (msg.type === "start_match") {
    if (msg.matchVersion && msg.matchVersion <= appliedMatchVersion) return;
    if (msg.matchVersion) appliedMatchVersion = msg.matchVersion;
    difficulty = msg.diff || difficulty;
    gameMode = "duel";
    syncChips();
    loadPassage(msg.words);
    setConnStatus(`Bağlandı! Oda: ${roomCode} (Sen: Oyuncu B - Kırmızı)`);
    return;
  }

  if (msg.type === "progress") {
    applyRemoteProgress(msg.from, msg);
  }
}

function setConnStatus(txt) {
  const box = el("hz-conn-status");
  if (box) box.textContent = txt;
}

function bindPeerConnection(c, code) {
  conn = c;
  c.on("open", () => {
    clearTimeout(peerRetryTimer);
    if (myRole === "A") {
      setConnStatus(`Oyuncu B (Kırmızı) bağlandı (${code})! Yazmaya başla.`);
      c.send({ type: "start_match", from: "A", room: code, diff: difficulty, words, matchVersion: currentMatchVersion });
    } else {
      setConnStatus(`Odaya bağlandın (${code})! Metin yükleniyor...`);
      c.send({ type: "hello", from: "B", room: code });
    }
  });
  c.on("data", handleIncomingSync);
  c.on("close", () => {
    if (phpRelayAvailable) {
      setConnStatus(`Oda aktif (${code}) — Sunucu aktarımı üzerinden bağlı.`);
    }
  });
}

async function createRoom() {
  const code = "ARDA-" + Math.floor(100 + Math.random() * 899);
  roomCode = code;
  myRole = "A";
  gameMode = "duel";
  currentMatchVersion = 1;
  appliedMatchVersion = 1;
  clearTimeout(peerRetryTimer);
  syncChips();
  el("hz-my-role").textContent = "Sen: Oyuncu A (Mavi)";
  el("hz-room-input").value = code;
  loadPassage();

  const inviteUrl = `${location.origin}${location.pathname}?oda=${code}`;
  el("hz-invite-wrap").classList.remove("hidden");
  el("hz-invite-link").value = inviteUrl;
  setConnStatus(`Oda açılıyor (${code})...`);

  setupBroadcastChannel(code);

  const phpRes = await postPhpRelay({
    action: "create",
    room: code,
    diff: difficulty,
    words,
    matchVersion: currentMatchVersion,
  });
  if (phpRes && phpRes.status === 200) {
    setConnStatus(`Oda Hazır (${code}) — Arkadaşına kodu veya linki gönder!`);
    startPhpPolling();
  }

  if (typeof Peer !== "undefined") {
    if (peer) try { peer.destroy(); } catch {}
    peer = new Peer(`ardakaya-hz-${code}`, PEER_OPTIONS);
    peer.on("open", () => {
      if (!(conn && conn.open)) {
        setConnStatus(`Oda Hazır (${code}) — Arkadaşına kodu veya davet linkini gönder!`);
      }
    });
    peer.on("connection", (c) => bindPeerConnection(c, code));
    peer.on("error", () => {
      if (phpRes && phpRes.status === 200) {
        setConnStatus(`Oda Hazır (${code}) — Sunucu rölesi aktif, arkadaşını bekliyor.`);
      } else {
        setConnStatus(`P2P sunucusu meşgul — Aynı PC sekmesi veya tekrar deneyin (${code})`);
      }
    });
  } else if (!phpRes) {
    setConnStatus(`Oda (${code}) açıldı; P2P kütüphanesi yüklenemedi.`);
  }
}

async function joinRoom(codeInput) {
  const code = normalizeRoomCode(codeInput || el("hz-room-input").value);
  if (!code) {
    setConnStatus("Lütfen geçerli bir oda kodu girin (ör. ARDA-482).");
    return;
  }
  el("hz-room-input").value = code;
  roomCode = code;
  myRole = "B";
  gameMode = "duel";
  appliedMatchVersion = 0;
  peerRetryCount = 0;
  clearTimeout(peerRetryTimer);
  syncChips();
  el("hz-my-role").textContent = "Sen: Oyuncu B (Kırmızı)";
  setConnStatus(`${code} odasına bağlanılıyor...`);

  setupBroadcastChannel(code);
  sendSync({ type: "hello" });

  // 1) Güzel Hosting PHP rölesi ile anında bağlanmayı dene
  const phpJoin = await postPhpRelay({ action: "join", room: code });
  if (phpJoin && phpJoin.status === 200 && phpJoin.data?.state) {
    const st = phpJoin.data.state;
    appliedMatchVersion = Number(st.matchVersion || 1);
    difficulty = st.diff || difficulty;
    syncChips();
    if (Array.isArray(st.words) && st.words.length > 0) {
      loadPassage(st.words);
    }
    setConnStatus(`Bağlandı! Oda: ${code} (Sen: Oyuncu B - Kırmızı)`);
    startPhpPolling();
  }

  // 2) WebRTC PeerJS ile düşük gecikmeli P2P bağlantısı kur (3 denemeye kadar)
  if (typeof Peer !== "undefined") {
    if (peer) try { peer.destroy(); } catch {}
    peer = new Peer(PEER_OPTIONS);
    const attemptPeerConnect = () => {
      if (!peer || peer.destroyed || !peer.open) return;
      const c = peer.connect(`ardakaya-hz-${code}`, { reliable: true, serialization: "json" });
      bindPeerConnection(c, code);
    };
    peer.on("open", attemptPeerConnect);
    peer.on("error", (err) => {
      if (phpJoin && phpJoin.status === 200) return; // PHP rölesi zaten bağlandı
      if (err?.type === "peer-unavailable" && peerRetryCount < 3) {
        peerRetryCount++;
        setConnStatus(`${code} odası aranıyor (${peerRetryCount}/3)...`);
        peerRetryTimer = setTimeout(attemptPeerConnect, 1800);
        return;
      }
      if (phpJoin && phpJoin.status === 404) {
        setConnStatus(`${code} odası bulunamadı. Oda A'nın 'Oda Oluştur' butonuna bastığından emin olun.`);
      } else {
        setConnStatus(`Bağlantı kurulamadı (${code}). Kodu kontrol edin veya davet linkiyle girin.`);
      }
    });
  }
}

function setupBroadcastChannel(code) {
  if (typeof BroadcastChannel === "undefined") return;
  if (bc) try { bc.close(); } catch {}
  bc = new BroadcastChannel(`hz_room_${code}`);
  bc.onmessage = (ev) => handleIncomingSync(ev.data);
}

/* ==========================================================================
   Kontrol Paneli & Tema & Liderlik Tablosu
   ========================================================================== */
function syncChips() {
  document.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("active", b.dataset.mode === gameMode));
  document.querySelectorAll("[data-diff]").forEach((b) => b.classList.toggle("active", b.dataset.diff === difficulty));
  document.querySelectorAll("[data-time]").forEach((b) => b.classList.toggle("active", Number(b.dataset.time) === timeLimit));

  const isDual = gameMode === "duel" || gameMode === "ai";
  el("hz-time-wrap")?.classList.toggle("hidden", gameMode !== "timed");
  el("hz-duel-panel")?.classList.toggle("hidden", gameMode !== "duel");
  el("hz-solo-hints")?.classList.toggle("hidden", isDual);
  el("hz-dual-legend")?.classList.toggle("hidden", !isDual);

  const legendB = el("hz-legend-b-text");
  if (legendB) legendB.textContent = gameMode === "ai" ? "AI Rakip (Kırmızı)" : "Oyuncu B (Kırmızı)";

  const mult = DIFF_MULTIPLIER[difficulty] || 1;
  const multBadge = el("hz-diff-mult");
  if (multBadge) multBadge.textContent = `Çarpan: ${mult.toFixed(2)}×`;

  const arenaShell = el("hz-arena-shell");
  arenaShell?.classList.toggle("code-mode", difficulty === "kod");
  el("hz-code-bar")?.classList.toggle("hidden", difficulty !== "kod");

  const dock = el("hz-input-dock");
  if (dock) {
    dock.classList.toggle("role-focus-a", myRole === "A");
    dock.classList.toggle("role-focus-b", myRole === "B");
  }

  const rolePill = el("hz-my-role");
  if (rolePill) {
    rolePill.classList.toggle("role-a", myRole === "A");
    rolePill.classList.toggle("role-b", myRole === "B");
  }
}

function saveHighScore(entry) {
  try {
    const cur = JSON.parse(localStorage.getItem(HIGHSCORE_KEY) || "[]");
    const next = [entry, ...cur].sort((a, b) => b.score - a.score).slice(0, 5);
    localStorage.setItem(HIGHSCORE_KEY, JSON.stringify(next));
  } catch {}
}

function medalIconSvg(rank) {
  if (rank > 3) return `<span>#${rank}</span>`;
  return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`;
}

function renderHighScores() {
  const box = el("hz-scores-list");
  if (!box) return;
  let cur = [];
  try {
    cur = JSON.parse(localStorage.getItem(HIGHSCORE_KEY) || "[]");
  } catch {}

  if (!cur.length) {
    box.innerHTML = `<div class="lb-empty">Henüz kayıtlı skor yok. İlk yarışı tamamlayıp tabloyu aç!</div>`;
    return;
  }

  const maxWpm = Math.max(1, ...cur.map((s) => Number(s.wpm) || 0));

  box.innerHTML = cur
    .map((s, idx) => {
      const rank = idx + 1;
      const modeName = MODE_LABELS[s.mode] || escapeHtml(s.mode || "Süreye Karşı");
      const diffName = DIFF_LABELS[s.diff] || escapeHtml(s.diff || "Orta");
      const ratioPct = Math.max(8, Math.min(100, Math.round(((Number(s.wpm) || 0) / maxWpm) * 100)));
      const rankClass = rank <= 3 ? `rank-${rank}` : "";

      return `
      <div class="lb-row">
        <div class="lb-bar" style="width:${ratioPct}%;"></div>
        <div class="lb-rank ${rankClass}" title="#${rank}">${medalIconSvg(rank)}</div>
        <div class="lb-info">
          <div class="lb-top-line">
            <span class="lb-mode-pill">${modeName}</span>
            <span class="lb-diff-pill">${diffName}</span>
          </div>
          <span class="lb-date">#${rank} • ${escapeHtml(s.date || "")}</span>
        </div>
        <div class="lb-metrics">
          <span class="lb-wpm">${Number(s.wpm) || 0} WPM</span>
          <span class="lb-acc">%${Number(s.acc) || 0}</span>
          <span class="lb-score">${Number(s.score) || 0} pt</span>
        </div>
      </div>`;
    })
    .join("");
}

function applyThemeIcons(theme) {
  const isDark = theme === "dark";
  el("theme-icon-sun")?.classList.toggle("hidden", !isDark);
  el("theme-icon-moon")?.classList.toggle("hidden", isDark);
}

/* ==========================================================================
   DOM Başlangıcı & Etkileşim Dinleyicileri
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  resizeFxCanvas();
  window.addEventListener("resize", () => {
    resizeFxCanvas();
    updateStageOffset();
  });

  const savedTheme = localStorage.getItem("ardakaya_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  applyThemeIcons(savedTheme);

  el("hz-theme-btn")?.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("ardakaya_theme", next);
    applyThemeIcons(next);
  });

  const input = el("hz-input");

  // Arena viewport'una tıklayınca giriş alanına odaklan
  el("hz-words-viewport")?.addEventListener("click", () => {
    if (!input.disabled) input.focus();
  });

  // Tab + Enter (hızlı yeniden başlat) ve Esc (sıfırla) kısayolları
  document.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      if (document.activeElement === input) {
        e.preventDefault();
        tabArmedUntil = Date.now() + 1800;
        el("hz-live-chars").textContent = "ENTER: YENİLE";
      }
      return;
    }

    if (e.key === "Enter" && Date.now() < tabArmedUntil) {
      e.preventDefault();
      tabArmedUntil = 0;
      loadPassage();
      if (gameMode === "duel" && myRole === "A" && roomCode) {
        sendSync({ type: "start_match", diff: difficulty, words });
      }
      input.focus();
      return;
    }

    if (e.key === "Escape") {
      tabArmedUntil = 0;
      loadPassage();
      input.focus();
    }
  });

  input.addEventListener("blur", () => {
    if (!isStarted || isFinished) document.body.classList.remove("is-typing");
  });

  // Klavye girişi (Anlık harf kontrolü + Boşluk ile kelime onaylama)
  input.addEventListener("input", () => {
    if (isFinished) return;
    if (!isStarted && input.value.length > 0) startGameClock();

    const me = myRole === "A" ? stateA : stateB;
    const expected = words[me.idx] || "";
    const typed = input.value;

    if (!typed.endsWith(" ")) {
      totalTypedChars++;
      updateActiveWordLive(typed);
      const len = typed.length;
      el("hz-live-chars").textContent = len > 0 ? `${len}/${expected.length}` : "HAZIR";
      return;
    }

    const clean = typed.trim();
    if (!clean) {
      input.value = "";
      updateActiveWordLive("");
      el("hz-live-chars").textContent = "HAZIR";
      return;
    }

    const isCorrect = clean === expected;
    wordResults[me.idx] = isCorrect ? "ok" : "err";
    const completedIdx = me.idx;

    if (isCorrect) {
      me.ok++;
      combo++;
      if (combo > maxCombo) maxCombo = combo;
    } else {
      me.err++;
      combo = 0;
    }

    me.idx++;
    me.wpm = computeWpm(me.ok);
    me.acc = Math.round((me.ok / Math.max(1, me.ok + me.err)) * 100);

    wpmHistory.push(me.wpm);
    if (wpmHistory.length > 26) wpmHistory.shift();

    input.value = "";
    el("hz-live-chars").textContent = isCorrect ? `+${combo} SERİ` : "HATA";

    // Süreye karşı modunda metin bitmeye yakınsa kesintisiz ekle
    if (gameMode === "timed" && me.idx >= words.length - 6) {
      const more = pickText(difficulty, false, true);
      words = words.concat(more);
      wordResults = wordResults.concat(new Array(more.length).fill(null));
    }

    const doneNow = gameMode !== "timed" && me.idx >= words.length;
    if (doneNow) me.done = true;

    sendSync({
      type: "progress",
      idx: me.idx,
      ok: me.ok,
      err: me.err,
      wpm: me.wpm,
      acc: me.acc,
      done: doneNow,
    });

    renderWords();
    burstWordSparks(completedIdx, isCorrect);
    renderSparkline();
    renderStats();
    renderLanes();

    if (doneNow) {
      finishGame(myRole === "A" ? "a_won" : "b_won");
    }
  });

  document.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      gameMode = btn.dataset.mode;
      if (gameMode !== "duel") myRole = "A";
      syncChips();
      loadPassage();
    });
  });

  document.querySelectorAll("[data-diff]").forEach((btn) => {
    btn.addEventListener("click", () => {
      difficulty = btn.dataset.diff;
      syncChips();
      loadPassage();
      if (gameMode === "duel" && myRole === "A" && roomCode) {
        sendSync({ type: "start_match", diff: difficulty, words });
      }
    });
  });

  document.querySelectorAll("[data-time]").forEach((btn) => {
    btn.addEventListener("click", () => {
      timeLimit = Number(btn.dataset.time);
      syncChips();
      loadPassage();
    });
  });

  el("hz-restart-btn")?.addEventListener("click", () => {
    loadPassage();
    if (gameMode === "duel" && myRole === "A" && roomCode) {
      sendSync({ type: "start_match", diff: difficulty, words });
    }
    input.focus();
  });

  el("hz-play-again-btn")?.addEventListener("click", () => {
    loadPassage();
    if (gameMode === "duel" && myRole === "A" && roomCode) {
      sendSync({ type: "start_match", diff: difficulty, words });
    }
    input.focus();
  });

  el("hz-create-room-btn")?.addEventListener("click", createRoom);
  el("hz-join-room-btn")?.addEventListener("click", () => joinRoom());
  el("hz-room-input")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      joinRoom();
    }
  });
  el("hz-copy-invite-btn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(el("hz-invite-link").value);
      el("hz-copy-invite-btn").textContent = "Kopyalandı";
      setTimeout(() => {
        if (el("hz-copy-invite-btn")) el("hz-copy-invite-btn").textContent = "Linki Kopyala";
      }, 1800);
    } catch {}
  });

  // URL'de ?oda=ARDA-XXX varsa otomatik Oyuncu B (Kırmızı) olarak katıl!
  const params = new URLSearchParams(location.search);
  const oda = params.get("oda");
  if (oda) {
    gameMode = "duel";
    el("hz-room-input").value = oda.toUpperCase();
    syncChips();
    loadPassage();
    joinRoom(oda);
  } else {
    syncChips();
    loadPassage();
  }
  renderHighScores();
});
