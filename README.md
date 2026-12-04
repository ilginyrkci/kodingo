# Kodingo

**Kodingo**, HTML, CSS ve JavaScript öğrenmek isteyenler için Duolingo tarzında adım adım ilerleyen, ünite sonu sınavları ve ücretsiz Groq AI destekli Türkçe kodlama öğretmeni sunan etkileşimli bir web öğrenme platformudur.

---

## Proje Hikayesi

### 1. Ne yapmak istedim?
HTML, CSS ve JavaScript'e sıfırdan başlamak isteyenler için sıkıcı olmayan, oyunlaştırılmış bir öğrenme deneyimi kurmak istedim:
- Girişte 3 adımlı bir başlangıç testiyle (HTML / CSS / JavaScript seçimi, ad, yaş) kişiselleştirilmiş başlangıç.
- Her alan için 30 günlük, 5'er adımlık ünitelere bölünmüş ve birini bitirmeden diğerinin açılmadığı kıvrımlı bir öğrenme yolu.
- Her 5 adımın sonunda öğrenilenleri test eden 6. adım (**Ünite Sınavı**); hatalı yapıldığında üniteyi başa döndüren sistem.
- Ücretsiz **Groq AI** destekli Türkçe kodlama öğretmeni ve sohbet geçmişi yönetimi (sabitleme, yeniden adlandırma, arşivleme, silme).
- Kullanıcı profili düzenleme, yükleniyor ekranı ve sayfa yenilendiğinde kalınan sekmeden devam etme.

### 2. Hangi zorlukla karşılaştım?
- **Ücretsiz AI entegrasyonu ve model uyumluluğu:** İlk yapılandırmada kota sınırına takılan ücretli API yerine ücretsiz Groq API'ye geçerken hesapta aktif olan model adlarının farklı olması nedeniyle `404` hataları aldım.
- **Port ve önbellek (cache) sorunları:** Arka planda açık kalan eski sunucu süreçleri ve tarayıcının eski `styles.css` / `app.js` dosyalarını önbellekten (`304`) okuması yüzünden yapılan değişiklikler hemen görünmedi.
- **Arayüz taşmaları:** CSS Grid içinde uzun sohbet başlıkları yan paneli genişletip yatay kaydırma çubuğu çıkarıyordu.
- **Alanlar arası ilerleme karışması:** HTML, CSS ve JavaScript müfredatları aynı `completedDays` dizisini paylaştığı için bir dilde ders bitirince diğer dillerde de tamamlanmış görünüyordu.

### 3. Nasıl çözdüm?
- Groq API'nin `/openai/v1/models` uç noktasından hesapta aktif olan modelleri listeleyip `openai/gpt-oss-120b` modeline geçtim.
- Eski sunucu işlemlerini sonlandırıp tek süreçte çalıştırdım ve `index.html` içinde `?v=...` sürüm parametreleriyle tarayıcı önbelleğini temizledim.
- `.chat-history-list` için `grid-template-columns: minmax(0, 1fr)` ve `text-overflow: ellipsis` uygulayarak taşmaları ve yatay kaydırmayı tamamen kaldırdım.
- Her öğrenme alanı (`html`, `css`, `js`) için `trackProgress` yapısıyla bağımsız ilerleme kaydı tuttum.

---

## Kurulum ve Çalıştırma

1. Proje klasöründeki `.env.example` dosyasını `.env` olarak kopyalayın ve [console.groq.com](https://console.groq.com/) üzerinden aldığınız ücretsiz API anahtarını ekleyin:
   ```env
   GROQ_API_KEY=gsk_...
   GROQ_MODEL=openai/gpt-oss-120b
   HOST=127.0.0.1
   PORT=8000
   ```
2. Sunucuyu başlatın:
   ```bash
   python server.py
   ```
3. Tarayıcıdan `http://127.0.0.1:8000` adresini açın.
