# Hurûf — Klasik Ebced Hesabı ve Mizaç Analizi

**Hurûf**, TDV İslâm Ansiklopedisi ve klasik Osmanlı imlâsı esas alınarak geliştirilmiş; **Ebced-i Kebîr**, **Ebced-i Sağîr**, **Anâsır-ı Erbaa (Dört Unsur)** mizaç dağılımı ve **Esmâü'l-Hüsnâ** tevafuku sunan modern bir web uygulamasıdır.

> **Kültürel ve Metodolojik Not:** Bu proje İslâm-Osmanlı kültür tarihinin edebî, tasavvufî ve tarih düşürme geleneğini temel alır. Fal, yıldızname, burç veya gayb hükmü taşımaz; yalnızca kültürel ve edebî farkındalık amacıyla hazırlanmıştır.

## Özellikler

- **Osmanlıca İmlâ Sözlüğü & Manuel Düzenleme:** Türkçe, Arapça ve Farsça kökenli isimleri küratörlü Osmanlıca imlâ sözlüğüyle otomatik eşleştirir; sözlükte bulunmayan isimler için kural tabanlı çeviri ve elle Arapça/Osmanlıca imlâ düzenleme imkânı sunar.
- **Ebced-i Kebîr & Ebced-i Sağîr:** 28 klasik Arap harfi (1–1000) ve Osmanlıca ek harfler (`پ`, `چ`, `ژ`, `گ`, `ڭ`) üzerinden toplam ebced değerini ve basamak özetini hesaplar; harekeleri ve tatweel karakterlerini temizler.
- **Çoklu İsim Desteği:** Tek bir kişiye (ör. çocuğa) iki isim verilecekse *İsim & Mizaç Analizi* sekmesindeki **Kişi Adı** alanına aralarında boşluk bırakarak yazılan tüm kelimeler birlikte analiz edilir.
- **Anâsır-ı Erbaa & Hüsn-i İsim Tefekkürü:** Harflerin Ateş (Nârî), Hava (Hevâî), Su (Mâî) ve Toprak (Türâbî) dağılımını yüzdelerle gösterir ve klasik ahlâkî denge notu sunar.
- **Esmâü'l-Hüsnâ Tevafuku:** Hesaplanan ebced toplamına sayısal olarak en yakın Esmâü'l-Hüsnâ isimlerini listeler.
- **İki İsim Uyumu:** İki farklı kişinin baskın unsur dengesini ve ortak ebced toplamını karşılaştırır.
- **28 Harf Ebced Referans Tablosu:** Tüm harflerin ebced değerlerini ve unsur karşılıklarını tek ekranda sunar.

## Teknolojiler

- **Çatı:** Next.js 16 (App Router) & React 19
- **Dil:** TypeScript
- **Stil & Animasyon:** Tailwind CSS v4, Motion, Lucide React
- **Analitik:** Vercel Analytics

## Kurulum ve Çalıştırma

```bash
npm install
npm run dev
```

Tarayıcıda [http://localhost:3000](http://localhost:3000) adresini açın.

> **Windows Notu:** Uygulama Denetimi (Application Control) ilkesinin yerel `.node` SWC ikili dosyasını engellediği Windows ortamlarında Webpack + WASM SWC modunu başlatmak için:
> ```bash
> npm run dev:webpack
> ```

## Doğrulama

```bash
npx tsc --noEmit
npm run lint
npm run build
```
