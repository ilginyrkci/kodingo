"use strict";

const curriculum = [
  { title: "JavaScript'e hoş geldin", category: "İLK ADIMLAR", intro: "Web sayfalarına hayat veren dille tanış. Tarayıcı konsolunda ilk JavaScript satırını çalıştır.", concept: "JavaScript; değişkenler, fonksiyonlar ve olaylarla web sayfalarını etkileşimli hale getiren bir programlama dilidir.", code: 'console.log("Merhaba, dünya!");\nconsole.log("Bugün JavaScript öğreniyorum.");', challenge: 'Konsola kendi adını içeren bir merhaba mesajı yazdır.', hint: 'console.log() içine kendi mesajını tırnak işaretleriyle yaz.', tasks: ["JavaScript'in web'deki rolünü keşfet", "console.log() ile ilk çıktını oluştur", "Tarayıcı konsolunu açmayı öğren"] },
  { title: "Değişkenler: let, const", category: "TEMELLER", intro: "Bilgiyi isimlendir ve programında sakla. let ile const arasındaki farkı öğren.", concept: "const yeniden atanmayacak değerler; let ise sonradan değişebilecek değerler için kullanılır. Varsayılan olarak const tercih et.", code: 'const firstName = "Ada";\nlet score = 0;\nscore += 10;\nconsole.log(firstName, score);', challenge: "Adını const, günlük çalışma süreni let ile tanımla.", hint: 'const name = "Ada"; ve let minutes = 30; biçiminde tanımlayabilirsin.', tasks: ["let ve const farkını anla", "Değişkenleri anlamlı isimlendir", "Kendi değişkenlerini tanımla"] },
  { title: "Veri türleri", category: "TEMELLER", intro: "JavaScript'in işlediği metin, sayı, boolean ve diğer temel veri türlerini tanı.", concept: "typeof değerin türünü verir. Temel türler string, number, boolean, undefined, null, bigint ve symbol'dür.", code: 'const name = "Ada";\nconst age = 28;\nconst isLearning = true;\nconsole.log(typeof name, typeof age);', challenge: "Bir metin, bir sayı ve bir boolean değer oluştur; türlerini kontrol et.", hint: "typeof değer ifadesini kullanarak sonucu konsola yazdır.", tasks: ["String, number ve boolean'ı tanı", "typeof operatörünü dene", "Null ve undefined farkını öğren"] },
  { title: "Operatörler ve ifadeler", category: "TEMELLER", intro: "Aritmetik, karşılaştırma ve mantıksal operatörlerle değerleri birleştir.", concept: "=== tür dönüşümü yapmadan karşılaştırır. && ve || mantıksal koşulları birleştirir; ! sonucu tersine çevirir.", code: 'const hasAccount = true;\nconst age = 21;\nconst canJoin = hasAccount && age >= 18;\nconsole.log(canJoin);', challenge: "İki sayıdan hangisinin büyük olduğunu === ve > operatörleriyle kontrol et.", hint: "Büyüklük kontrolü için > operatörünü kullan; eşitlik için === kullan.", tasks: ["Aritmetik operatörleri uygula", "=== ile değerleri karşılaştır", "&& ve || ile koşul kur"] },
  { title: "Koşullar ve kararlar", category: "TEMELLER", intro: "if, else ve switch ile farklı durumlara farklı yanıtlar üret.", concept: "Koşul ifadeleri boolean değerine göre kod dallarını çalıştırır. Basit seçimlerde ternary operatörü de kullanılabilir.", code: 'const hour = 14;\nif (hour < 12) {\n  console.log("Günaydın!");\n} else {\n  console.log("İyi günler!");\n}', challenge: "Bir not değerine göre geçti/kaldı mesajı veren koşul yaz.", hint: "if (grade >= 50) koşulu işini görür.", tasks: ["if / else yapısını kullan", "else if ile durumları çoğalt", "Ternary operatörünü tanı"] },
  { title: "Dizilerle çalışmak", category: "VERİLER", intro: "Birden fazla değeri tek bir koleksiyonda tut ve dizinler üzerinden eriş.", concept: "Dizi sıfır tabanlı indekslenir. push sona ekler; map ve filter gibi metotlar yeni diziler üretir.", code: 'const topics = ["HTML", "CSS"];\ntopics.push("JavaScript");\nconsole.log(topics[0]);\nconsole.log(topics.length);', challenge: "Favori üç teknoloji adını diziye ekle ve ikinci elemanı yazdır.", hint: "İkinci elemanın indeksi 1'dir: array[1].", tasks: ["Dizi oluştur ve elemana eriş", "push ve pop metotlarını dene", "Dizi uzunluğunu bul"] },
  { title: "Döngüler", category: "VERİLER", intro: "Tekrarlanan işleri for, for...of ve while döngüleriyle otomatikleştir.", concept: "for...of, dizinin değerleri üzerinde dolaşmak için okunaklıdır. Koşulun değiştiğinden emin ol; sonsuz döngülerden kaçın.", code: 'const steps = ["Oku", "Uygula", "Tekrar et"];\nfor (const step of steps) {\n  console.log(`Şimdi: ${step}`);\n}', challenge: "1'den 10'a kadar sayıları konsola yazdır.", hint: "for (let i = 1; i <= 10; i++) döngüsünü kullan.", tasks: ["for döngüsünü yaz", "for...of ile diziyi dolaş", "Döngü koşulunu güvenle kur"] },
  { title: "Fonksiyonlar", category: "FONKSİYONLAR", intro: "Tekrar kullanılabilir kod blokları oluştur, parametre ve dönüş değerlerini keşfet.", concept: "Fonksiyonlar girdileri parametrelerle alır; return ile sonuç üretir. Küçük ve tek bir sorumluluğa sahip tut.", code: 'function greet(name) {\n  return `Merhaba, ${name}!`;\n}\nconsole.log(greet("Ada"));', challenge: "İki sayıyı alıp toplamını döndüren bir fonksiyon yaz.", hint: "function add(a, b) { return a + b; } şeklinde başlayabilirsin.", tasks: ["Fonksiyon bildirimi yaz", "Parametre ve argümanı ayırt et", "return değerini kullan"] },
  { title: "Arrow function", category: "FONKSİYONLAR", intro: "Kısa fonksiyon sözdizimini öğren ve fonksiyon ifadelerini modern JavaScript ile yaz.", concept: "Arrow function kısa fonksiyon ifadesidir. Kendi this bağlamını oluşturmaz; bu davranışı nesne metotlarında göz önünde bulundur.", code: 'const double = (number) => number * 2;\nconst greet = name => `Selam, ${name}`;\nconsole.log(double(8));', challenge: "Bir sayının karesini hesaplayan arrow function oluştur.", hint: "const square = number => number * number;", tasks: ["Arrow function sözdizimini yaz", "Tek parametrede parantez kullanımını dene", "Fonksiyonu bir değişkene ata"] },
  { title: "Scope ve hoisting", category: "FONKSİYONLAR", intro: "Değişkenlerin nerede erişilebilir olduğunu anla ve kapsam kaynaklı hatalardan kaçın.", concept: "let ve const blok kapsamlıdır. var fonksiyon kapsamlıdır ve hoisting davranışı farklıdır; modern kodda let/const kullan.", code: '{\n  const secret = "blok içinde";\n  console.log(secret);\n}\n// console.log(secret); // ReferenceError', challenge: "Bir blok içinde tanımlanan değişkene blok dışından erişmeyi dene.", hint: "Değişken görünürlüğünü anlamak için { } bloğu oluştur.", tasks: ["Global ve yerel kapsamı karşılaştır", "Blok kapsamını test et", "Hoisting davranışını öğren"] },
  { title: "Nesneler", category: "VERİLER", intro: "İlişkili verileri özellikler altında grupla ve nesne özelliklerine güvenle eriş.", concept: "Nesneler anahtar-değer çiftleri tutar. Nokta veya köşeli parantez notasyonunu kullan; olmayan özellik undefined döndürür.", code: 'const learner = {\n  name: "Ada",\n  level: 2,\n  isActive: true\n};\nconsole.log(learner.name);', challenge: "Bir kitap nesnesi oluştur; başlık ve yazar özellikleri ekle.", hint: 'const book = { title: "...", author: "..." };', tasks: ["Nesne literal'i oluştur", "Özellik ekle ve güncelle", "Nokta ve köşeli parantezi dene"] },
  { title: "Dizi metotları: map", category: "VERİLER", intro: "Bir dizinin her elemanını dönüştürerek yeni bir dizi üret.", concept: "map her eleman için callback çağırır ve aynı uzunlukta yeni dizi döndürür; orijinal diziyi değiştirmez.", code: 'const prices = [10, 20, 30];\nconst withTax = prices.map(price => price * 1.2);\nconsole.log(withTax);', challenge: "Bir sayı dizisinin her elemanını ikiyle çarpan map kullanımı yaz.", hint: "numbers.map(number => number * 2)", tasks: ["map callback'ini yaz", "Yeni dizinin üretildiğini gözlemle", "Bir veri dönüşümü uygula"] },
  { title: "Dizi metotları: filter ve find", category: "VERİLER", intro: "Koşula uyan elemanları filtrele veya ilk eşleşmeyi bul.", concept: "filter tüm eşleşmeleri içeren dizi, find ise ilk eşleşen elemanı (ya da undefined) döndürür.", code: 'const scores = [42, 87, 65, 93];\nconst passed = scores.filter(score => score >= 60);\nconst firstHigh = scores.find(score => score > 90);', challenge: "Bir yaş dizisinden 18 ve üzerindeki değerleri filtrele.", hint: "ages.filter(age => age >= 18)", tasks: ["filter ile sonuçları seç", "find ile tek değer bul", "Her metotta dönüş türünü ayırt et"] },
  { title: "Destructuring ve spread", category: "MODERN JS", intro: "Nesne ve dizilerden değerleri kolayca çıkar; kopya ve birleştirme yap.", concept: "Destructuring değerleri yapısına göre ayırır. Spread (...) yinelemeleri açar; sığ kopya oluşturduğunu unutma.", code: 'const user = { name: "Ada", level: 3 };\nconst { name, level } = user;\nconst nextLevels = [...[1, 2], level];\nconsole.log(name, nextLevels);', challenge: "İki sayı dizisini spread syntax ile birleştir.", hint: "const merged = [...first, ...second];", tasks: ["Nesne destructuring uygula", "Dizi destructuring dene", "Spread ile kopyala veya birleştir"] },
  { title: "DOM'u keşfet", category: "TARAYICI", intro: "JavaScript ile HTML elemanlarını seç ve sayfayı dinamik olarak güncelle.", concept: "document.querySelector CSS seçicisiyle ilk eşleşen öğeyi bulur. Metin için textContent güvenli tercihtir.", code: 'const heading = document.querySelector("h1");\nif (heading) {\n  heading.textContent = "JavaScript ile güncellendi!";\n}', challenge: "Bir butonu seç ve yazısını JavaScript ile değiştir.", hint: "document.querySelector('button') kullan.", tasks: ["querySelector ile eleman seç", "textContent ile metni güncelle", "Eleman yoksa kontrol et"] },
  { title: "DOM olayları", category: "TARAYICI", intro: "Kullanıcı tıklaması ve form gönderimi gibi olaylara yanıt ver.", concept: "addEventListener olayları dinler. Event delegation ile sık değişen alt öğelerde üst kapsayıcıdan dinleme yapabilirsin.", code: 'const button = document.querySelector("button");\nbutton?.addEventListener("click", () => {\n  console.log("Butona tıklandı!");\n});', challenge: "Butona tıklanınca sayfadaki bir mesajı değiştiren olay dinleyicisi yaz.", hint: "Tıklama callback'inde seçtiğin öğenin textContent değerini ata.", tasks: ["click olayını dinle", "Callback fonksiyonunu yaz", "Olay hedefini incele"] },
  { title: "Formlarla çalışmak", category: "TARAYICI", intro: "Form verilerini JavaScript ile oku, doğrula ve sayfa yenilenmesini kontrol et.", concept: "submit olayında preventDefault() varsayılan gönderimi durdurur. Kullanıcı girdilerini doğrula ve hataları açıkça göster.", code: 'form.addEventListener("submit", event => {\n  event.preventDefault();\n  const data = new FormData(form);\n  console.log(data.get("email"));\n});', challenge: "Form submit olayında yenilenmeyi engelle ve bir input değerini konsola yazdır.", hint: "event.preventDefault() ve new FormData(form) kullan.", tasks: ["submit olayını dinle", "preventDefault kullan", "FormData ile veriyi oku"] },
  { title: "JSON ve yerel depolama", category: "TARAYICI", intro: "Veriyi JSON'a dönüştür ve kullanıcı tercihlerini tarayıcıda sakla.", concept: "localStorage yalnızca string saklar. Nesneler için JSON.stringify/parse kullan; hassas bilgileri burada tutma.", code: 'const settings = { theme: "dark" };\nlocalStorage.setItem("settings", JSON.stringify(settings));\nconst saved = JSON.parse(localStorage.getItem("settings"));\nconsole.log(saved?.theme);', challenge: "Bir tema tercihini localStorage'a kaydet ve tekrar oku.", hint: "setItem, getItem ve JSON.stringify kullan.", tasks: ["JSON.stringify ve parse dene", "localStorage'a değer kaydet", "Hassas bilgileri saklamama kuralını öğren"] },
  { title: "Hata ayıklama", category: "GELİŞTİRİCİ ARAÇLARI", intro: "Hataları konsolda takip et, breakpoint ile kodunu adım adım incele.", concept: "SyntaxError kod yapısını, ReferenceError tanımsız değişkeni; TypeError ise uyumsuz işlem veya değeri işaret edebilir.", code: 'try {\n  const result = JSON.parse("{invalid}");\n  console.log(result);\n} catch (error) {\n  console.error("Veri çözümlenemedi:", error.message);\n}', challenge: "Hatalı JSON'u try/catch ile güvenli şekilde ele al.", hint: "JSON.parse ifadesini try bloğunda çalıştır.", tasks: ["Console hatalarını incele", "Debugger breakpoint koy", "try/catch ile hatayı yönet"] },
  { title: "Asenkron JavaScript", category: "ASENKRON", intro: "Uzun süren işleri beklerken arayüzü yanıt verebilir tutmayı öğren.", concept: "Promise gelecekte tamamlanacak bir işlemi temsil eder. async fonksiyon her zaman Promise döndürür; await sonucu bekler.", code: 'async function loadMessage() {\n  const response = await fetch("/api/message");\n  if (!response.ok) throw new Error("İstek başarısız");\n  return response.json();\n}', challenge: "async fonksiyon içinde Promise.resolve ile üretilen değeri await et.", hint: "const value = await Promise.resolve('hazır');", tasks: ["Promise durumlarını tanı", "async / await kullan", "Asenkron hata yönetimini öğren"] },
  { title: "Fetch API", category: "ASENKRON", intro: "HTTP isteği gönder, yanıtı kontrol et ve JSON verisini işle.", concept: "fetch ağ hatalarında reject olur; 404 gibi HTTP hatalarında ise Response döner. response.ok değerini ayrıca kontrol et.", code: 'async function getUsers() {\n  const response = await fetch("https://example.com/users");\n  if (!response.ok) throw new Error(`HTTP ${response.status}`);\n  return response.json();\n}', challenge: "Fetch yanıtında ok kontrolü yapan bir async fonksiyon taslağı yaz.", hint: "if (!response.ok) throw new Error(...) şeklinde kontrol et.", tasks: ["fetch ile GET isteğini anla", "response.ok değerini kontrol et", "JSON yanıtını ayrıştır"] },
  { title: "Modüller: import ve export", category: "MODERN JS", intro: "Kodu modüllere böl, işlevleri dışa aktar ve ihtiyaç duyduğun yerde içe al.", concept: "ES modüllerinde export ve import kullanılır. Tarayıcıda HTML script etiketinde type=\"module\" gerekir.", code: '// math.js\nexport const add = (a, b) => a + b;\n\n// app.js\nimport { add } from "./math.js";\nconsole.log(add(2, 3));', challenge: "Bir yardımcı fonksiyonu named export ile dışa aktar.", hint: "Fonksiyon tanımının önüne export yaz.", tasks: ["Named export oluştur", "import ile fonksiyonu kullan", "Modül dosya yollarını anla"] },
  { title: "Set, Map ve koleksiyonlar", category: "İLERİ SEVİYE", intro: "Tekrarsız değerler ve esnek anahtar-değer koleksiyonlarıyla tanış.", concept: "Set benzersiz değerleri tutar. Map anahtar olarak her tür değeri destekler ve ekleme sırasını korur.", code: 'const unique = new Set([1, 2, 2, 3]);\nconst visits = new Map();\nvisits.set("home", 4);\nconsole.log(unique.size, visits.get("home"));', challenge: "Tekrarlanan sayı dizisini Set kullanarak benzersiz hale getir.", hint: "Array.from(new Set(numbers)) sonucu tekrarları kaldırır.", tasks: ["Set ile tekrarları kaldır", "Map'e değer ekle ve oku", "Koleksiyon seçimini karşılaştır"] },
  { title: "Optional chaining ve nullish", category: "İLERİ SEVİYE", intro: "Eksik veriyle güvenli çalış ve varsayılan değerleri doğru seç.", concept: "?. yalnızca null/undefined durumunda kısa devre yapar. ?? sadece nullish değerlerde varsayılan sunar; || tüm falsy değerlerde devreye girer.", code: 'const user = { profile: null };\nconst city = user.profile?.address?.city ?? "Bilinmiyor";\nconsole.log(city);', challenge: "Olmayan nesne özelliğine hata vermeden eriş ve varsayılan ata.", hint: "user?.profile?.name ?? 'Misafir'", tasks: ["Optional chaining kullan", "?? ile varsayılan ata", "|| ile farkını test et"] },
  { title: "Closure ve lexical scope", category: "İLERİ SEVİYE", intro: "İç fonksiyonun dış kapsamındaki veriyi nasıl hatırladığını keşfet.", concept: "Closure, fonksiyonun oluşturulduğu lexical ortamı korumasıdır. Özel durum değerleri oluşturmak için kullanışlıdır.", code: 'function createCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst counter = createCounter();\nconsole.log(counter(), counter());', challenge: "Her çağrıda bir artan sayaç fonksiyonu oluştur.", hint: "Dış fonksiyonda let count tut ve iç fonksiyonu döndür.", tasks: ["Closure örneğini adım adım izle", "Özel durum değeri tut", "Sayaç fonksiyonu oluştur"] },
  { title: "this ve nesne metotları", category: "İLERİ SEVİYE", intro: "Fonksiyon çağrılma biçiminin this değerini nasıl belirlediğini öğren.", concept: "Normal metodun this değeri çağrılma anına bağlıdır. Arrow function kendi this değerini oluşturmaz; bu yüzden nesne metodu için genellikle normal sözdizimi uygundur.", code: 'const player = {\n  name: "Ada",\n  greet() {\n    return `Selam, ben ${this.name}`;\n  }\n};\nconsole.log(player.greet());', challenge: "Nesne içinde adını döndüren bir metot oluştur.", hint: "Metot içinde this.name ifadesini kullan.", tasks: ["Nesne metodunda this kullan", "Arrow this davranışını tanı", "Bağlamın çağrıya bağlı olduğunu gör"] },
  { title: "Classes ve kalıtım", category: "İLERİ SEVİYE", intro: "Nesne oluşturmayı class sözdizimiyle düzenle ve kalıtımı incele.", concept: "class, prototip tabanlı JavaScript üzerinde daha tanıdık bir sözdizimi sunar. extends ve super ile kalıtım kurulur.", code: 'class Learner {\n  constructor(name) { this.name = name; }\n  introduce() { return `Ben ${this.name}`; }\n}\nconst ada = new Learner("Ada");', challenge: "Bir Book class'ı tanımla ve constructor'da title özelliği ata.", hint: "class Book { constructor(title) { this.title = title; } }", tasks: ["Class ve constructor tanımla", "Yeni örnek oluştur", "extends / super kullanımını öğren"] },
  { title: "Event loop ve mikro görevler", category: "İLERİ SEVİYE", intro: "JavaScript'in tek iş parçacığında asenkron işleri hangi sırayla çalıştırdığını anla.", concept: "Mevcut çağrı yığını bittikten sonra microtask'lar (Promise callback'leri) timer task'larından önce çalışır.", code: 'console.log("1");\nsetTimeout(() => console.log("2"), 0);\nPromise.resolve().then(() => console.log("3"));\nconsole.log("4");\n// Çıktı: 1, 4, 3, 2', challenge: "Örneğin çıktısını tahmin et ve microtask sırasını açıkla.", hint: "Önce senkron kod, sonra Promise microtask, en son timer çalışır.", tasks: ["Call stack kavramını anla", "Microtask ve task sırasını öğren", "Örnek çıktıyı tahmin et"] },
  { title: "Clean code ve test edilebilirlik", category: "PROJEYE HAZIRLIK", intro: "Okunaklı, küçük ve test edilebilir fonksiyonlar tasarla.", concept: "Tek sorumluluk, açık isimlendirme ve yan etkileri sınırlandırma kodu anlamayı ve test etmeyi kolaylaştırır.", code: 'const calculateAverage = numbers => {\n  if (numbers.length === 0) return 0;\n  const total = numbers.reduce((sum, value) => sum + value, 0);\n  return total / numbers.length;\n};', challenge: "Bir dizideki en büyük sayıyı bulan, boş dizi durumunu da ele alan fonksiyon yaz.", hint: "Math.max(...numbers) boş dizide -Infinity döner; boşluğu ayrıca kontrol et.", tasks: ["Anlamlı fonksiyon isimleri seç", "Boş ve sınır durumlarını ele al", "Küçük bir fonksiyonu test et"] },
  { title: "Final projesi: mini görev takipçisi", category: "BÜYÜK FİNAL", intro: "Öğrendiklerini birleştir: görev ekle, tamamla, filtrele ve tarayıcıda sakla.", concept: "DOM olayları, dizi metotları, modüler fonksiyonlar ve localStorage ile küçük ama gerçek bir uygulama oluştur.", code: 'const tasks = JSON.parse(localStorage.getItem("tasks") ?? "[]");\nconst addTask = title => {\n  tasks.push({ id: crypto.randomUUID(), title, done: false });\n  localStorage.setItem("tasks", JSON.stringify(tasks));\n};', challenge: "Görev ekleme, tamamlandı işaretleme ve filtrelemeyi içeren mini bir görev takipçisi tasarla.", hint: "Veri modelini belirle; sonra render, addTask, toggleTask ve save fonksiyonlarını ayrı yaz.", tasks: ["Uygulama arayüzünü ve veri modelini tasarla", "Görev ekle / tamamla işlevlerini yaz", "Verileri localStorage'da sakla"] },
];

const badgeDefinitions = [
  { id: "first-step", icon: "🌱", title: "İlk adım", description: "İlk görevini tamamla", condition: state => state.completedDays.length >= 1 },
  { id: "streak-3", icon: "🔥", title: "Ritmi yakala", description: "3 günlük seri oluştur", condition: state => state.bestStreak >= 3 },
  { id: "week-one", icon: "⚡", title: "İlk hafta", description: "7 günü tamamla", condition: state => state.completedDays.length >= 7 },
  { id: "xp-500", icon: "💎", title: "XP avcısı", description: "500 XP kazan", condition: state => state.xp >= 500 },
  { id: "streak-7", icon: "🪴", title: "İstikrar ustası", description: "7 günlük seri oluştur", condition: state => state.bestStreak >= 7 },
  { id: "halfway", icon: "🧭", title: "Yarı yoldasın", description: "15 günü tamamla", condition: state => state.completedDays.length >= 15 },
  { id: "level-5", icon: "🚀", title: "Seviye 5", description: "Seviye 5'e ulaş", condition: state => Math.floor(state.xp / 100) + 1 >= 5 },
  { id: "graduate", icon: "🏆", title: "JavaScript mezunu", description: "30 günlük planı bitir", condition: state => state.completedDays.length >= 30 }
];
const levels = ["Kaşif", "Çırak", "Uygulayıcı", "Geliştirici", "Usta", "Mimar", "Efsane"];
const DAY_XP = 30;
const STORAGE_KEY = "js-odyssey-accounts-v1";
const SESSION_KEY = "js-odyssey-session-v1";
const MAX_CHAT_MESSAGE_LENGTH = 4000;
const MAX_CHAT_HISTORY_MESSAGES = 6;
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
let authMode = "login";
let activeDay = 0;
let toastTimer;
let state = null;
let currentUser = null;
let chatHistory = [];
let chatConversations = [];
let activeConversationId = null;
let chatRequestPending = false;
let runnerFrame = null;
let runnerTimeout = null;
let runnerToken = null;
const runnerDocument = '<!doctype html><meta charset="utf-8"><script>window.addEventListener("message", async function(event) { if (event.source !== parent || !event.data || event.data.type !== "execute") return; const logs = []; const format = value => { if (typeof value === "string") return value; if (value instanceof Error) return value.name + ": " + value.message; try { const result = JSON.stringify(value); return result === undefined ? String(value) : result; } catch (error) { return String(value); } }; const write = (...values) => logs.push(values.map(format).join(" ")); const consoleProxy = { log: write, info: write, warn: write, error: write, debug: write }; try { const AsyncFunction = Object.getPrototypeOf(async function() {}).constructor; await new AsyncFunction("console", event.data.code)(consoleProxy); parent.postMessage({ type: "execution-result", token: event.data.token, output: logs.length ? logs.join("\\n") : "Kod hatasız çalıştı; konsola yazdırılacak çıktı yok." }, "*"); } catch (error) { parent.postMessage({ type: "execution-result", token: event.data.token, error: error && error.name ? error.name + ": " + error.message : String(error) }, "*"); } });<\/script>';

function todayKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function readAccounts() {
  try {
    const accounts = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return accounts && typeof accounts === "object" && !Array.isArray(accounts) ? accounts : {};
  } catch (error) {
    console.error("Hesap verileri okunamadı:", error);
    return {};
  }
}

function saveAccounts(accounts) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts));
  } catch (error) {
    showToast("Veriler kaydedilemedi. Tarayıcı depolama alanını kontrol et.");
    console.error("Hesap verileri kaydedilemedi:", error);
  }
}

async function hashPassword(password, salt) {
  if (!globalThis.crypto || !crypto.subtle) throw new Error("Güvenli parola doğrulama bu tarayıcıda desteklenmiyor. Uygulamayı localhost üzerinden aç.");
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: encoder.encode(salt), iterations: 120000, hash: "SHA-256" }, key, 256);
  return Array.from(new Uint8Array(bits), byte => byte.toString(16).padStart(2, "0")).join("");
}

function cleanState(saved) {
  const completedDays = Array.isArray(saved.completedDays) ? [...new Set(saved.completedDays.filter(day => Number.isInteger(day) && day >= 0 && day < curriculum.length))] : [];
  const taskChecks = saved.taskChecks && typeof saved.taskChecks === "object" ? saved.taskChecks : {};
  const activity = saved.activity && typeof saved.activity === "object" ? saved.activity : {};
  return {
    xp: Number.isFinite(saved.xp) && saved.xp >= 0 ? saved.xp : 0,
    completedDays,
    taskChecks,
    activity,
    lastActiveDate: typeof saved.lastActiveDate === "string" ? saved.lastActiveDate : "",
    currentStreak: Number.isInteger(saved.currentStreak) && saved.currentStreak >= 0 ? saved.currentStreak : 0,
    bestStreak: Number.isInteger(saved.bestStreak) && saved.bestStreak >= 0 ? saved.bestStreak : 0,
    earnedBadges: Array.isArray(saved.earnedBadges) ? saved.earnedBadges.filter(id => badgeDefinitions.some(badge => badge.id === id)) : []
  };
}

function persistState() {
  if (!currentUser || !state) return;
  const accounts = readAccounts();
  if (!accounts[currentUser.email]) return;
  accounts[currentUser.email].progress = state;
  saveAccounts(accounts);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function appendChatMessage(role, content, pending = false) {
  const message = document.createElement("article");
  const isUser = role === "user";
  message.className = `chat-message ${isUser ? "user-message" : "assistant-message"}${role === "error" ? " chat-error" : ""}${pending ? " chat-pending" : ""}`;
  const avatar = document.createElement("div");
  avatar.className = "chat-avatar";
  avatar.textContent = isUser ? (currentUser?.name.charAt(0).toUpperCase() || "S") : role === "error" ? "!" : "✳";
  const bubble = document.createElement("div");
  bubble.className = "chat-bubble";
  const text = document.createElement("p");
  text.textContent = content;
  bubble.appendChild(text);
  if (pending) {
    text.className = "typing-indicator";
    text.textContent = "Yanıt hazırlanıyor";
    text.setAttribute("aria-label", "Yapay zekâ yanıt hazırlıyor");
  }
  const time = document.createElement("span");
  time.className = "chat-time";
  time.textContent = "Şimdi";
  bubble.appendChild(time);
  message.append(avatar, bubble);
  $("#chatMessages").appendChild(message);
  $("#chatMessages").scrollTop = $("#chatMessages").scrollHeight;
  return message;
}

function createWelcomeMessage() {
  const message = document.createElement("article");
  message.className = "chat-message assistant-message";
  const avatar = document.createElement("div");
  avatar.className = "chat-avatar";
  avatar.textContent = "✳";
  const bubble = document.createElement("div");
  bubble.className = "chat-bubble";
  const heading = document.createElement("strong");
  const firstName = currentUser?.name.trim().split(/\s+/)[0] || "öğrenci";
  heading.textContent = `Merhaba, ${firstName}! Nasılsın?`;
  const paragraph = document.createElement("p");
  paragraph.textContent = "Bugün JavaScript'te ne öğrenmek istersin? Kavramları sade bir dille açıklar, istersen küçük kod örnekleriyle yardımcı olurum.";
  const time = document.createElement("span");
  time.className = "chat-time";
  time.textContent = "Şimdi";
  bubble.append(heading, paragraph, time);
  message.append(avatar, bubble);
  return message;
}

function loadChatConversations() {
  const account = currentUser ? readAccounts()[currentUser.email] : null;
  if (!account || !Array.isArray(account.chatConversations)) return [];
  return account.chatConversations
    .filter(conversation => conversation && typeof conversation.id === "string" && Array.isArray(conversation.messages))
    .map(conversation => {
      const messages = conversation.messages
        .filter(message => message && ["user", "assistant", "error"].includes(message.role) && typeof message.content === "string")
        .map(message => ({ role: message.role, content: message.content }));
      const context = Array.isArray(conversation.context)
        ? conversation.context
          .filter(message => message && ["user", "assistant"].includes(message.role) && typeof message.content === "string")
          .map(message => ({ role: message.role, content: message.content }))
        : messages.filter(message => message.role === "user" || message.role === "assistant");
      return {
        id: conversation.id,
        title: typeof conversation.title === "string" && conversation.title.trim() ? conversation.title.trim() : "Sohbet",
        updatedAt: Number.isFinite(conversation.updatedAt) ? conversation.updatedAt : 0,
        pinned: Boolean(conversation.pinned),
        archived: Boolean(conversation.archived),
        messages,
        context
      };
    })
    .filter(conversation => conversation.messages.length > 0)
    .sort((first, second) => {
      if (Boolean(first.pinned) !== Boolean(second.pinned)) return first.pinned ? -1 : 1;
      return second.updatedAt - first.updatedAt;
    });
}

function persistChatConversations() {
  if (!currentUser) return;
  const accounts = readAccounts();
  const account = accounts[currentUser.email];
  if (!account) return;
  account.chatConversations = chatConversations;
  saveAccounts(accounts);
}

let showArchivedChats = false;

function closeChatContextMenu() {
  const menu = $("#chatContextMenu");
  if (menu) menu.hidden = true;
}

function getChatContextMenu() {
  let menu = $("#chatContextMenu");
  if (menu) return menu;

  menu = document.createElement("div");
  menu.id = "chatContextMenu";
  menu.className = "chat-context-menu";
  menu.setAttribute("role", "menu");
  menu.hidden = true;
  document.body.appendChild(menu);

  document.addEventListener("click", event => {
    if (!menu.hidden && !menu.contains(event.target)) closeChatContextMenu();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeChatContextMenu();
  });
  window.addEventListener("resize", closeChatContextMenu);
  return menu;
}

function openChatContextMenu(event, conversationId) {
  event.preventDefault();
  if (chatRequestPending) return;
  const conversation = chatConversations.find(item => item.id === conversationId);
  if (!conversation) return;

  const menu = getChatContextMenu();
  menu.replaceChildren();

  const actions = [
    {
      label: conversation.pinned ? "Sabitlemeyi kaldır" : "Sabitle",
      onClick: () => togglePinConversation(conversation.id)
    },
    {
      label: "Yeniden adlandır",
      onClick: () => renameConversation(conversation.id)
    },
    {
      label: conversation.archived ? "Arşivden çıkar" : "Arşivle",
      onClick: () => toggleArchiveConversation(conversation.id)
    },
    {
      label: "Sil",
      danger: true,
      onClick: () => deleteConversation(conversation.id)
    }
  ];

  actions.forEach(action => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = `chat-context-item${action.danger ? " danger" : ""}`;
    item.setAttribute("role", "menuitem");
    item.textContent = action.label;
    item.addEventListener("click", () => {
      closeChatContextMenu();
      action.onClick();
    });
    menu.appendChild(item);
  });

  menu.hidden = false;
  menu.style.position = "fixed";
  menu.style.zIndex = "9999";
  const rect = menu.getBoundingClientRect();
  const left = Math.min(event.clientX, Math.max(8, window.innerWidth - rect.width - 8));
  const top = Math.min(event.clientY, Math.max(8, window.innerHeight - rect.height - 8));
  menu.style.left = `${left}px`;
  menu.style.top = `${top}px`;
}

function sortChatConversations() {
  chatConversations.sort((first, second) => {
    if (Boolean(first.pinned) !== Boolean(second.pinned)) return first.pinned ? -1 : 1;
    return second.updatedAt - first.updatedAt;
  });
}

function togglePinConversation(conversationId) {
  const conversation = chatConversations.find(item => item.id === conversationId);
  if (!conversation) return;
  conversation.pinned = !conversation.pinned;
  sortChatConversations();
  persistChatConversations();
  renderChatHistory();
  showToast(conversation.pinned ? "Sohbet sabitlendi." : "Sabitleme kaldırıldı.");
}

function renameConversation(conversationId) {
  const conversation = chatConversations.find(item => item.id === conversationId);
  if (!conversation) return;
  const nextTitle = window.prompt("Yeni sohbet adını yaz:", conversation.title);
  if (nextTitle === null) return;
  const trimmed = nextTitle.trim().slice(0, 80);
  if (!trimmed) return;
  conversation.title = trimmed;
  persistChatConversations();
  renderChatHistory();
  showToast("Sohbet yeniden adlandırıldı.");
}

function toggleArchiveConversation(conversationId) {
  const conversation = chatConversations.find(item => item.id === conversationId);
  if (!conversation) return;
  conversation.archived = !conversation.archived;
  if (conversation.archived && conversation.id === activeConversationId) {
    activeConversationId = null;
    chatHistory = [];
    $("#chatMessages").replaceChildren(createWelcomeMessage());
  }
  persistChatConversations();
  renderChatHistory();
  showToast(conversation.archived ? "Sohbet arşivlendi." : "Sohbet arşivden çıkarıldı.");
}

function deleteConversation(conversationId) {
  const index = chatConversations.findIndex(item => item.id === conversationId);
  if (index === -1) return;
  chatConversations.splice(index, 1);
  if (conversationId === activeConversationId) {
    activeConversationId = null;
    chatHistory = [];
    $("#chatMessages").replaceChildren(createWelcomeMessage());
  }
  persistChatConversations();
  renderChatHistory();
  showToast("Sohbet silindi.");
}

function formatChatTitle(title, pinned) {
  const words = title.trim().split(/\s+/).filter(Boolean);
  const shortTitle = words.length > 20 ? `${words.slice(0, 20).join(" ")}...` : title;
  return pinned ? `📌 ${shortTitle}` : shortTitle;
}

function createChatHistoryButton(conversation) {
  const row = document.createElement("div");
  row.className = "chat-history-row";

  const button = document.createElement("button");
  button.type = "button";
  button.className = `chat-history-item${conversation.id === activeConversationId ? " active" : ""}${conversation.pinned ? " pinned" : ""}`;
  button.textContent = formatChatTitle(conversation.title, conversation.pinned);
  button.title = `${conversation.title} (Seçenekler için sağ tıkla)`;
  button.disabled = chatRequestPending;
  if (conversation.id === activeConversationId) button.setAttribute("aria-current", "page");
  button.addEventListener("click", () => openChatConversation(conversation.id));
  button.addEventListener("contextmenu", event => openChatContextMenu(event, conversation.id));

  const moreButton = document.createElement("button");
  moreButton.type = "button";
  moreButton.className = "chat-history-more";
  moreButton.textContent = "⋮";
  moreButton.title = "Sohbet seçenekleri";
  moreButton.disabled = chatRequestPending;
  moreButton.addEventListener("click", event => {
    event.stopPropagation();
    openChatContextMenu(event, conversation.id);
  });

  row.append(button, moreButton);
  return row;
}

function renderChatHistory() {
  const list = $("#chatHistoryList");
  if (!list) return;
  list.replaceChildren();
  $("#newChatButton").disabled = chatRequestPending;

  const activeList = chatConversations.filter(conversation => !conversation.archived);
  const archivedList = chatConversations.filter(conversation => conversation.archived);

  if (!activeList.length && !archivedList.length) {
    const emptyState = document.createElement("p");
    emptyState.className = "chat-history-empty";
    emptyState.textContent = "Sohbetlerin burada görünecek.";
    list.appendChild(emptyState);
    return;
  }

  activeList.forEach(conversation => {
    list.appendChild(createChatHistoryButton(conversation));
  });

  if (archivedList.length) {
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "chat-archive-toggle";
    toggle.textContent = `${showArchivedChats ? "▾" : "▸"} Arşivlenenler (${archivedList.length})`;
    toggle.addEventListener("click", () => {
      showArchivedChats = !showArchivedChats;
      renderChatHistory();
    });
    list.appendChild(toggle);

    if (showArchivedChats) {
      archivedList.forEach(conversation => {
        list.appendChild(createChatHistoryButton(conversation));
      });
    }
  }
}

function startNewChat() {
  if (chatRequestPending) return;
  const previousConversationSaved = chatConversations.some(conversation => conversation.id === activeConversationId);
  activeConversationId = null;
  chatHistory = [];
  $("#chatMessages").replaceChildren(createWelcomeMessage());
  $("#chatInput").value = "";
  $("#chatCharCount").textContent = "0 / 4000";
  renderChatHistory();
  if (previousConversationSaved) showToast("Önceki sohbetin Geçmiş sohbetlerde duruyor.");
}

function openChatConversation(conversationId) {
  if (chatRequestPending) return;
  const conversation = chatConversations.find(item => item.id === conversationId);
  if (!conversation) return;
  activeConversationId = conversation.id;
  chatHistory = conversation.context.map(message => ({ ...message }));
  $("#chatMessages").replaceChildren();
  conversation.messages.forEach(message => appendChatMessage(message.role, message.content));
  $("#chatInput").value = "";
  $("#chatCharCount").textContent = "0 / 4000";
  renderChatHistory();
}

function getOrCreateActiveConversation(question) {
  let conversation = chatConversations.find(item => item.id === activeConversationId);
  if (!conversation) {
    const normalizedTitle = question.replace(/\s+/g, " ").trim();
    conversation = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
      title: normalizedTitle.length > 48 ? `${normalizedTitle.slice(0, 48)}…` : normalizedTitle,
      updatedAt: Date.now(),
      messages: [],
      context: []
    };
    chatConversations.unshift(conversation);
    activeConversationId = conversation.id;
  }
  return conversation;
}

function saveChatExchange(question, answer) {
  const conversation = getOrCreateActiveConversation(question);
  conversation.messages.push(
    { role: "user", content: question },
    { role: "assistant", content: answer }
  );
  conversation.context = chatHistory.map(message => ({ ...message }));
  conversation.updatedAt = Date.now();
  chatConversations.sort((first, second) => second.updatedAt - first.updatedAt);
  persistChatConversations();
  renderChatHistory();
}

function saveFailedChatExchange(question, errorMessage) {
  const conversation = getOrCreateActiveConversation(question);
  conversation.messages.push(
    { role: "user", content: question },
    { role: "error", content: errorMessage }
  );
  conversation.context = chatHistory.map(message => ({ ...message }));
  conversation.updatedAt = Date.now();
  chatConversations.sort((first, second) => second.updatedAt - first.updatedAt);
  persistChatConversations();
  renderChatHistory();
}

function resetChat() {
  chatHistory = [];
  chatConversations = loadChatConversations();
  activeConversationId = null;
  chatRequestPending = false;
  $("#chatMessages").replaceChildren(createWelcomeMessage());
  $("#chatInput").value = "";
  $("#chatCharCount").textContent = "0 / 4000";
  $("#sendChatButton").disabled = false;
  renderChatHistory();
}

async function handleChatSubmit(event) {
  event.preventDefault();
  const input = $("#chatInput");
  const question = input.value.trim();
  if (!question || $("#sendChatButton").disabled) return;
  const history = chatHistory.slice(-MAX_CHAT_HISTORY_MESSAGES).map(message => ({
    role: message.role,
    content: message.content.slice(-MAX_CHAT_MESSAGE_LENGTH)
  }));
  const studentName = currentUser?.name.split(/\s+/)[0] || "";
  appendChatMessage("user", question);
  input.value = "";
  $("#chatCharCount").textContent = "0 / 4000";
  $("#sendChatButton").disabled = true;
  chatRequestPending = true;
  renderChatHistory();
  const pending = appendChatMessage("assistant", "", true);
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: question, history, studentName })
    });
    const contentType = response.headers.get("Content-Type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      throw new Error("AI API'si bulunamadı. Proje klasöründe `python server.py` çalıştır ve sayfayı http://127.0.0.1:8000 adresinden aç; `python -m http.server` API'yi başlatmaz.");
    }
    let result;
    try {
      result = await response.json();
    } catch (error) {
      throw new Error("AI sunucusu JSON yanıtı veremedi. `python server.py` sürecini yeniden başlatıp tekrar dene.");
    }
    if (!response.ok) throw new Error(result.error || `Sunucu isteği başarısız oldu (${response.status}).`);
    if (typeof result.answer !== "string" || !result.answer.trim()) throw new Error("Yapay zekâ boş yanıt verdi. Tekrar deneyebilirsin.");
    pending.remove();
    appendChatMessage("assistant", result.answer);
    chatHistory.push({ role: "user", content: question }, { role: "assistant", content: result.answer });
    saveChatExchange(question, result.answer);
  } catch (error) {
    console.error("AI öğretmen isteği başarısız:", error);
    pending.remove();
    const errorMessage = error instanceof TypeError
      ? "Python sunucusuna ulaşılamadı. `python server.py` sürecini başlatıp tekrar dene."
      : error.message || "Yanıt alınamadı. Biraz sonra tekrar dene.";
    appendChatMessage("error", errorMessage);
    saveFailedChatExchange(question, errorMessage);
  } finally {
    chatRequestPending = false;
    $("#sendChatButton").disabled = false;
    renderChatHistory();
    input.focus();
  }
}

function setAuthMode(mode) {
  authMode = mode;
  const signup = mode === "signup";
  $("#nameField").classList.toggle("hidden", !signup);
  $("#nameInput").required = signup;
  $("#passwordInput").autocomplete = signup ? "new-password" : "current-password";
  $("#authTitle").textContent = signup ? "Hesabını oluştur" : "Tekrar hoş geldin";
  $("#authSubtitle").textContent = signup ? "30 günlük JavaScript yolculuğuna bugün başla." : "Öğrenme yolculuğuna kaldığın yerden devam et.";
  $("#authSubmitText").textContent = signup ? "Yolculuğa başla" : "Giriş yap";
  $("#authError").textContent = "";
  $$(".auth-tab").forEach(tab => {
    const active = tab.dataset.authMode === mode;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
}

function showAuth(mode = "login") {
  $("#publicView").classList.add("hidden");
  $("#authView").classList.remove("hidden");
  setAuthMode(mode);
  window.scrollTo(0, 0);
}

function showPublic(section = "home") {
  $("#authView").classList.add("hidden");
  $("#appView").classList.add("hidden");
  $("#publicView").classList.remove("hidden");
  $("#publicLoginButton").classList.toggle("hidden", Boolean(currentUser));
  $("#publicSignupButton").classList.toggle("hidden", Boolean(currentUser));
  $("#returnToPanelButton").classList.toggle("hidden", !currentUser);
  $$("[data-open-auth]").forEach(button => button.classList.toggle("hidden", Boolean(currentUser)));
  $("#publicNav").classList.remove("open");
  $("#publicMenuToggle").setAttribute("aria-expanded", "false");
  if (section === "home") window.scrollTo(0, 0);
  else requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView({ behavior: "smooth", block: "start" }));
}

function returnToPanel() {
  if (!currentUser) {
    showAuth("login");
    return;
  }
  $("#publicView").classList.add("hidden");
  $("#appView").classList.remove("hidden");
  navigate("overview");
}

function handleContactSubmit(event) {
  event.preventDefault();
  $("#contactStatus").textContent = "Form kontrol edildi. Bu demo sürümde mesaj sunucuya iletilmedi.";
}

async function handleAuth(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const email = String(form.get("email") || "").trim().toLowerCase();
  const password = String(form.get("password") || "");
  const name = String(form.get("name") || "").trim();
  const accounts = readAccounts();
  const error = $("#authError");
  if (!email || password.length < 6) {
    error.textContent = "Geçerli bir e-posta ve en az 6 karakterli şifre gir.";
    return;
  }
  if (authMode === "signup") {
    if (!name) {
      error.textContent = "Devam etmek için adını gir.";
      return;
    }
    if (accounts[email]) {
      error.textContent = "Bu e-posta ile bir hesap zaten var. Giriş yapmayı dene.";
      return;
    }
    try {
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const saltHex = Array.from(salt, byte => byte.toString(16).padStart(2, "0")).join("");
      accounts[email] = { name, passwordSalt: saltHex, passwordHash: await hashPassword(password, saltHex), progress: cleanState({}) };
      saveAccounts(accounts);
    } catch (hashError) {
      error.textContent = hashError.message || "Hesap oluşturulamadı. Tekrar dene.";
      return;
    }
  } else {
    if (!accounts[email]) {
      error.textContent = "E-posta veya şifre hatalı.";
      return;
    }
    try {
      if (await hashPassword(password, accounts[email].passwordSalt) !== accounts[email].passwordHash) {
        error.textContent = "E-posta veya şifre hatalı.";
        return;
      }
    } catch (hashError) {
      error.textContent = hashError.message || "Giriş yapılamadı. Tekrar dene.";
      return;
    }
  }
  if (!accounts[email]) return;
  try {
    sessionStorage.setItem(SESSION_KEY, email);
  } catch (storageError) {
    console.error("Oturum kaydedilemedi:", storageError);
  }
  enterApp(email);
}

function enterApp(email) {
  const accounts = readAccounts();
  const account = accounts[email];
  if (!account) return;
  currentUser = { email, name: account.name || "Öğrenci" };
  state = cleanState(account.progress || {});
  expireStreakIfNeeded();
  $("#authView").classList.add("hidden");
  $("#publicView").classList.add("hidden");
  $("#appView").classList.remove("hidden");
  $("#sidebarName").textContent = currentUser.name;
  $("#welcomeName").textContent = currentUser.name.split(/\s+/)[0];
  resetChat();
  $("#sidebarAvatar").textContent = currentUser.name.charAt(0).toUpperCase();
  $("#topAvatar").textContent = currentUser.name.charAt(0).toUpperCase();
  const now = new Date();
  $("#currentDate").textContent = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric" }).format(now);
  $("#todayLabel").textContent = new Intl.DateTimeFormat("tr-TR", { weekday: "long", day: "numeric", month: "long" }).format(now).toLocaleUpperCase("tr-TR");
  renderApp();
  navigate("overview");
}

function logout() {
  try { sessionStorage.removeItem(SESSION_KEY); } catch (error) { console.error("Oturum kapatılamadı:", error); }
  resetChat();
  currentUser = null;
  state = null;
  $("#authForm").reset();
  showPublic("home");
}

function getTaskChecks(dayIndex) {
  const checks = state.taskChecks[dayIndex];
  return Array.isArray(checks) ? checks : [];
}

function getUnlockedDay() {
  let day = 0;
  while (day < curriculum.length && state.completedDays.includes(day)) day++;
  return Math.min(day, curriculum.length - 1);
}

function renderTodayTasks() {
  const dayIndex = getUnlockedDay();
  const lesson = getActiveCurriculum()[dayIndex];
  const checks = getTaskChecks(dayIndex);
  $("#todayTopic").textContent = `Gün ${String(dayIndex + 1).padStart(2, "0")} · ${lesson.title}`;
  $("#taskCount").textContent = `${checks.length} / ${lesson.tasks.length}`;
  $("#todayTasks").innerHTML = lesson.tasks.map((task, index) => `
    <label class="today-task">
      <input type="checkbox" data-task-day="${dayIndex}" data-task-index="${index}" ${checks.includes(index) ? "checked" : ""} aria-label="${escapeHTML(task)}">
      <span class="task-check">✓</span><span class="task-label">${escapeHTML(task)}</span>
    </label>`).join("");
  $("#todayLessonButton").textContent = state.completedDays.includes(dayIndex) ? "Dersi tekrar gör →" : "Dersi aç →";
  $("#todayLessonButton").dataset.day = String(dayIndex);
}

function renderRoadmapPreview() {
  const start = Math.min(getUnlockedDay(), curriculum.length - 1);
  const lastDay = curriculum.length - 1;
  const days = [start, Math.min(start + 1, lastDay), Math.min(start + 2, lastDay)];
  $("#roadmapPreviewContent").innerHTML = days.map((day, index) => `
    <div class="preview-day ${state.completedDays.includes(day) ? "done" : ""}" data-open-day="${day}">
      <span class="preview-number">${state.completedDays.includes(day) ? "✓" : String(day + 1).padStart(2, "0")}</span>
      <div><strong>${escapeHTML(getActiveCurriculum()[day].title)}</strong><span>${index === 0 && !state.completedDays.includes(day) ? "Sıradaki ders" : `Gün ${String(day + 1).padStart(2, "0")} · ${escapeHTML(getActiveCurriculum()[day].category)}`}</span></div>
    </div>`).join("");
}

function renderBadges() {
  const earned = new Set(state.earnedBadges);
  const markup = badgeDefinitions.map(badge => `
    <article class="badge-card ${earned.has(badge.id) ? "" : "locked"}" title="${escapeHTML(badge.description)}">
      <div class="badge-art">${badge.icon}</div><div><strong>${escapeHTML(badge.title)}</strong><span>${earned.has(badge.id) ? "Kazanıldı" : escapeHTML(badge.description)}</span></div>
    </article>`).join("");
  $("#badgePreview").innerHTML = badgeDefinitions.slice(0, 4).map(badge => `
    <article class="badge-card ${earned.has(badge.id) ? "" : "locked"}" title="${escapeHTML(badge.description)}">
      <div class="badge-art">${badge.icon}</div><div><strong>${escapeHTML(badge.title)}</strong><span>${earned.has(badge.id) ? "Kazanıldı" : escapeHTML(badge.description)}</span></div>
    </article>`).join("");
  $("#achievementGrid").innerHTML = markup;
  $("#achievementCount").textContent = `${state.earnedBadges.length} / ${badgeDefinitions.length}`;
  $("#badgeNavCount").textContent = String(state.earnedBadges.length);
}

function renderChart() {
  const canvas = $("#progressChart");
  const rect = canvas.getBoundingClientRect();
  if (!rect.width) return;
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(rect.width * ratio);
  canvas.height = Math.round(108 * ratio);
  const context = canvas.getContext("2d");
  context.scale(ratio, ratio);
  const days = [];
  for (let offset = 6; offset >= 0; offset--) {
    const date = new Date();
    date.setDate(date.getDate() - offset);
    const key = todayKey(date);
    days.push({ key, date, xp: Number(state.activity[key]) || 0 });
  }
  const max = Math.max(100, ...days.map(day => day.xp));
  const width = rect.width;
  const height = 100;
  const left = 5, right = 5, top = 7, bottom = 8;
  const plotWidth = width - left - right;
  context.clearRect(0, 0, width, 108);
  for (let i = 0; i < 3; i++) {
    const y = top + ((height - top - bottom) / 2) * i;
    context.beginPath();
    context.setLineDash([3, 4]);
    context.strokeStyle = "#2b2e3a";
    context.lineWidth = 1;
    context.moveTo(left, y);
    context.lineTo(width - right, y);
    context.stroke();
  }
  context.setLineDash([]);
  const points = days.map((day, index) => ({
    x: left + (plotWidth / 6) * index,
    y: height - bottom - (day.xp / max) * (height - top - bottom),
    xp: day.xp
  }));
  context.beginPath();
  points.forEach((point, index) => index ? context.lineTo(point.x, point.y) : context.moveTo(point.x, point.y));
  context.lineTo(points[points.length - 1].x, height - bottom);
  context.lineTo(points[0].x, height - bottom);
  context.closePath();
  const gradient = context.createLinearGradient(0, top, 0, height);
  gradient.addColorStop(0, "rgba(164,138,255,.24)");
  gradient.addColorStop(1, "rgba(164,138,255,0)");
  context.fillStyle = gradient;
  context.fill();
  context.beginPath();
  points.forEach((point, index) => index ? context.lineTo(point.x, point.y) : context.moveTo(point.x, point.y));
  context.strokeStyle = "#ae96ff";
  context.lineWidth = 2;
  context.lineJoin = "round";
  context.stroke();
  points.forEach((point, index) => {
    context.beginPath();
    context.arc(point.x, point.y, index === points.length - 1 ? 3.2 : 2.4, 0, Math.PI * 2);
    context.fillStyle = "#c8b5ff";
    context.fill();
    context.strokeStyle = "#171923";
    context.lineWidth = 2;
    context.stroke();
  });
  $("#chartLabels").innerHTML = days.map((day, index) => `<span class="${index === 6 ? "today" : ""}">${new Intl.DateTimeFormat("tr-TR", { weekday: "short" }).format(day.date).replace(".", "")}</span>`).join("");
  $("#chartTotal").textContent = `Bu hafta ${days.reduce((sum, day) => sum + day.xp, 0)} XP`;
}

function renderStats() {
  const level = Math.floor(state.xp / 100) + 1;
  const levelIndex = Math.min(level - 1, levels.length - 1);
  const levelProgress = state.xp % 100;
  const completed = state.completedDays.length;
  $("#xpValue").textContent = String(state.xp);
  $("#streakValue").textContent = String(state.currentStreak);
  $("#topStreak").textContent = String(state.currentStreak);
  $("#completedValue").textContent = String(completed);
  $("#levelValue").textContent = String(level);
  $("#levelName").textContent = levels[levelIndex];
  $("#xpUntilNext").textContent = level >= levels.length ? "En üst seviyeye ulaştın!" : `Seviye atlamak için ${100 - levelProgress} XP`;
  $("#completionFoot").textContent = completed ? `${Math.round(completed / curriculum.length * 100)}% yol tamamlandı` : "İlk adımını at";
  $(".sidebar-user .user-meta span").textContent = `${levels[levelIndex]} · Seviye ${level}`;
  $("#heroProgressText").textContent = `${completed} / ${curriculum.length} gün tamamlandı`;
  $("#heroProgressPercent").textContent = `${Math.round(completed / curriculum.length * 100)}%`;
  $("#heroProgressBar").style.width = `${completed / curriculum.length * 100}%`;
  $("#levelProgressBar").style.width = `${levelProgress}%`;
  $("#heroTitle").innerHTML = completed >= curriculum.length ? "Başardın.<br>Şimdi üret." : completed ? "Harika gidiyorsun.<br>Devam et." : "Kod yazmaya<br>bugün başla.";
  $("#heroDescription").textContent = completed >= getActiveCurriculum().length ? "30 günlük yolculuğu tamamladın. Sıradaki adım: kendi projen." : completed ? `Sıradaki ders: ${getActiveCurriculum()[getUnlockedDay()].title}. İlerlemeni koru!` : "Küçük adımlarla temellerden ileri seviye projelere ilerle.";
}

function renderRoadmap() {
  const activeTrack = getActiveTrack();
  const activeCurriculum = getActiveCurriculum();
  const trackNames = { html: "HTML", css: "CSS", js: "JavaScript" };
  const subtitle = $("#roadmapSubtitle");
  if (subtitle) subtitle.textContent = `Temellerden ileri seviyeye, 30 günlük ${trackNames[activeTrack]} yolculuğun.`;
  $$("[data-switch-track]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.switchTrack === activeTrack);
  });

  $("#roadmapDone").textContent = String(state.completedDays.length);
  $("#roadmapProgress").style.width = `${state.completedDays.length / activeCurriculum.length * 100}%`;
  const unlocked = getUnlockedDay();
  const unitSize = 5;
  const offsets = [0, 44, 68, 44, 0, -44, -68, -44];
  const units = [];

  for (let start = 0; start < activeCurriculum.length; start += unitSize) {
    const unitIndex = Math.floor(start / unitSize) + 1;
    const slice = activeCurriculum.slice(start, start + unitSize);
    const unitCategory = slice[0]?.category || `Ünite ${unitIndex}`;
    const unitColorClass = `duo-unit-${((unitIndex - 1) % 4) + 1}`;

    const nodesHtml = slice.map((lesson, localIndex) => {
      const index = start + localIndex;
      const done = state.completedDays.includes(index);
      const isCurrent = index === unlocked && !done;
      const available = index <= unlocked || done;
      const offset = offsets[index % offsets.length];
      const stateClass = done ? "done" : isCurrent ? "current" : "locked";
      const icon = done ? "✓" : isCurrent ? "★" : "🔒";

      return `<div class="duo-node-wrap" style="--duo-offset: ${offset}px">
        ${isCurrent ? `<div class="duo-start-pill">BAŞLA</div>` : ""}
        <button
          type="button"
          class="duo-node-btn ${stateClass}"
          data-open-day="${available ? index : ""}"
          aria-label="Gün ${index + 1}: ${escapeHTML(lesson.title)}"
          ${available ? "" : 'aria-disabled="true"'}
          title="Gün ${index + 1}: ${escapeHTML(lesson.title)} (${done ? "Tamamlandı" : isCurrent ? "Sıradaki ders" : "Kilitli"})"
        >
          <span class="duo-node-icon">${icon}</span>
        </button>
        <div class="duo-node-caption">
          <span class="duo-node-day">Gün ${String(index + 1).padStart(2, "0")}</span>
          <strong class="duo-node-title">${escapeHTML(lesson.title)}</strong>
        </div>
      </div>`;
    }).join("");

    const allFiveDone = slice.every((_, localIndex) => state.completedDays.includes(start + localIndex));
    const unitPassed = Array.isArray(state.passedUnits) && state.passedUnits.includes(`${activeTrack}-${unitIndex}`);
    const testOffset = offsets[(start + slice.length) % offsets.length];
    const testStateClass = unitPassed ? "done" : allFiveDone ? "current" : "locked";
    const testNodeHtml = `<div class="duo-node-wrap" style="--duo-offset: ${testOffset}px">
      ${allFiveDone && !unitPassed ? `<div class="duo-start-pill">SINAV</div>` : ""}
      <button
        type="button"
        class="duo-node-btn ${testStateClass}"
        ${allFiveDone ? `data-unit-test="${unitIndex}" data-unit-start="${start}" data-unit-len="${slice.length}"` : 'aria-disabled="true"'}
        title="Ünite ${unitIndex} Sınavı (${unitPassed ? "Geçildi" : allFiveDone ? "Hazır" : "Önce 5 adımı tamamla"})"
      >
        <span class="duo-node-icon">${unitPassed ? "🏆" : allFiveDone ? "📝" : "🔒"}</span>
      </button>
      <div class="duo-node-caption">
        <span class="duo-node-day">Adım 6 · Sınav</span>
        <strong class="duo-node-title">Ünite ${unitIndex} Testi</strong>
      </div>
    </div>`;

    units.push(`<section class="duo-unit ${unitColorClass}">
      <header class="duo-unit-banner">
        <div>
          <span class="duo-unit-kicker">ÜNİTE ${unitIndex}</span>
          <h3>${escapeHTML(unitCategory)}</h3>
        </div>
        <span class="duo-unit-badge">✦ ${slice.length * DAY_XP} XP</span>
      </header>
      <div class="duo-path">${nodesHtml}${testNodeHtml}</div>
    </section>`);
  }

  $("#roadmapList").innerHTML = units.join("");
}

function renderApp() {
  syncTrackState();
  renderStats();
  renderTodayTasks();
  renderRoadmapPreview();
  renderBadges();
  renderRoadmap();
  renderChart();
  renderProfile();
  maybeOpenOnboarding();
}

function navigate(section) {
  const valid = ["overview", "assistant", "roadmap", "achievements", "profile", "story"].includes(section) ? section : "overview";
  $$(".page-section").forEach(page => page.classList.add("hidden"));
  $(`#${valid}Section`).classList.remove("hidden");
  $$(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.section === valid));
  $("#breadcrumbName").textContent = { overview: "Ana sayfa", assistant: "AI öğretmen", roadmap: "Öğrenme planı", achievements: "Rozetler", profile: "Profilim", story: "Proje Hikayesi" }[valid];
  try { sessionStorage.setItem("kodingo-active-section", valid); } catch {}
  $("#sidebar").classList.remove("open");
  if (valid === "overview") requestAnimationFrame(renderChart);
}

function initializeScrollReveals() {
  if (!("IntersectionObserver" in window)) return;
  const revealItems = $$("[data-reveal]");
  if (!revealItems.length) return;
  document.documentElement.classList.add("html-reveals");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -32px 0px" });
  revealItems.forEach(item => observer.observe(item));

  const sections = ["home", "about", "contact"].map(id => document.getElementById(id));
  const navObserver = new IntersectionObserver(entries => {
    const activeSection = entries
      .filter(entry => entry.isIntersecting)
      .sort((left, right) => left.boundingClientRect.top - right.boundingClientRect.top)[0];
    if (!activeSection) return;
    $$(".public-nav-link").forEach(link => {
      link.classList.toggle("active", link.hash === `#${activeSection.target.id}`);
    });
  }, { rootMargin: "-80px 0px -160px 0px", threshold: 0 });
  sections.forEach(section => {
    if (section) navObserver.observe(section);
  });
}

function stopExerciseRunner() {
  clearTimeout(runnerTimeout);
  runnerTimeout = null;
  runnerToken = null;
  if (runnerFrame) {
    runnerFrame.remove();
    runnerFrame = null;
  }
}

function setExerciseOutput(message, status, stateName = "") {
  $("#exerciseOutput").textContent = message;
  $("#exerciseStatus").textContent = status;
  if (stateName) $("#exerciseStatus").dataset.state = stateName;
  else delete $("#exerciseStatus").dataset.state;
}

function finishExerciseRun(message, status, stateName) {
  stopExerciseRunner();
  $("#runExerciseButton").disabled = false;
  setExerciseOutput(message, status, stateName);
}

function runExercise() {
  const code = $("#exerciseEditor").value;
  const track = getActiveTrack();
  if (!code.trim()) {
    setExerciseOutput(`Önce editöre ${track.toUpperCase()} kodu yaz veya örnek kodu yükle.`, "Kod bekleniyor", "error");
    $("#exerciseEditor").focus();
    return;
  }
  if (track === "html") {
    if (/<[^>]+>/.test(code)) {
      setExerciseOutput("Harika! HTML kodun geçerli görünüyor ✓", "Başarılı", "success");
    } else {
      setExerciseOutput("Geçerli bir HTML etiketi yaz (ör. <h1>Merhaba</h1>).", "Kontrol et", "error");
    }
    return;
  }
  if (track === "css") {
    if (/\{[^}]*\}/.test(code)) {
      setExerciseOutput("Harika! CSS kuralın geçerli görünüyor ✓", "Başarılı", "success");
    } else {
      setExerciseOutput("Geçerli bir CSS kuralı yaz (ör. h1 { color: red; }).", "Kontrol et", "error");
    }
    return;
  }
  stopExerciseRunner();
  const frame = document.createElement("iframe");
  frame.className = "exercise-runner";
  frame.title = "JavaScript alıştırma kodu için yalıtılmış çalıştırma alanı";
  frame.setAttribute("sandbox", "allow-scripts");
  frame.srcdoc = runnerDocument;
  runnerFrame = frame;
  runnerToken = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const token = runnerToken;
  $("#runExerciseButton").disabled = true;
  setExerciseOutput("Kodun çalıştırılıyor…", "Çalıştırılıyor");
  frame.addEventListener("load", () => {
    if (runnerFrame !== frame || runnerToken !== token) return;
    frame.contentWindow.postMessage({ type: "execute", token, code }, "*");
  });
  document.body.appendChild(frame);
  runnerTimeout = setTimeout(() => {
    if (runnerFrame === frame && runnerToken === token) {
      finishExerciseRun("Kod 2 saniyede tamamlanmadı. Sonsuz döngü olmadığını kontrol edip tekrar dene.", "Süre aşıldı", "error");
    }
  }, 2000);
}

function handleExerciseMessage(event) {
  if (!runnerFrame || event.source !== runnerFrame.contentWindow) return;
  const result = event.data;
  if (!result || result.type !== "execution-result" || result.token !== runnerToken) return;
  if (typeof result.error === "string") {
    finishExerciseRun(result.error, "Kodda hata var", "error");
    return;
  }
  finishExerciseRun(typeof result.output === "string" ? result.output : "Kod çalıştı.", "Başarıyla çalıştı", "success");
}

function openLesson(index) {
  if (!Number.isInteger(index) || index < 0 || index >= curriculum.length) return;
  if (!state.completedDays.includes(index) && index > getUnlockedDay()) {
    showToast("Önce önceki günün dersini tamamla.");
    return;
  }
  activeDay = index;
  const lesson = getActiveCurriculum()[index];
  const langBadge = $(".exercise-language");
  if (langBadge) langBadge.textContent = { html: "HTML", css: "CSS", js: "JAVASCRIPT" }[getActiveTrack()];
  const done = state.completedDays.includes(index);
  $("#lessonDayLabel").textContent = `GÜN ${String(index + 1).padStart(2, "0")}`;
  $("#lessonXP").textContent = done ? "✓ Tamamlandı" : `✦ ${DAY_XP} XP`;
  $("#lessonCategory").textContent = lesson.category;
  $("#lessonTitle").textContent = lesson.title;
  $("#lessonIntro").textContent = lesson.intro;
  $("#lessonConcept").textContent = lesson.concept;
  $("#lessonCode").textContent = lesson.code;
  $("#exerciseEditor").value = "";
  setExerciseOutput("Çalıştırdığında kodunun çıktısı burada görünecek.", "Henüz çalıştırılmadı");
  $("#runExerciseButton").disabled = false;
  $("#lessonChallenge").textContent = lesson.challenge;
  $("#challengeHint").textContent = lesson.hint;
  $("#challengeHint").classList.add("hidden");
  $("#challengeReveal").textContent = "İpucu ↗";
  $("#lessonStatus").textContent = done ? "Bu dersi tamamladın. Tekrar göz atabilirsin." : "Görevlerini tamamlayarak XP kazan";
  $("#completeLessonButton").disabled = done;
  $("#completeLessonButton").innerHTML = done ? "Tamamlandı ✓" : "Dersi tamamla <span>✓</span>";
  $("#lessonModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
  $("#modalClose")?.focus();
}

function closeLesson() {
  stopExerciseRunner();
  $("#runExerciseButton").disabled = false;
  $("#lessonModal").classList.add("hidden");
  document.body.style.overflow = "";
}

function updateStreak(date) {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  if (state.lastActiveDate === date) return;
  if (state.lastActiveDate === todayKey(yesterday)) state.currentStreak += 1;
  else state.currentStreak = 1;
  state.lastActiveDate = date;
  state.bestStreak = Math.max(state.bestStreak, state.currentStreak);
}

function expireStreakIfNeeded() {
  if (!state.lastActiveDate) return;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  if (state.lastActiveDate !== todayKey() && state.lastActiveDate !== todayKey(yesterday)) {
    state.currentStreak = 0;
    persistState();
  }
}

function completeLesson() {
  if (state.completedDays.includes(activeDay)) return;
  const day = activeDay;
  state.completedDays.push(day);
  state.completedDays.sort((a, b) => a - b);
  state.xp += DAY_XP;
  const date = todayKey();
  state.activity[date] = (Number(state.activity[date]) || 0) + DAY_XP;
  updateStreak(date);
  const newlyEarned = [];
  badgeDefinitions.forEach(badge => {
    if (!state.earnedBadges.includes(badge.id) && badge.condition(state)) {
      state.earnedBadges.push(badge.id);
      newlyEarned.push(badge.title);
    }
  });
  persistState();
  renderApp();
  $("#lessonXP").textContent = "✓ Tamamlandı";
  $("#lessonStatus").textContent = `Harika! ${DAY_XP} XP kazandın.`;
  $("#completeLessonButton").disabled = true;
  $("#completeLessonButton").textContent = "Tamamlandı ✓";
  if (state.completedDays.length === curriculum.length) {
    showToast(`Tebrikler! 30 günlük JavaScript yolculuğunu tamamladın ve ${DAY_XP} XP kazandın.`);
  } else {
    showToast(newlyEarned.length ? `Ders tamamlandı! ${DAY_XP} XP ve "${newlyEarned.join(", ")}" rozeti kazandın.` : `Ders tamamlandı! ${DAY_XP} XP kazandın.`);
  }
}

function handleTaskToggle(event) {
  const input = event.target.closest("[data-task-day]");
  if (!input) return;
  const day = Number(input.dataset.taskDay);
  const taskIndex = Number(input.dataset.taskIndex);
  const checks = new Set(getTaskChecks(day));
  if (input.checked) checks.add(taskIndex);
  else checks.delete(taskIndex);
  state.taskChecks[day] = [...checks];
  persistState();
  renderTodayTasks();
  if (checks.size === getActiveCurriculum()[day].tasks.length && !state.completedDays.includes(day)) {
    showToast("Tüm görevler tamamlandı. Dersi açıp XP'ni al!");
  }
}

function bindEvents() {
  $$("[data-open-auth]").forEach(button => button.addEventListener("click", () => showAuth(button.dataset.openAuth)));
  $("#backToHomeButton").addEventListener("click", () => showPublic("home"));
  $$("[data-back-to-home]").forEach(link => link.addEventListener("click", event => {
    event.preventDefault();
    showPublic("home");
  }));
  $("#contactForm").addEventListener("submit", handleContactSubmit);
  $("#returnToPanelButton").addEventListener("click", returnToPanel);
  $("#returnToSiteButton").addEventListener("click", () => showPublic("home"));
  $$("[data-app-home]").forEach(link => link.addEventListener("click", event => {
    event.preventDefault();
    navigate("overview");
  }));
  $("#chatForm").addEventListener("submit", handleChatSubmit);
  $("#newChatButton").addEventListener("click", startNewChat);
  $("#newChatButton").addEventListener("click", startNewChat);
  $("#chatInput").addEventListener("input", event => {
    $("#chatCharCount").textContent = `${event.currentTarget.value.length} / ${MAX_CHAT_MESSAGE_LENGTH}`;
  });
  $("#chatInput").addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      $("#chatForm").requestSubmit();
    }
  });
  $$(".suggested-prompts [data-prompt]").forEach(button => button.addEventListener("click", () => {
    $("#chatInput").value = button.dataset.prompt;
    $("#chatCharCount").textContent = `${button.dataset.prompt.length} / ${MAX_CHAT_MESSAGE_LENGTH}`;
    $("#chatInput").focus();
  }));
  $("#publicMenuToggle").addEventListener("click", () => {
    const open = $("#publicNav").classList.toggle("open");
    $("#publicMenuToggle").setAttribute("aria-expanded", String(open));
  });
  $("#publicNav").addEventListener("click", event => {
    const link = event.target.closest('a[href^="#"]');
    if (link) {
      $$(".public-nav-link").forEach(navLink => navLink.classList.toggle("active", navLink === link));
      $("#publicNav").classList.remove("open");
      $("#publicMenuToggle").setAttribute("aria-expanded", "false");
    }
  });
  $$(".auth-tab").forEach(tab => tab.addEventListener("click", () => setAuthMode(tab.dataset.authMode)));
  $("#authForm").addEventListener("submit", handleAuth);
  $("#logoutButton").addEventListener("click", logout);
  $("#menuToggle").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
  $$(".nav-link").forEach(link => link.addEventListener("click", event => {
    event.preventDefault();
    navigate(link.dataset.section);
  }));
  $$("[data-navigate]").forEach(button => button.addEventListener("click", () => navigate(button.dataset.navigate)));
  $("#continueButton").addEventListener("click", () => openLesson(getUnlockedDay()));
  $("#todayLessonButton").addEventListener("click", event => openLesson(Number(event.currentTarget.dataset.day)));
  $("#todayTasks").addEventListener("change", handleTaskToggle);
  $("#roadmapPreviewContent").addEventListener("click", event => {
    const day = event.target.closest("[data-open-day]");
    if (day) openLesson(Number(day.dataset.openDay));
  });
  $("#roadmapList").addEventListener("click", event => {
    const card = event.target.closest("[data-open-day]");
    if (card && card.dataset.openDay !== "") openLesson(Number(card.dataset.openDay));
  });
  $$("[data-close-modal]").forEach(element => element.addEventListener("click", closeLesson));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !$("#lessonModal").classList.contains("hidden")) closeLesson();
  });
  $("#completeLessonButton").addEventListener("click", completeLesson);
  $("#runExerciseButton").addEventListener("click", runExercise);
  $("#loadExampleButton").addEventListener("click", () => {
    $("#exerciseEditor").value = $("#lessonCode").textContent;
    setExerciseOutput("Örnek kod yüklendi. İstersen değiştirip çalıştır.", "Düzenlemeye hazır");
    $("#exerciseEditor").focus();
  });
  $("#exerciseEditor").addEventListener("keydown", event => {
    if (event.key === "Tab") {
      event.preventDefault();
      const editor = event.currentTarget;
      const start = editor.selectionStart;
      const end = editor.selectionEnd;
      editor.setRangeText("  ", start, end, "end");
    }
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      runExercise();
    }
  });
  window.addEventListener("message", handleExerciseMessage);
  $("#challengeReveal").addEventListener("click", () => {
    const hint = $("#challengeHint");
    hint.classList.toggle("hidden");
    $("#challengeReveal").textContent = hint.classList.contains("hidden") ? "İpucu ↗" : "İpucunu gizle ↑";
  });
  $("#copyCodeButton").addEventListener("click", async event => {
    try {
      await navigator.clipboard.writeText($("#lessonCode").textContent);
      event.currentTarget.textContent = "Kopyalandı ✓";
      setTimeout(() => { event.currentTarget.textContent = "Kodu kopyala"; }, 1600);
    } catch (error) {
      console.error("Kod panoya kopyalanamadı:", error);
      showToast("Panoya kopyalama desteklenmiyor. Kodu seçip kopyalayabilirsin.");
    }
  });
  window.addEventListener("resize", () => {
    if (state && !$("#overviewSection").classList.contains("hidden")) renderChart();
  });
  initializeScrollReveals();
}

bindEvents();

let onboardingStep = 1;
let onboardingTrack = "js";

function renderOnboardingStep() {
  const modal = $("#onboardingModal");
  if (!modal) return;
  [1, 2, 3].forEach(step => {
    const el = $(`#onboardingStep${step}`);
    if (el) el.classList.toggle("hidden", step !== onboardingStep);
  });
  $("#onboardingProgressBar").style.width = `${(onboardingStep / 3) * 100}%`;
  $("#onboardingStepLabel").textContent = `Adım ${onboardingStep} / 3`;
  $("#onboardingBackBtn").style.visibility = onboardingStep === 1 ? "hidden" : "visible";
  $("#onboardingNextBtn").textContent = onboardingStep === 3 ? "Başla 🚀" : "Devam et →";
}

function maybeOpenOnboarding() {
  if (!currentUser) return;
  const accounts = readAccounts();
  const account = accounts[currentUser.email];
  if (!account || account.onboardingDone) return;
  onboardingStep = 1;
  onboardingTrack = account.track || "js";
  $$(".onboarding-track-card").forEach(card => {
    card.classList.toggle("selected", card.dataset.track === onboardingTrack);
  });
  $("#onboardingNameInput").value = account.name || "";
  $("#onboardingAgeInput").value = account.age ? String(account.age) : "";
  renderOnboardingStep();
  $("#onboardingModal").classList.remove("hidden");
}

function initOnboarding() {
  const modal = $("#onboardingModal");
  if (!modal) return;
  $$(".onboarding-track-card").forEach(card => {
    card.addEventListener("click", () => {
      onboardingTrack = card.dataset.track || "js";
      $$(".onboarding-track-card").forEach(c => c.classList.toggle("selected", c === card));
    });
  });
  $("#onboardingBackBtn").addEventListener("click", () => {
    if (onboardingStep > 1) {
      onboardingStep--;
      renderOnboardingStep();
    }
  });
  $("#onboardingNextBtn").addEventListener("click", () => {
    if (onboardingStep === 2 && !$("#onboardingNameInput").value.trim()) {
      showToast("Lütfen adını yaz.");
      return;
    }
    if (onboardingStep === 3) {
      const age = Number($("#onboardingAgeInput").value);
      if (!Number.isFinite(age) || age < 6 || age > 99) {
        showToast("Lütfen geçerli bir yaş gir (6-99).");
        return;
      }
      const accounts = readAccounts();
      const account = accounts[currentUser.email];
      if (account) {
        account.track = onboardingTrack;
        account.name = $("#onboardingNameInput").value.trim();
        account.age = age;
        account.onboardingDone = true;
        saveAccounts(accounts);
        currentUser.name = account.name;
        $("#sidebarName").textContent = account.name;
        $("#welcomeName").textContent = account.name;
        $("#sidebarAvatar").textContent = account.name.charAt(0).toUpperCase();
      }
      modal.classList.add("hidden");
      showToast(`Hoş geldin! ${onboardingTrack.toUpperCase()} yolculuğun hazır 🚀`);
      return;
    }
    onboardingStep++;
    renderOnboardingStep();
  });
}

initOnboarding();

const htmlTopics = [
  ["HTML Temelleri", "HTML'e Giriş", "Web sayfasının temel iskeletini ve <!DOCTYPE html> yapısını öğren."],
  ["HTML Temelleri", "Başlıklar ve Paragraflar", "h1-h6 başlık hiyerarşisini ve p etiketini kullan."],
  ["HTML Temelleri", "Metin Biçimlendirme", "strong, em, mark ve br etiketleriyle metni düzenle."],
  ["HTML Temelleri", "Bağlantılar (Links)", "a etiketi ve href özelliği ile sayfalar arası geçiş yap."],
  ["HTML Temelleri", "Görseller (Images)", "img etiketi, src ve alt özellikleriyle görsel ekle."],
  ["Listeler ve Tablolar", "Sırasız Listeler", "ul ve li etiketleriyle madde işaretli listeler oluştur."],
  ["Listeler ve Tablolar", "Sıralı Listeler", "ol ve li etiketleriyle numaralı listeler kur."],
  ["Listeler ve Tablolar", "İç İçe Listeler", "Menü ve alt başlıklar için iç içe liste yapısı kur."],
  ["Listeler ve Tablolar", "Tablo Temelleri", "table, tr, th ve td etiketleriyle veri tablosu oluştur."],
  ["Listeler ve Tablolar", "Tablo Bölümleri", "thead, tbody ve tfoot ile düzenli tablolar yaz."],
  ["Formlar", "Form Yapısı", "form etiketi, action ve method mantığını kavra."],
  ["Formlar", "Metin Girişleri", "input type='text', email ve password alanları ekle."],
  ["Formlar", "Seçim Kutuları", "checkbox ve radio butonlarıyla kullanıcı seçimi al."],
  ["Formlar", "Açılır Listeler", "select ve option etiketleriyle açılır menü yap."],
  ["Formlar", "Form Doğrulama", "required, minlength ve placeholder özelliklerini kullan."],
  ["Semantik HTML", "Sayfa Bölümleri", "header, nav, main ve footer etiketlerini tanı."],
  ["Semantik HTML", "Makale ve Bölümler", "article, section ve aside ile anlamlı içerik kur."],
  ["Semantik HTML", "Figür ve Açıklama", "figure ve figcaption ile görsellere başlık ekle."],
  ["Semantik HTML", "Detay ve Özet", "details ve summary ile açılır-kapanır alan yap."],
  ["Semantik HTML", "Zaman ve Adres", "time ve address etiketleriyle semantik veri ekle."],
  ["Medya ve Gömme", "Ses Ekleme", "audio etiketi ve controls özelliğiyle ses oynat."],
  ["Medya ve Gömme", "Video Ekleme", "video etiketiyle sayfaya video yerleştir."],
  ["Medya ve Gömme", "Iframe Kullanımı", "iframe ile harita veya başka sayfa göm."],
  ["Medya ve Gömme", "SVG Temelleri", "Satır içi svg ile vektörel şekiller çiz."],
  ["Medya ve Gömme", "Favicon ve Meta", "head içinde meta etiketleri ve sayfa ikonu tanımla."],
  ["İleri HTML", "Erişilebilirlik (A11y)", "aria-label, role ve alt metinlerle erişilebilirlik sağla."],
  ["İleri HTML", "SEO Temelleri", "meta description ve doğru başlık yapısıyla SEO iyileştir."],
  ["İleri HTML", "Data Özellikleri", "data-* öznitelikleriyle HTML öğelerinde veri sakla."],
  ["İleri HTML", "Kişisel Portfolyo", "Tüm öğrendiklerinle tek sayfalık portfolyo iskeleti kur."],
  ["İleri HTML", "Final HTML Projesi", "Semantik, formlu ve erişilebilir tam bir web sayfası tamamla."]
];

const cssTopics = [
  ["CSS Temelleri", "CSS'e Giriş", "CSS sözdizimini, seçicileri ve stil bağlamayı öğren."],
  ["CSS Temelleri", "Renkler ve Arka Plan", "HEX, RGB ve HSL renkleriyle arka planları tasarla."],
  ["CSS Temelleri", "Sınıf ve ID Seçiciler", ".class ve #id seçicileriyle hedefli stil yaz."],
  ["CSS Temelleri", "Ölçü Birimleri", "px, %, rem, em ve vh/vw farklarını kavra."],
  ["CSS Temelleri", "Yazı Tipleri", "font-family, font-size ve line-height ile tipografi kur."],
  ["Kutu Modeli", "Margin ve Padding", "İç ve dış boşluklarla öğeleri ferahlat."],
  ["Kutu Modeli", "Border ve Radius", "Kenarlıklar ve yuvarlatılmış köşeler (border-radius) ekle."],
  ["Kutu Modeli", "Box-Sizing", "box-sizing: border-box ile boyut hesaplamayı kolaylaştır."],
  ["Kutu Modeli", "Gölgeler", "box-shadow ve text-shadow ile derinlik kat."],
  ["Kutu Modeli", "Display Türleri", "block, inline ve inline-block davranışlarını öğren."],
  ["Flexbox Düzeni", "Flex Konteyner", "display: flex ile esnek satır ve sütunlar kur."],
  ["Flexbox Düzeni", "Yatay Hizalama", "justify-content ile öğeleri ortala ve dağıt."],
  ["Flexbox Düzeni", "Dikey Hizalama", "align-items ve gap ile kusursuz hizalama yap."],
  ["Flexbox Düzeni", "Flex Wrap", "flex-wrap ile taşan kartları alt satıra geçir."],
  ["Flexbox Düzeni", "Navigasyon Çubuğu", "Flexbox kullanarak modern bir üst menü tasarla."],
  ["CSS Grid", "Grid Temelleri", "display: grid ve grid-template-columns ile ızgara kur."],
  ["CSS Grid", "fr Birimi ve Gap", "Esnek sütunlar ve ızgara boşlukları oluştur."],
  ["CSS Grid", "Grid Alanları", "grid-column ve grid-row ile kartları birleştir."],
  ["CSS Grid", "Otomatik Izgara", "repeat(auto-fit, minmax(...)) ile duyarlı grid yap."],
  ["CSS Grid", "Dashboard Düzeni", "Grid ile kenar çubuklu bir panel düzeni kur."],
  ["Konumlandırma", "Relative ve Absolute", "position: relative/absolute ile öğeleri konumlandır."],
  ["Konumlandırma", "Fixed ve Sticky", "Sabit menüler ve yapışkan başlıklar oluştur."],
  ["Konumlandırma", "Z-Index Katmanları", "Üst üste binen öğelerin sırasını yönet."],
  ["Konumlandırma", "Pseudo-Classes", ":hover, :focus ve :active durumlarını tasarla."],
  ["Konumlandırma", "Pseudo-Elements", "::before ve ::after ile dekoratif detaylar ekle."],
  ["Efektler ve Duyarlılık", "Transitions", "transition ile yumuşak geçiş efektleri ekle."],
  ["Efektler ve Duyarlılık", "Transforms", "scale, rotate ve translate ile hareket kat."],
  ["Efektler ve Duyarlılık", "@keyframes Animasyon", "Kendi özel CSS animasyonlarını yaz."],
  ["Efektler ve Duyarlılık", "Media Queries", "Mobil ve masaüstü ekranlar için duyarlı tasarım yap."],
  ["Efektler ve Duyarlılık", "Final CSS Projesi", "CSS değişkenleri ve Grid/Flex ile tam bir arayüz tasarla."]
];

function buildTrackCurriculum(topics, langLabel) {
  return topics.map(([category, title, intro], idx) => ({
    category,
    title,
    intro,
    concept: `${title} konusu, ${langLabel} içinde temiz ve modern sayfalar oluşturmanın temel taşlarından biridir.`,
    code: langLabel === "HTML"
      ? `<!-- Gün ${idx + 1}: ${title} -->\n<section class="card">\n  <h2>${title}</h2>\n  <p>${intro}</p>\n</section>`
      : `/* Gün ${idx + 1}: ${title} */\n.card {\n  padding: 16px;\n  border-radius: 12px;\n}`,
    challenge: `${title} konusunu kullanarak küçük bir örnek oluştur ve test et.`,
    hint: `${title} için yukarıdaki örnek kodu inceleyip kendi değerlerinle değiştirebilirsin.`,
    tasks: ["Konu özetini oku", "Örnek kodu incele", "Alıştırmayı tamamla"],
    starter: langLabel === "HTML"
      ? `<!-- Gün ${idx + 1}: ${title} -->\n<h1>Merhaba HTML!</h1>`
      : `/* Gün ${idx + 1}: ${title} */\nh1 {\n  color: #58cc02;\n}`,
    validate: output => output.length > 0
  }));
}

const htmlCurriculum = buildTrackCurriculum(htmlTopics, "HTML");
const cssCurriculum = buildTrackCurriculum(cssTopics, "CSS");

function getActiveTrack() {
  if (!currentUser) return "js";
  const account = readAccounts()[currentUser.email];
  const t = account?.track;
  return t === "html" || t === "css" || t === "js" ? t : "js";
}

function getActiveCurriculum() {
  const track = getActiveTrack();
  if (track === "html") return htmlCurriculum;
  if (track === "css") return cssCurriculum;
  return curriculum;
}

function syncTrackState() {
  if (!state) return;
  const track = getActiveTrack();
  if (!state.trackProgress || typeof state.trackProgress !== "object") {
    state.trackProgress = {
      html: { completedDays: [], taskChecks: {} },
      css: { completedDays: [], taskChecks: {} },
      js: {
        completedDays: Array.isArray(state.completedDays) ? [...state.completedDays] : [],
        taskChecks: state.taskChecks && typeof state.taskChecks === "object" ? { ...state.taskChecks } : {}
      }
    };
  }
  if (!state.trackProgress[track]) {
    state.trackProgress[track] = { completedDays: [], taskChecks: {} };
  }
  state.completedDays = state.trackProgress[track].completedDays;
  state.taskChecks = state.trackProgress[track].taskChecks;
}

function setActiveTrack(track) {
  if (!currentUser || !["html", "css", "js"].includes(track)) return;
  const accounts = readAccounts();
  const account = accounts[currentUser.email];
  if (!account) return;
  account.track = track;
  saveAccounts(accounts);
  syncTrackState();
  renderApp();
  const names = { html: "HTML", css: "CSS", js: "JavaScript" };
  showToast(`Öğrenme alanı ${names[track]} olarak değiştirildi!`);
}

document.addEventListener("click", event => {
  const btn = event.target.closest("[data-switch-track]");
  if (btn) setActiveTrack(btn.dataset.switchTrack);
});

try {
  const savedEmail = sessionStorage.getItem(SESSION_KEY);
  if (savedEmail && readAccounts()[savedEmail]) {
    enterApp(savedEmail);
    const savedSection = sessionStorage.getItem("kodingo-active-section");
    if (savedSection) navigate(savedSection);
  }
} catch (error) {
  console.error("Kayıtlı oturum okunamadı:", error);
}

(function initThemeAndLoader() {
  const themeBtn = $("#themeToggleBtn");
  const applyTheme = mode => {
    const isLight = mode === "light";
    document.body.classList.toggle("light-theme", isLight);
    if (themeBtn) themeBtn.textContent = isLight ? "☀️ Aydınlık Mod" : "🌙 Karanlık Mod";
  };
  try { applyTheme(localStorage.getItem("kodingo-theme") || "dark"); } catch {}
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = document.body.classList.contains("light-theme") ? "dark" : "light";
      applyTheme(next);
      try { localStorage.setItem("kodingo-theme", next); } catch {}
    });
  }
  const loader = $("#appLoader");
  if (loader) {
    setTimeout(() => loader.classList.add("hidden"), 250);
  }
})();

let activeUnitTest = null;

function openUnitTest(unitIndex, unitStart, unitLen) {
  const activeCurriculum = getActiveCurriculum();
  const slice = activeCurriculum.slice(unitStart, unitStart + unitLen);
  if (!slice.length) return;
  activeUnitTest = { unitIndex, unitStart, unitLen, answers: [] };

  $("#unitTestLabel").textContent = `ÜNİTE ${unitIndex} SINAVI`;
  $("#unitTestTitle").textContent = `${slice[0].category} · 5 Adım Testi`;

  const questionsHtml = slice.slice(0, 3).map((lesson, qIdx) => {
    const otherLessons = slice.filter((_, i) => i !== qIdx);
    const wrong1 = otherLessons[0]?.title || "Değişken Tanımlama";
    const wrong2 = otherLessons[1]?.title || "Döngü Kurma";
    const options = [lesson.title, wrong1, wrong2].sort(() => Math.random() - 0.5);
    activeUnitTest.answers.push(lesson.title);

    return `<div class="unit-test-q">
      <p>${qIdx + 1}. "${escapeHTML(lesson.intro)}" açıklaması hangi konuya aittir?</p>
      <div class="unit-test-opts">
        ${options.map(opt => `<label class="unit-test-opt"><input type="radio" name="utq-${qIdx}" value="${escapeHTML(opt)}"> <span>${escapeHTML(opt)}</span></label>`).join("")}
      </div>
    </div>`;
  }).join("");

  $("#unitTestQuestions").innerHTML = questionsHtml;
  $("#unitTestModal").classList.remove("hidden");
}

function closeUnitTest() {
  $("#unitTestModal").classList.add("hidden");
  activeUnitTest = null;
}

document.addEventListener("click", event => {
  const testBtn = event.target.closest("[data-unit-test]");
  if (testBtn) {
    openUnitTest(Number(testBtn.dataset.unitTest), Number(testBtn.dataset.unitStart), Number(testBtn.dataset.unitLen));
    return;
  }
  if (event.target.closest("[data-close-unit-test]")) {
    closeUnitTest();
  }
});

$("#unitTestSubmitBtn").addEventListener("click", () => {
  if (!activeUnitTest) return;
  const { unitIndex, unitStart, unitLen, answers } = activeUnitTest;
  let allCorrect = true;
  for (let i = 0; i < answers.length; i++) {
    const checked = document.querySelector(`input[name="utq-${i}"]:checked`);
    if (!checked || checked.value !== answers[i]) {
      allCorrect = false;
      break;
    }
  }

  if (allCorrect) {
    if (!Array.isArray(state.passedUnits)) state.passedUnits = [];
    const key = `${getActiveTrack()}-${unitIndex}`;
    if (!state.passedUnits.includes(key)) {
      state.passedUnits.push(key);
      state.xp += 50;
    }
    persistState();
    closeUnitTest();
    renderApp();
    showToast(`Tebrikler! Ünite ${unitIndex} sınavını geçtin (+50 XP) 🏆`);
  } else {
    for (let d = unitStart; d < unitStart + unitLen; d++) {
      const idx = state.completedDays.indexOf(d);
      if (idx !== -1) state.completedDays.splice(idx, 1);
      delete state.taskChecks[d];
    }
    persistState();
    closeUnitTest();
    renderApp();
    showToast(`Hatalı yanıt! Ünite ${unitIndex} başa döndürüldü, tekrar çalışmalısın 🔄`);
  }
});

function renderProfile() {
  if (!currentUser || !$("#profileNameInput")) return;
  const account = readAccounts()[currentUser.email];
  if (!account) return;
  $("#profileNameInput").value = account.name || "";
  $("#profileEmailInput").value = currentUser.email || "";
  $("#profileAgeInput").value = account.age ? String(account.age) : "";
  $("#profileTrackSelect").value = getActiveTrack();
}

const saveProfileBtn = $("#saveProfileBtn");
if (saveProfileBtn) {
  saveProfileBtn.addEventListener("click", () => {
    if (!currentUser) return;
    const name = $("#profileNameInput").value.trim();
    const age = Number($("#profileAgeInput").value);
    const track = $("#profileTrackSelect").value;
    if (!name) {
      showToast("Lütfen adını yaz.");
      return;
    }
    if ($("#profileAgeInput").value && (!Number.isFinite(age) || age < 6 || age > 99)) {
      showToast("Lütfen geçerli bir yaş gir (6-99).");
      return;
    }
    const accounts = readAccounts();
    const account = accounts[currentUser.email];
    if (!account) return;
    account.name = name;
    if ($("#profileAgeInput").value) account.age = age;
    if (["html", "css", "js"].includes(track)) account.track = track;
    saveAccounts(accounts);
    currentUser.name = name;
    $("#sidebarName").textContent = name;
    $("#welcomeName").textContent = name;
    $("#sidebarAvatar").textContent = name.charAt(0).toUpperCase();
    syncTrackState();
    renderApp();
    showToast("Profil bilgilerin güncellendi ✓");
  });
}
