# 🎓 Öğrenci Ders Programı

![React Native](https://img.shields.io/badge/React_Native-Mobile-61DAFB)
![Expo](https://img.shields.io/badge/Expo-Router-000020)
![JavaScript](https://img.shields.io/badge/JavaScript-JSX-F7DF1E)
![Hafta](https://img.shields.io/badge/Hafta-6-AF6676)

## 👩‍💻 Öğrenci Bilgileri

| Bilgi            | Açıklama                       |
| ---------------- | ------------------------------ |
| Ad Soyad         | Hayrünnisa Sümer               |
| Ders             | Mobil Programlama              |
| Hafta            | 6                              |
| Uygulama         | 3 - Öğrenci Ders Programı      |
| Konu             | Expo Router ve Dinamik Rotalar |
| Programlama Dili | JavaScript (JSX)               |

---

## 📌 Projenin Amacı

Bu projenin amacı, öğrencilerin haftalık ders programlarını mobil uygulama üzerinden görüntülemelerini ve seçtikleri dersin ayrıntılarına ulaşmalarını sağlamaktır.

Expo Router kullanılarak ekranlar arasında gezinme ve dinamik rota işlemleri gerçekleştirilmiştir. Ders kartları yeniden kullanılabilir bir bileşen olarak hazırlanmıştır.

---

## 🚀 Uygulamanın Özellikleri

- Dört farklı dersin listelenmesi
- Ders adı, gün, saat ve sınıf bilgilerinin gösterilmesi
- Yeniden kullanılabilir CourseCard bileşeni
- FlatList ile derslerin listelenmesi
- Güne göre ders filtreleme
- Filtrelenen ders sayısının anlık gösterilmesi
- Dinamik rota ile ders detayına geçiş
- Öğretim elemanı bilgilerinin gösterilmesi
- Detay ekranından listeye geri dönme
- Ders bulunmayan günlerde bilgi mesajı
- Hatalı ders ID kontrolü
- Yerel veri kullanımı

---

## 📅 Haftalık Ders Programı

| ID  | Ders              | Gün      | Saat  | Sınıf     |
| --- | ----------------- | -------- | ----- | --------- |
| d1  | Mobil Programlama | Salı     | 09.00 | Lab 2     |
| d2  | JavaScript        | Çarşamba | 13.00 | Lab 1     |
| d3  | Web Tasarımı      | Perşembe | 10.00 | Derslik 3 |
| d4  | Veritabanı        | Cuma     | 11.00 | Lab 4     |

Ders bilgileri örnek verilerden oluşmaktadır. Öğretim elemanı bilgileri için örnek isimler kullanılmıştır.

---

## 📱 Uygulama Ekranları

| Ekran        | Rota         | Görevi                                      |
| ------------ | ------------ | ------------------------------------------- |
| Ders Listesi | `/`          | Dersleri ve gün filtrelerini gösterir.      |
| Ders Detayı  | `/ders/[id]` | Seçilen dersin bütün bilgilerini gösterir.  |
| Hatalı ID    | `/ders/999`  | Ders bulunamadığında bilgi mesajı gösterir. |

### Dinamik Rota Örnekleri

- `/ders/d1` — Mobil Programlama
- `/ders/d2` — JavaScript
- `/ders/d3` — Web Tasarımı
- `/ders/d4` — Veritabanı
- `/ders/999` — Hatalı ders ID kontrolü

---

## 📂 Proje Dosya Yapısı

```text
Lab6-DersProgrami/
│
├── app/
│   ├── _layout.jsx
│   ├── index.jsx
│   └── ders/
│       └── [id].jsx
│
├── components/
│   └── CourseCard.jsx
│
├── data/
│   └── courses.js
│
├── assets/
├── theme.js
├── app.json
├── package.json
├── package-lock.json
└── README.md
```

---

## 🧩 Yeniden Kullanılabilir Bileşen

### CourseCard

CourseCard bileşeni props üzerinden tek bir dersin bilgilerini alır.

Her ders için ayrı kart kodu yazmak yerine aynı bileşen tekrar kullanılır.

Bileşen içerisinde ders adı, ders günü, saat, sınıf ve detay ekranına geçiş bağlantısı bulunmaktadır.

Kullanıcı ders kartına bastığında ilgili dersin ID bilgisi dinamik detay ekranına gönderilir.

---

## 🔍 Güne Göre Filtreleme

Uygulamaya zorunlu gereksinimlerin dışında güne göre filtreleme özelliği eklenmiştir.

| Seçilen Gün | Gösterilen Ders   |
| ----------- | ----------------- |
| Tümü        | Bütün dersler     |
| Pazartesi   | Ders bulunamadı   |
| Salı        | Mobil Programlama |
| Çarşamba    | JavaScript        |
| Perşembe    | Web Tasarımı      |
| Cuma        | Veritabanı        |

Kullanıcının seçtiği gün useState ile tutulmaktadır.

filter() metodu kullanılarak sadece seçilen güne ait dersler gösterilmektedir.

Ders sayısı seçilen güne göre otomatik olarak güncellenmektedir.

---

## 🔀 Kullanılan Navigasyon İşlemleri

| Yapı                   | Görevi                                      |
| ---------------------- | ------------------------------------------- |
| Stack                  | Ekranlar arasındaki gezinmeyi yönetir.      |
| Stack.Screen           | Ekranların navigasyon ayarlarını belirler.  |
| useRouter()            | Ekranlar arasında geçiş yapılmasını sağlar. |
| router.push()          | Seçilen dersin detay ekranını açar.         |
| router.back()          | Önceki ekrana döner.                        |
| router.replace()       | Mevcut ekranın yerine başka ekran açar.     |
| useLocalSearchParams() | Rotadan gelen ders ID bilgisini alır.       |
| find()                 | ID ile eşleşen dersi bulur.                 |

---

## 🎨 Tasarım ve Renk Paleti

| Renk      | HEX Kodu  |
| --------- | --------- |
| Lemonade  | `#FAD272` |
| Sea Paint | `#0F4E77` |
| Succulent | `#89A376` |
| Honey     | `#E7BD8B` |
| Cinnapink | `#AF6676` |
| White     | `#FFFFFF` |

Önceki uygulamalarda kullanılan renk paleti korunmuştur.

Derslerin daha kolay okunabilmesi için kartlı bir tasarım kullanılmıştır. Gün, saat ve sınıf bilgileri ikonlarla desteklenmiştir. Seçilen günün diğer günlerden kolayca ayırt edilebilmesi için farklı arka plan ve kenarlık renkleri kullanılmıştır.

---

## 💻 Kullanılan Teknolojiler

- React Native
- Expo
- Expo Router
- JavaScript
- JSX
- Props
- useState
- FlatList
- Pressable
- Flexbox
- StyleSheet
- Ionicons
- Stack Navigation
- useRouter
- useLocalSearchParams

---

## ⚙️ Kurulum ve Çalıştırma

### 1. Projeyi bilgisayarınıza indirin

```bash
git clone https://github.com/Nisa-q/lab6-ders-programi.git
```

### 2. Proje klasörüne girin

```bash
cd lab6-ders-programi
```

### 3. Gerekli kütüphaneleri yükleyin

```bash
npm ci
```

### 4. Expo'yu başlatın

```bash
npx expo start
```

Terminalde oluşan QR kodu Expo Go uygulaması ile okutun.

Önbellek kaynaklı sorunlarda aşağıdaki komut kullanılabilir:

```bash
npx expo start --clear
```

---

## ✅ Test Sonuçları

| Test | Yapılan İşlem                  | Beklenen Sonuç                        | Sonuç    |
| ---- | ------------------------------ | ------------------------------------- | -------- |
| Ek 1 | Uygulamayı açma                | Dört ders listelenmeli                | ✅ Geçti |
| Ek 2 | Mobil Programlama dersini açma | Doğru ders bilgileri gösterilmeli     | ✅ Geçti |
| Ek 3 | Detay ekranından geri dönme    | Ders listesi tekrar açılmalı          | ✅ Geçti |
| T7   | JavaScript dersini açma        | Seçilen dersin bilgileri gösterilmeli | ✅ Geçti |
| Ek 4 | Salı gününü seçme              | Sadece Mobil Programlama gösterilmeli | ✅ Geçti |
| Ek 5 | Pazartesi gününü seçme         | Ders bulunamadı mesajı gösterilmeli   | ✅ Geçti |
| Ek 6 | 999 numaralı dersi açma        | Ders bulunamadı uyarısı gösterilmeli  | ✅ Geçti |

Testler Expo Go kullanılarak gerçek telefon üzerinde gerçekleştirilmiştir.

---

## 🐞 Karşılaşılan Hatalar ve Çözümleri

### Kütüphane Kurulum Sorunu

**Sorun:** Öğrenci Ders Programı uygulamasını hazırlarken önceki ürün kataloğu projesindekine benzer bir kurulum sorunuyla karşılaştım.

**Olası Neden:** React ve React DOM sürümlerinin uyuşmaması ve gerekli ikon kütüphanesinin eksik kurulması.

**Çözüm:** Yapay zekâ desteğiyle React ve React DOM sürümlerini eşitlemeye, Expo bağımlılıklarını düzeltmeye ve gerekli ikon kütüphanesini yüklemeye yönelik komutları uyguladım. Son durumda uygulamayı telefonumda başarıyla çalıştırdım.

---

## 📊 Veri Yönetimi

Ders bilgileri data/courses.js dosyasında bir dizi içerisinde tutulmaktadır.

Her dersin benzersiz bir ID değeri bulunmaktadır. Detay ekranında gelen ID ile eşleşen ders bulunarak ilgili bilgiler gösterilmektedir.

Gün filtresi için useState kullanılmıştır.

Uygulamada veritabanı veya harici API kullanılmamaktadır.

---

## 📝 Kısa Değerlendirme

Bu uygulamada öğrencilerin haftalık derslerini görüntüleyebilecekleri bir ders programı hazırladım. CourseCard bileşeni sayesinde aynı kart yapısını farklı derslerde kullanabildim. Expo Router kullanarak ders listesi ile detay ekranı arasında geçiş yaptım. useLocalSearchParams ile seçilen dersin ID bilgisini alarak doğru dersin bilgilerini gösterdim. Güne göre filtreleme özelliği ile sadece seçilen güne ait derslerin gösterilmesini sağladım. Kurulum sırasında karşılaştığım sorunların çözümünde yapay zekâdan destek aldım ve uygulamayı telefonumda test ettim. İleride uygulamaya ders ekleme, ders silme ve ders hatırlatma özellikleri eklemek isterim.

---

## 📸 Uygulama Ekran Görüntüleri

![Öğrenci Ders Programı Ekran Görüntüleri](Hayrünnisa_Sümer_Hafta6_DersProgrami.png)

---

**Hayrünnisa Sümer | Mobil Programlama | Hafta 6**
