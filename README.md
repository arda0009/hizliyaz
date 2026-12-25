# HızlıYaz — Gerçek Zamanlı Klavye Yarış Arenası

Tarayıcı üzerinden sıfır kurulumla oynanabilen, çoklu oyunculu (Çift PC 1v1) ve AI rakipli Türkçe & geliştirici kodu hız yazma arenası.

**Canlı Demo:** [ardakaya.tr/hizliyaz](https://ardakaya.tr/hizliyaz/)

---

## Özellikler

- **4 Oyun Modu:** Süreye Karşı (`30s / 60s / 120s`), Metin Yarışı, AI 1v1 Bot ve **Çift PC Canlı Kapışma**.
- **Çift PC Canlı Kapışma:** Oda kodu (`ARDA-XXX`) veya tek tık davet linkiyle iki farklı bilgisayardan aynı metin üzerinde gerçek zamanlı yarış. Oyuncu A **Mavi**, Oyuncu B **Kırmızı** renkle anlık kelime ilerlemesini canlı gösterir.
- **3 Katmanlı Senkronizasyon:** Düşük gecikmeli **WebRTC (PeerJS)** P2P bağlantısı; CGNAT veya güvenlik duvarı engelinde otomatik devreye giren PHP rölesi (`sync.php`) ve aynı PC'de iki sekme testi için `BroadcastChannel`.
- **4 Zorluk Seviyesi:** Kolay (akıcı Türkçe), Orta (teknoloji & yapay zekâ), Zor (noktalama & rakamlar) ve Geliştirici (Python/FastAPI/Git kod satırları).
- **Koyu / Açık Tema & WPM Motoru:** Anlık WPM, doğruluk (%) ve yerel rekor tablosu.

---

## Kurulum & Çalıştırma

Tamamen statik HTML/CSS/JS + isteğe bağlı tek dosya PHP rölesinden oluşur:

```bash
git clone https://github.com/arda0009/hizliyaz.git
cd hizliyaz
# Basit yerel sunucu ile açmak için:
python -m http.server 8080
```
*(Çift PC PHP rölesinin aktif olması için PHP destekli bir sunucuda veya hostingde barındırılabilir; aksi halde WebRTC P2P ve BroadcastChannel üzerinden yine çalışır.)*

---

Geliştiren: **Arda Kaya** — [ardakaya.tr](https://ardakaya.tr)
