# Hurûf — Klasik Ebced Hesabı & Classical Abjad Calculator

[Türkçe](#türkçe) · [English](#english)

---

## Türkçe

**Hurûf**, TDV İslâm Ansiklopedisi ve klasik Osmanlı imlâsı esas alınarak geliştirilmiş; **Ebced-i Kebîr**, **Ebced-i Sağîr**, **Anâsır-ı Erbaa (Dört Unsur)** mizaç analizi, **Hüsn-i İsim** ahlâkî tefekkürü ve **Esmâü'l-Hüsnâ** tevafuku sunan **Türkçe / İngilizce (TR / EN)** web uygulamasıdır.

> **Kültürel ve Metodolojik Not:** Bu proje İslâm-Osmanlı kültür tarihinin edebî, tasavvufî ve tarih düşürme geleneğini temel alır. Fal, yıldızname, burç veya gayb hükmü taşımaz; yalnızca kültürel ve edebî farkındalık amacıyla hazırlanmıştır.

### Özellikler

- **Çift Dilli Arayüz & Otomatik Dil (`TR / EN`):** Tarayıcı dili ve hafif istemci taraflı IP ülke tespiti (`api.country.is`) ile otomatik dil belirler; üst bardaki `TR / EN` anahtarıyla istenilen zaman değiştirilebilir.
- **3 Katmanlı Çeviri Motoru & Tek Tıkla Harf Seçici:** Kompakt Osmanlıca/Arapça imlâ sözlüğü, yazım varyasyonu normalleştirici (`Muhammad/Mohammed`, `Aisha/Ayesha`, `Yousef/Youssef` vb.), Türkçe/İngilizce/Avrupa isimleri için dile duyarlı fonetik kurallar ve Arapça klavye gerektirmeyen **tıklanabilir harf değiştirici** (`س/ص/ث`, `ت/ط`, `ه/ح/خ`, `ك/ق`, `ا/ع`).
- **Ebced-i Kebîr & Ebced-i Sağîr:** 28 klasik Arap harfi (1–1000) ve Osmanlıca ek harfler (`پ`, `چ`, `ژ`, `گ`, `ڭ`) üzerinden toplam ebced değerini ve basamak özetini hesaplar; harekeleri ve tatweel karakterlerini temizler.
- **Çoklu İsim Desteği & Dengeleyici Çift İsim Atölyesi:** Tek bir kişiye (ör. çocuğa) iki isim verilecekse *Kişi Adı* alanına boşlukla birlikte yazılan tüm isimler ortak analiz edilir. **Çift İsim Atölyesi**, ilk isimdeki en zayıf unsuru bulup otomatik cinsiyet uyumuyla Dört Unsur dengesini tamamlayan ikinci isimler önerir.
- **Anâsır-ı Erbaa & Hüsn-i İsim Tefekkürü:** Harflerin Ateş (Nârî), Hava (Hevâî), Su (Mâî) ve Toprak (Türâbî) dağılımını yüzdelerle gösterir ve klasik ahlâkî denge notu sunar.
- **Esmâü'l-Hüsnâ Tevafuku & İki İsim Uyumu:** Hesaplanan ebced değerine sayısal olarak en yakın Esmâü'l-Hüsnâ isimlerini listeler ve iki farklı kişinin baskın unsur uyumunu karşılaştırır.
- **28 Harf Ebced Referans Tablosu:** Tüm harflerin ebced değerlerini ve unsur karşılıklarını tek ekranda sunar.

### Teknolojiler

- **Çatı:** Next.js 16 (App Router) & React 19
- **Dil:** TypeScript
- **Stil & Animasyon:** Tailwind CSS v4, Motion, Lucide React
- **Dağıtım:** GitHub Pages (Statik dışa aktarım + GitHub Actions)

### Kurulum ve Çalıştırma

```bash
npm install
npm run dev
```

Tarayıcıda [http://localhost:3000](http://localhost:3000) adresini açın.

> **Windows Notu:** Uygulama Denetimi (Application Control) ilkesinin yerel `.node` SWC ikili dosyasını engellediği Windows ortamlarında Webpack + WASM SWC modunu başlatmak için:
> ```bash
> npm run dev:webpack
> ```

### Doğrulama ve Benchmark

```bash
npx tsc --noEmit
npm run lint
node scripts/benchmark-transliteration.mjs
npm run build
```

---

## English

**Hurûf** is a bilingual (**TR / EN**) web application grounded in classical Ottoman orthography and the TDV Encyclopedia of Islam, offering **Abjad al-Kabīr (Ebced-i Kebîr)**, **Abjad al-Saghīr**, **Four Elements (Anâsır-ı Erbaa)** classical temperament analysis, **Husn al-Ism** moral reflection, and **Asmā' al-Husnā** numeric resonance.

> **Cultural & Methodological Note:** This project explores the literary, linguistic, and chronogram (*tarih düşürme*) heritage of Islamic-Ottoman culture. It is strictly cultural and educational — it does not involve fortune-telling, astrology, Yıldızname, or divination.

### Features

- **Bilingual UI & Auto Language (`TR / EN`):** Detects visitor language via browser settings and lightweight client-side IP country lookup (`api.country.is`), with a top-bar `TR / EN` switcher persisted in `localStorage`.
- **3-Layer Transliteration Engine & 1-Click Letter Picker:** Combines a compact curated Arabic/Ottoman dictionary, cross-language spelling canonicalization (`Muhammad/Mohammed`, `Aisha/Ayesha`, `Yousef/Youssef`, etc.), separate Turkish and English/European phonetic rules, and a **1-click ambiguous letter picker** (`س/ص/ث`, `ت/ط`, `ه/ح/خ`, `ك/ق`, `ا/ع`) — no Arabic keyboard required.
- **Abjad al-Kabīr & Abjad al-Saghīr:** Calculates classical values (1–1000) across the 28 Arabic letters plus Ottoman extensions (`پ`, `چ`, `ژ`, `گ`, `ڭ`), stripping diacritics and tatweel automatically.
- **Double-Name Support & Balancing Double-Name Studio:** Enter multiple given names separated by spaces in the *Name* field for a combined analysis, or use the **Double-Name Studio** to discover gender-matched second names that balance the weakest element of the first name.
- **Four Elements & Husn al-Ism Reflection:** Visualizes Fire (*Nārī*), Air (*Hawā'ī*), Water (*Mā'ī*), and Earth (*Turābī*) distributions alongside classical moral reflections.
- **Asmā' al-Husnā Resonance & Two-Name Compatibility:** Surfaces the numerically closest Names of Allah and compares the dominant elemental harmony between two different people.
- **28-Letter Abjad Reference Table:** Interactive reference chart of all letters, values, and elemental attributions.

### Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript
- **Styling & Motion:** Tailwind CSS v4, Motion, Lucide React
- **Hosting:** GitHub Pages (Static export + GitHub Actions)

### Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

> **Windows Note:** In Windows environments where Application Control blocks native `.node` SWC binaries, start the dev server in Webpack + WASM SWC mode:
> ```bash
> npm run dev:webpack
> ```

### Verification & Benchmark

```bash
npx tsc --noEmit
npm run lint
node scripts/benchmark-transliteration.mjs
npm run build
```
