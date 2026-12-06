# Türkiye Seçim Simülasyonu — v11 (81 İl & 973 İlçe Deneme Sürümü)

Bu deneme sürümü, önceki tüm özellikleri (2023 Bazlı Kayıp-Paylaşım Swing, 2 Aşamalı Oy Dağıtım Grupları, Dirichlet Belirsizlik + IPF/RAS, İttifak Yönetimi, D'Hondt & 4 Aşamalı SPFA Milli Bakiye) korurken **tüm Türkiye (81 il · 973 ilçe)** ilçe haritası ve ilçe simülasyonu katmanını ekler.

## Yeni Özellikler (v11 Deneme)

1. **Çift Düzeyli Ana Harita (`81 İl` ↔ `973 İlçe (TR)`):**
   - Harita üst çubuğundan tek tıkla 81 İl haritası ile 973 İlçeli Türkiye Geneli haritası arasında geçiş yapılır.
   - 973 ilçe görünümünde 81 ilin dış sınırları üst katmanda net biçimde çizilir; fare tekerleği ve `+ / − / ↺` düğmeleriyle yakınlaştırma/kaydırma yapılabilir.
   - Haritanın altında 973 ilçe için ülke geneli parti birincilikleri ve el değiştiren ilçe özeti gösterilir.
2. **Tüm 81 İl İçin Seçili İl İlçe Haritası ve Verileri Paneli:**
   - Haritada veya 81 il tablosunda herhangi bir ile (veya 973 ilçe modunda bir ilçeye) tıklandığında o ilin yakınlaştırılabilir ilçe haritası, seçili ilçe detay tablosu ve ilçe-il IPF doğrulama tablosu açılır.
   - İstenirse üst çubuktaki **İlçe Paneli** kutucuğundan veya kartın sağ üstünden açılıp kapatılabilir.
3. **Gerçek 2023 İl ve İlçe Verileri (81 İl · 973 İlçe · Tüm Partiler):**
   - Tüm il ve ilçeler 14 Mayıs 2023 28. Dönem Milletvekili Genel Seçimi yurt içi sonuçlarıyla (geçerli oy ve oy oranları) çalışır; il verileri ilçe toplamlarından türetilir.
   - 2023'te kendi adıyla seçime giren **tüm partiler** (pasif/eklenebilir olanlar dahil: Memleket, Genç Parti, AP, SOL, TKP, ANAP, Millet, Vatan, AB, HAK-PAR, HKP, Milli Yol) gerçek oylarını taşır. Bir il veya ilçede sonucu olmayan partiler **0,01** ile başlar. Yalnız ittifaka verilen oylar ittifak üyelerine kendi oyları oranında dağıtılır. TKH, YP, GBP ve bağımsızlar **Diğer** içindedir.
   - **Millet İttifakı ortak listeleri:** 2023'te yalnız CHP'nin liste çıkardığı 9 ilde (Adıyaman, Çorum, Erzincan, Hakkari, Rize, Van, Batman, Bartın, Düzce) CHP oyundan İYİ Parti'nin, yalnız İYİ'nin liste çıkardığı 7 ilde (Bitlis, Çankırı, Gümüşhane, Muş, Yozgat, Aksaray, Bayburt) İYİ oyundan CHP'nin aynı ilçedeki 2018 oy oranı çıkarılıp ilgili partiye aktarılmıştır; il değerleri ilçe toplamıdır.
   - Kaynak: YSK açık veri ilçe agregesi, [Türkiye Seçim Tarihi Atlası](https://hamikumbasar.github.io/turkiye-secim-haritasi/) üzerinden (CC BY-SA 4.0). Asıl kaynaklar: YSK, TÜİK.
4. **Güncel Milletvekili Dağılımı (YSK 2026/109):**
   - İl ve seçim bölgesi vekil sayıları YSK'nın 27/2/2026 tarihli ve 2026/109 sayılı kararına göredir (31/12/2025 nüfusu, Resmî Gazete 3/3/2026). İstanbul 96 (35/25/36), Ankara 37 (13/11/13; Güdül 3. bölgede), İzmir 28 (14/14), Bursa 21 (11/10).

5. **Katılım Ayarları (2023 Bazlı):**
   - Baz katılım 2023 yurt içi YSK verisidir (oy kullanan / kayıtlı seçmen): Türkiye %88,84; her il ve ilçe kendi 2023 katılımıyla başlar.
   - **Parti katılımı (%0–100):** AKP, CHP (panelde "CHP" adıyla görünen YEP ayarı), MHP, İYİ, YSP/DEM, YRP, ZP, TİP, BBP ve Diğer için ayrı ayarlanır (%100 = 2023 ile aynı). Partinin her ilçedeki oyu bu oranla çarpılır; katılım ve geçerli oy düşer, kalan oranlar %100'e dengelenir. Listede olmayan partiler Diğer ayarını kullanır; listedeki bir parti pasifse (oyu Diğer'de sayılsa da) kendi ayarı geçerlidir.
   - **2023'te oy vermeyenler (%0–100):** Her ilçede katılmayan seçmenin bu kadarı sandığa gelir ve ilçenin mevcut oy dağılımına göre oy verir; tabanları değiştirmez, oy sayısını artırır (ör. baz %60 ise %50 ayarı +20 puan).
   - **Ülke geneli hedef oylar değişmez.** Katılım, simülasyondan önce her ilçenin 2023 bazına ve geçerli oy sayısına uygulanır; il bazı ve oyu düzeltilmiş ilçelerin toplamıdır. Simülasyon bu yeni bazlardan ulusal hedefe (IPF) gider; böylece katılım partinin oyunun *nereden* geldiğini, illerin ağırlığını ve dolayısıyla vekil dağılımını değiştirir. Grafik ve tablolardaki karşılaştırma değerleri (baz oranlar, farklar, 2023 birincisi, el değiştirme) her zaman orijinal 2023 sonuçlarını gösterir; düzeltilmiş bazlar yalnızca arka plandaki hesapta kullanılır. Not: bir partinin katılımı %0 yapılırsa coğrafi tabanı sıfırlanır ve hedef oyu illere neredeyse eşit dağılır.
   - **Taban değişimi** katılım oranından ayrı hesaplanır: il ve ilçe *hesap bazlarında* (bkz. 6) her partinin bazı, `js/calc-bases-data.js` içindeki katılım etki listesinde yanında yazan ayarla çarpılıp 100'e dengelenir (ör. HÜDA PAR ve DSP → AKP, EMEP ve HDP → DEM, SP/DEVA/GP/DP/TDP/B/CHP → YEP ayarı, BTP ve A → İYİ, KEDİ → TİP).

6. **Hesap Bazları (oy hesaplamaları):**
   - Oy hesaplamaları 2023 verisiyle değil, ayrı *hesap bazlarıyla* yapılır (`js/calc-bases-data.js`); 2023 verisi grafiklerdeki karşılaştırmalar, partilerin yanındaki baz oranlar ve katılım oranı/geçerli oy ağırlıkları için aynen korunur.
   - **İl hesap bazları:** kullanıcının il verileri tablosu (81 il, 37 parti + Diğer). Üzerine il düzeltmesi uygulanmıştır: pozitif değerde AKP'den YEP'e, negatif değerde YEP'ten AKP'ye puan kaydırılır (Bingöl: YEP ve CHP %0,1'e indirilip kalan 0,7 puan DEVA'dan düşüldü). İlçe hesap bazları ve 2023 verileri bu düzeltmeden etkilenmez. Ülke geneli hesap bazı bu verilerin 2023 geçerli oyla ağırlıklı toplamıdır.
   - **İlçe hesap bazları:** 2023 ilçe bazından başlanır; 2023'te o ilçede verisi olmayan (0,01 yer tutucu) partiler için kaynak partiye göre değer üretilir: `(il partisi ÷ il kaynak partisi) × ilçedeki 2023 kaynak parti bazı`. İstanbul, Ankara, İzmir ve Bursa'da oran ilçenin seçim bölgesinin verisinden alınır (bu bölge verileri yalnızca üretimde kullanılır). 0,01'in altında kalan üretilen değerler 0,01'e sabitlenir, ilçe toplamı 100'e dengelenir. İl ve ilçe hesap bazları birebir uyuşmayabilir; simülasyon (IPF) bunları dengeler.
   - Parti kimlikleri: veri tablolarındaki "yep" uygulamada YEP'tir (kimlik `chp`), "chp" ise ayrı CHP partisidir (kimlik `chp_yeni`).

7. **Simüle Et:**
   - Sonuçlar yalnızca parti listesinin altındaki **▶ Simüle Et** düğmesiyle hesaplanır; üstteki şerit sonucun durumunu gösterir. Sayfa ilk açıldığında harita ve grafikler veri göstermeden çizilir. Hedefler toplamı 100'ü aşarsa hesaplamada otomatik olarak %100'e oranlanır.
   - Sonucu değiştiren her ayar (parti oyları, parti ekleme/çıkarma, hazır senaryolar, baraj, seçim sistemi, ittifaklar, oy grupları, katılım, geçiş oranı, belirsizlik ve cumhurbaşkanlığı aday/dağıtım ayarları) yalnızca girişleri günceller; önceki sonuçlar ekranda kalır ve "güncel değil" uyarısı çıkar. Haritada il seçmek, harita görünümü ve tablo araması gibi görünüm işlemleri son sonuç üzerinden hemen çalışır.
   - Belirsizlik açıksa her basışta yeni bir örneklem çekilir.

8. **Cumhurbaşkanlığı: Hiçbiri ve Katılmayanlar:**
   - Parti → aday dağıtım matrisinde her partinin bir **Hiçbiri** sütunu vardır; Hiçbiri diyen seçmen sandığa gitmez (CB katılımından düşer). Satırlar adaylar + Hiçbiri toplamına göre %100'e dengelenir.
   - Matrisin altındaki **Katılmayanlar** satırı, her il ve ilçede *seçmen − meclis simülasyonunda oy kullanan* kitleyi adaylara ve Hiçbiri'ne dağıtır (varsayılan %100 Hiçbiri; bu durumda CB katılımı meclis katılımına eşittir). Bu satır düz oranla, coğrafi katsayı olmadan dağıtılır.
   - Geçersiz oy oranı her bölgede meclis simülasyonundakiyle aynı kabul edilir: CB oy kullanan = CB geçerli oy ÷ (MV geçerli ÷ MV oy kullanan). Aday yüzdeleri CB geçerli oyları üzerindendir; iller simülasyondaki (katılım düzeltilmiş) meclis geçerli oyuyla ağırlıklandırılır.
   - **2. tur:** Her 1. tur adayının seçmeni ve **1. tura katılmayanlar** (sandığa gitmeyen seçmen + 1. turda Hiçbiri diyenler) A / B / Hiçbiri olarak dağıtılır (her satırda toplam %100). Hiçbiri değiştirildiğinde A:B oranı korunur; kaydırıcı yalnızca oy verecek kısmın bölüşümünü değiştirir. Varsayılan: finalistler kendi adaylarına %100, elenenler 50/50, 1. tura katılmayanlar %100 Hiçbiri.
   - Haritada bir il, seçim bölgesi veya ilçeye tıklandığında yan panelde açık görünümün katılımı (Meclis, CB 1. tur ya da CB 2. tur) oy kullanan / seçmen sayısıyla gösterilir.

## Çalıştırma

Klasör yapısını koruyarak (`index.html`, `css/style.css`, `js/*.js`) doğrudan tarayıcıda açabilir veya GitHub Pages'te ayrı bir dal/repo olarak yayınlayabilirsiniz.
