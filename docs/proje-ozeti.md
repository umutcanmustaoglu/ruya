# Rüya İzleri

## Proje özeti

Rüya İzleri, kullanıcıların uyku öncesi bazı alışkanlıklarını ve sabah hatırladıkları rüyaları kaydettiği bir web uygulamasıdır. Proje, daha önce hazırlanan “Rüya Hatırlama Oranı Tahmini” çalışmasındaki dört girdiyi (ekran süresi, son öğün ile uyku arasındaki süre, uyku süresi ve stres seviyesi) basit bir günlük arayüzüne taşır.

## Amaç ve özellikler

- Uyku öncesi değerleri ve kısa rüya notunu formdan kaydetmek
- Girdilere dayalı deneysel bir tahmin göstermek
- Önceki notları listelemek, aramak ve silmek
- Ortalama tahmin, hatırlanan rüya sayısı ve kısa kayıt serisini özetlemek
- Kayıtları tarayıcıdaki LocalStorage alanında saklamak
- Masaüstü ve mobil ekranlara uyum sağlamak

## Teknolojiler

Uygulama React, TypeScript ve Vite ile hazırlanmıştır. React arayüzü bileşenlere ayırır; TypeScript veri alanlarını tanımlar; Vite geliştirme ve statik üretim sürecini sağlar. Özel CSS kullanılmış, ayrıca CSS çerçevesi eklenmemiştir. Veriler sunucuya gönderilmez; aynı tarayıcıda LocalStorage içinde tutulur.

## Veri modeli ve tahmin

Her kayıt tarih, ekran süresi, yemek-uyku aralığı, uyku süresi, stres seviyesi, tahmini oran, rüya notu ve rüya hatırlanıp hatırlanmadığı alanlarını içerir. Uygulamadaki yüzde, notebook'taki az sayıdaki örnek veriden elde edilen yaklaşımın arayüz uyarlamasıdır; notebook'ta eğitilmiş modelin ağırlıklarını birebir çalıştırmaz. Sonuç bilimsel/klinik ölçüm ya da sağlık tavsiyesi değildir.

## Yapay zekâ destekli geliştirme

ChatGPT; fikir geliştirme, ekran ve veri modeli planlama, arayüz metinleri, kod açıklaması ve dokümantasyon hazırlığında yardımcı olarak kullanılmıştır. Örnek fikir istemi: “Rüya hatırlama oranı tahmin çalışmamı, LocalStorage ile çalışan ve geçmiş kayıtları gösteren bir React web uygulamasına dönüştürmek için uygun ekran akışı öner.”

## Kurulum ve çalıştırma

Node.js LTS kurulduktan sonra proje klasöründe:

```powershell
npm.cmd install
npm.cmd run dev
```

Üretim derlemesi:

```powershell
npm.cmd run build
```

GitHub Pages için `.github/workflows/deploy.yml`, `main` dalındaki değişiklikleri derler ve çıktı dosyalarını `docs/` klasörüne kopyalar. Pages kaynağı `main` dalındaki `/docs` klasörü olarak ayarlanır. Depo adı `ruya` olduğundan derlemede `/ruya/` alt yolu kullanılır.

## Ekran görüntüsü

![Rüya İzleri uygulamasının genel bakış ekranı](screenshot.png)

## Yayın durumu

Kaynak kodu herkese açık [GitHub deposunda](https://github.com/umutcanmustaoglu/ruya) bulunmaktadır. Canlı site adresi, GitHub Pages ilk dağıtımı tamamlandığında eklenecektir.

Beklenen Pages adresi: <https://umutcanmustaoglu.github.io/ruya/>.
