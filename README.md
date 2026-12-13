# Rüya İzleri

Uyku öncesi alışkanlıklarını ve sabah hatırladığın rüyaları kaydetmek için hazırlanmış React web uygulaması. Proje, **Rüya Hatırlama Oranı Tahmini** notebook'undaki dört girdili fikri günlük ve görsel bir arayüze taşır.

## Özellikler

- Ekran süresi, son öğün ile uyku arası, uyku süresi ve stres seviyesiyle deneysel oran tahmini
- Rüya günlüğü kaydı, kayıtları listeleme, arama ve silme
- Son kayıtlar, ortalama oran ve hatırlanan rüya sayısı özeti
- Verileri tarayıcı `LocalStorage` alanında saklama
- Mobil uyumlu React + TypeScript arayüzü

## Teknoloji seçimi ve gerekçe

- **React + TypeScript:** Form, kartlar ve kayıt listesi gibi tekrar kullanılan arayüz parçalarını bileşenlerle kurmak ve veri yapılarını tiplerle tanımlamak için.
- **Vite:** Hızlı yerel geliştirme ve statik yayın çıktısı için.
- **LocalStorage:** Sunucu/veritabanı kurmadan, yönergedeki istemci tarafı saklama hedefini karşılamak için.
- **Lucide React ve özel CSS:** Tutarlı ikonlar ve Bootstrap/Tailwind eklemeden özgün, hafif bir tasarım için.

## Uygulama planı ve ekranlar

1. Veri alanlarını notebook'taki dört girdiye (ekran süresi, yemek-uyku farkı, uyku süresi, stres) ve sabah günlüğüne göre belirle.
2. Genel Bakış ekranında ortalama, hatırlanan rüya sayısı, günlük seri, son kayıtlar ve oran grafiğini göster.
3. Günlük formunda uyku öncesi bilgileri ve kısa rüya notunu al; oranı anında ön izle ve kaydı LocalStorage'a ekle.
4. Rüya Günlüğüm ekranında geçmişi ara, gözden geçir ve sil; küçük ekranda da okunabilir tut.
5. README'de kurulum, veri modeli, tahminin sınırları ve yayın adımlarını açıkla.

Örnek yapay zekâ fikir istemi: “Rüya hatırlama oranı notebook'umdaki dört alanı kullanan, mahremiyet odaklı bir günlük web uygulaması için kullanıcı akışı ve veri modeli öner.” Örnek geliştirme istemi: “Bu React formundaki TypeScript hatasını açıkla, minimal düzeltme öner ve LocalStorage'daki eski kayıtların korunup korunmadığını belirt.” Örnek arayüz istemi: “Uyku günlüğü için sıcak, sakin bir renk paleti ve klavye ile kullanılabilir form durumları öner.”

## Kurulum

Node.js ve npm kurulu olmalıdır.

```bash
npm install
npm run dev
```

PowerShell'de sistem `npm.ps1` betiklerini engelliyorsa `.cmd` uzantılı karşılıklarını kullanın:

```powershell
npm.cmd install
npm.cmd run dev
```

Vite'ın gösterdiği yerel adresi tarayıcıda açın. Üretim çıktısı için:

```bash
npm run build
npm run preview
```

## Tahmin yaklaşımı ve sınırları

Notebook'taki yaklaşım, 25 civarı örnek satırla eğitilen doğrusal regresyondur. Bu kadar küçük ve örnek niteliğindeki veriyle üretilen oranlar güvenilir bilimsel sonuç sayılmaz. Web demosu, dört girdiyi kullanan açıklanabilir yaklaşık bir puanlama formülü gösterir; notebook modelinin eğitilmiş ağırlıklarını dışa aktarıp birebir çalıştırdığı iddiasında değildir. Bu nedenle arayüzde tahminler deneysel olarak etiketlenir; sağlık tavsiyesi veya uyku ölçümü değildir.

## Veri modeli

Bir günlük kaydı `date`, `screen`, `meal`, `sleep`, `stress`, `recall`, `dream` ve `remembered` alanlarını içerir. Kayıtlar `ruya-izleri.entries.v1` anahtarı altında tarayıcıda tutulur. Tarayıcı verileri temizlenirse kayıtlar da silinir. Başlangıçtaki üç örnek kayıt, ilk açılışta arayüzü göstermek içindir; kullanıcı ilk kaydı eklediğinde kendi kayıtlarıyla değiştirilir.

## Yapay zekâ destekli geliştirme

Proje planı, arayüz içeriği ve dokümantasyon hazırlanırken ChatGPT'den fikir ve kod açıklaması desteği alınmıştır. Kodun veri saklama, form doğrulama ve tarayıcı davranışı geliştirici tarafından gözden geçirilmelidir. Notebook'taki küçük veri setinin sınırlılığı uygulama içinde ve bu README'de açıkça belirtilmiştir.

## Yayınlama

`npm run build` komutu `dist/` klasörüne statik site üretir. `.github/workflows/deploy.yml`, `main` dalına push olduğunda siteyi derleyip `docs/` klasörüne kopyalar. GitHub deposunda **Settings → Pages → Build and deployment → Source** alanı **Deploy from a branch**, branch **main**, folder **/docs** olarak seçilmelidir. Depo adı `ruya` olduğundan Pages derlemesinde `/ruya/` yolu kullanılır.

Canlı site: <https://umutcanmustaoglu.github.io/ruya/>. GitHub Pages, `main` dalındaki `/docs` klasöründen yayın yapar; kaynak koda push edildiğinde GitHub Actions bu klasörü günceller.

## Ekran görüntüsü

![Rüya İzleri uygulamasının genel bakış ekranı](docs/screenshot.png)

## Teslim durumu

- [x] Proje açıklaması, teknoloji seçimi ve kurulum adımları
- [x] Veri modeli, yapay zekâ kullanımı ve deneysel tahmin sınırlaması
- [x] Uygulama ekran görüntüsü
- [x] GitHub Pages için otomatik site derleme ve yayın klasörü güncelleme
- [x] Herkese açık GitHub deposuna gönderim
- [x] GitHub Pages'te canlı yayın bağlantısı

Öğretmene verilebilecek kısa özet: [docs/proje-ozeti.md](docs/proje-ozeti.md).
