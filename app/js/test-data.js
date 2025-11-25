// Test verisi doldurma fonksiyonu
function fillTestData() {
    // Öğrenci Bilgileri
    setValue('ogrenciAdi', 'Ahmet Yılmaz');
    setValue('sinif', '5-A');
    setValue('okulNo', '2024-125');
    setValue('dogumTarihi', '2015-03-15');
    setValue('anneAdi', 'Ayşe Yılmaz');
    setValue('babaAdi', 'Mehmet Yılmaz');
    setValue('adres', 'Atatürk Mah. Cumhuriyet Cad. No:45 Daire:3 Merkez/ANKARA');
    setValue('telefon', '0532 123 45 67');
    setValue('email', 'ahmet.yilmaz@email.com');
    
    // Okul Bilgileri
    setValue('okulAdi', 'Mustafa Kemal İlkokulu');
    setValue('ilce', 'Çankaya');
    setValue('il', 'Ankara');
    
    // Tanı ve Değerlendirme
    setValue('tpiTarihi', '2024-09-15');
    setValue('egitselDegerlendirmeTarihi', '2024-09-20');
    setValue('bepBaslangicTarihi', '2024-10-01');
    setValue('bepBitisTarihi', '2025-06-15');
    setRadio('kaynaştırma', 'tam-zamanli');
    setValue('haftalikDersSaati', '30');
    setValue('ramRaporNo', 'RAM-2024-12345');
    setValue('ramRaporTarihi', '2024-08-10');
    setValue('engelGrubu', 'Zihinsel Engelli');
    setValue('engelOrani', '45');
    
    // Ek Bilgiler
    setValue('oncekiDestekEgitim', 'Önceki yıl haftada 2 saat destek eğitim aldı. Okuma-yazma konusunda ilerleme kaydetti.');
    setValue('mevcutDestekEgitim', 'Haftada 4 saat bireysel destek eğitim, 2 saat kaynak oda desteği almaktadır.');
    setValue('destekMateryalleri', 'Görsel kartlar, manipülatif materyaller, ses destekli kitaplar, tablet uygulamaları');
    setValue('saglikBilgileri', 'Düzenli ilaç kullanımı yok. Görme ve işitme testleri normal. Dikkat eksikliği bulgusu mevcut.');
    
    // Eğitsel Performans
    setValue('turkcePerformans', 'Basit cümleleri okuyabilir, anlamlandırmada zorlanır. Yazma hızı yavaştır, el yazısı okunaklıdır.');
    setValue('matematikPerformans', '1-100 arası sayıları tanır. Toplama işlemini parmaklarıyla yapar, çıkarma işleminde desteğe ihtiyaç duyar.');
    setValue('sosyalPerformans', 'Akranlarıyla iletişim kurar ancak grup çalışmalarında pasif kalır. Kurallara uyum sağlar.');
    setValue('pilesPerformans', 'Motor becerileri yaşına uygun. Öz bakım becerilerinde bağımsızdır.');
    setValue('dikkatPerformans', 'Dikkat süresi 10-15 dakika ile sınırlıdır. Görsel uyaranlarla dikkat süresi uzar.');
    setValue('pilesPerformans', 'Kalem tutma ve kesme becerileri gelişmiştir. Bağcık bağlama konusunda zorlanır.');
    setValue('pilesPerformans', 'Kalem tutma ve kesme becerileri gelişmiştir. Bağcık bağlama konusunda zorlanır.');
    setValue('pilesPerformans', 'Kalem tutma ve kesme becerileri gelişmiştir. Bağcık bağlama konusunda zorlanır.');
    
    // Gelişim Öyküsü ve Davranış
    setValue('gelisimOykusu', 'Normal doğum. Yürüme 18. ayda, konuşma 24. ayda başladı. 4 yaşında RAM\'a yönlendirildi. Kreş ve ana sınıfı eğitimi aldı. İlkokul 1. sınıftan itibaren BEP uygulanmaktadır.');
    setValue('davranisProblemi', 'Zaman zaman ders sırasında yerinden kalkma davranışı görülür. Frustrasyon anlarında ağlama tepkisi verebilir. Olumlu pekiştireçlerle davranış kontrolü sağlanabilmektedir.');
    
    // Güçlü ve Zayıf Yönler
    setValue('pilesGuclu', 'El-göz koordinasyonu iyi, renkli materyallere ilgi duyar');
    setValue('pilesZayif', 'İnce motor becerilerde zorlanır, bağcık bağlayamaz');
    setValue('pilesIhtiyac', 'Görsel destekli öğretim materyalleri gerekli');
    
    setValue('turkceGuclu', 'Dinleme becerisi iyi, hikaye dinlemeyi sever');
    setValue('turkceZayif', 'Okuma hızı düşük, okuduğunu anlamada güçlük');
    setValue('turkceIhtiyac', 'Fonetik temelli okuma öğretimi, ses destekli materyaller');
    
    setValue('matematikGuclu', 'Sayıları tanır, somut materyallerle çalışmayı sever');
    setValue('matematikZayif', 'Soyut kavramları anlamada zorlanır, problem çözemez');
    setValue('matematikIhtiyac', 'Manipülatif materyaller, adım adım problem çözme stratejileri');
    
    setValue('sosyalGuclu', 'Arkadaş canlısı, paylaşımcı');
    setValue('sosyalZayif', 'Grup içinde pasif, liderlik almaz');
    setValue('sosyalIhtiyac', 'Sosyal beceri eğitimi, grup çalışmaları');
    
    // Uzun Dönem Amaçlar (varsa)
    const uzunDonemContainer = document.getElementById('uzunDonemAmaclarContainer');
    if (uzunDonemContainer && uzunDonemContainer.children.length === 0) {
        // Uzun dönem amaç ekle butonuna tıkla
        const uzunDonemBtn = document.querySelector('[onclick*="uzunDonemAmacEkle"]');
        if (uzunDonemBtn) uzunDonemBtn.click();
    }
    
    // Kısa bir gecikme ile uzun dönem amaç alanlarını doldur
    setTimeout(() => {
        const uzunDonemAlanlar = document.querySelectorAll('[id^="uzunDonemAmac_"]');
        if (uzunDonemAlanlar.length > 0) {
            uzunDonemAlanlar[0].value = 'Öğrenci, dönem sonunda 2. sınıf düzeyinde metinleri akıcı okuyabilecek ve okuduğunu anlayabilecektir.';
        }
    }, 100);
    
    // Kısa Dönem Amaçlar (varsa)
    setTimeout(() => {
        const kisaDonemContainer = document.getElementById('kisaDonemAmaclarContainer');
        if (kisaDonemContainer && kisaDonemContainer.children.length === 0) {
            const kisaDonemBtn = document.querySelector('[onclick*="kisaDonemAmacEkle"]');
            if (kisaDonemBtn) kisaDonemBtn.click();
        }
        
        setTimeout(() => {
            setValue('kisaDonemAmac_1', 'Öğrenci, 3 hafta içinde iki heceli kelimeleri doğru okuyabilecektir.');
            setValue('olcut_1', '10 kelimeden en az 8\'ini doğru okuyabilmeli');
            setValue('yontem_1', 'Birebir öğretim, tekrarlı okuma, görsel kartlar');
            setValue('materyal_1', 'Hece kartları, kelime oyunları, ses dosyaları');
            setSelect('degerlendirme_1', 'Devam Ediyor');
        }, 100);
    }, 200);
    
    // BEP Birimi Üyeleri
    const birimContainer = document.getElementById('birimUyeleriContainer');
    if (birimContainer && birimContainer.children.length === 0) {
        // Birim üyesi ekle butonuna tıkla
        const birimBtn = document.querySelector('[onclick*="birimUyesiEkle"]');
        if (birimBtn) {
            birimBtn.click();
            setTimeout(() => birimBtn.click(), 50);
            setTimeout(() => birimBtn.click(), 100);
        }
    }
    
    setTimeout(() => {
        setValue('uyeAdSoyad_1', 'Fatma Öztürk');
        setValue('uyeGorev_1', 'Sınıf Öğretmeni');
        setValue('uyeAdSoyad_2', 'Ali Kaya');
        setValue('uyeGorev_2', 'Rehber Öğretmen');
        setValue('uyeAdSoyad_3', 'Zeynep Demir');
        setValue('uyeGorev_3', 'Özel Eğitim Öğretmeni');
    }, 300);
    
    // Müfredat Uyarlamaları
    const mufredatDersler = document.querySelectorAll('[id^="mufredatDers_"]');
    if (mufredatDersler.length > 0) {
        setValue('mufredatDers_1', 'Türkçe');
        setValue('mufredatUyarlama_1', 'Okuma parçaları sadeleştirilecek, görsel destekler kullanılacak');
    }
    
    // Planlama
    setValue('dersAdi', 'Türkçe');
    setValue('egitimOrtami', 'Kaynak Oda');
    setValue('baslamaTarihi', '2024-10-01');
    setValue('tamamlamaTarihi', '2024-12-31');
    
    // Diğer Kararlar
    setValue('digerKararlar', '- Sınavlarda ek süre verilecektir (yarım kat)\n- Sınav soruları sadeleştirilecektir\n- Görsel destekli sınav materyalleri hazırlanacaktır\n- Ödev süreleri uzatılabilir\n- Aile ile aylık görüşmeler yapılacaktır');
    
    // Aile Bilgilendirme ve Görüşme
    setValue('aileBilgilendirmeTarihi', '2024-10-05');
    setValue('aileGorusleri', 'Aile, çocuğun eğitimine aktif katılım sağlamaktadır. Evde düzenli tekrar yapılmasını taahhüt etmiştir. BEP hedeflerini destekleyici ev aktiviteleri önerilmiştir.');
    
    console.log('✅ Test verileri dolduruldu!');
    alert('Test verileri başarıyla dolduruldu!');
}

// Yardımcı fonksiyonlar
function setValue(id, value) {
    const el = document.getElementById(id);
    if (el) {
        el.value = value;
        // Change event'i tetikle
        el.dispatchEvent(new Event('change', { bubbles: true }));
        el.dispatchEvent(new Event('input', { bubbles: true }));
    }
}

function setRadio(name, value) {
    const radio = document.querySelector(`input[name="${name}"][value="${value}"]`);
    if (radio) {
        radio.checked = true;
        radio.dispatchEvent(new Event('change', { bubbles: true }));
    }
}

function setSelect(id, value) {
    const select = document.getElementById(id);
    if (select) {
        const option = Array.from(select.options).find(opt => opt.text === value || opt.value === value);
        if (option) {
            select.value = option.value;
            select.dispatchEvent(new Event('change', { bubbles: true }));
        }
    }
}

// Formu temizleme fonksiyonu
function clearAllData() {
    const form = document.querySelector('form') || document.body;
    const inputs = form.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
        if (input.type === 'radio' || input.type === 'checkbox') {
            input.checked = false;
        } else {
            input.value = '';
        }
    });
    
    console.log('🧹 Form temizlendi!');
    alert('Form temizlendi!');
}
