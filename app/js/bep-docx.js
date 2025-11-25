// BEP DOCX Oluşturma Modülü - MEB Resmi Format

function generateFullBepDocument() {
  // Form verilerini topla
  var formData = collectFormData();
  
  // BEP planı verilerini topla
  var planResult = generateBepPlan();
  
  // Validasyon
  var validationErrors = validateFormData(formData, planResult);
  if (validationErrors.length > 0) {
    alert("Lütfen aşağıdaki alanları doldurun:\n\n" + validationErrors.join("\n"));
    return;
  }

  // HTML tabanlı tam belge oluştur
  generateHtmlBasedDocument(formData, planResult);
}

function generateHtmlBasedDocument(formData, planResult) {
  var htmlContent = buildMebFormatHtml(formData, planResult);
  var blob = new Blob(["\ufeff" + htmlContent], { type: "application/msword" });
  var fileName = "BEP_" + (formData.ogrenciAdi || "ogrenci").replace(/\s+/g, "_") + "_" + new Date().toISOString().slice(0,10) + ".doc";
  downloadBlob(blob, fileName);
}

function validateFormData(formData, planResult) {
  var errors = [];
  
  if (!formData.ogrenciAdi) errors.push("• Öğrenci Adı Soyadı");
  if (!formData.sinif) errors.push("• Sınıf");
  if (!formData.tpiAdi) errors.push("• Tanı / Yetersizlik Türü");
  
  return errors;
}

function buildMebFormatHtml(formData, planResult) {
  var dogumTarihi = formatDate(formData.dogumTarihi);
  var bugun = formatDate(new Date().toISOString().slice(0, 10));
  
  // Eğitim ortamı düzenlemeleri
  var ortamDuzenlemeleri = formData.egitimOrtamiDuzenleme && formData.egitimOrtamiText 
    ? formData.egitimOrtamiText 
    : "";

  // Word uyumlu HTML başlığı
  var html = '<!DOCTYPE html>'
    + '<html xmlns:o="urn:schemas-microsoft-com:office:office" '
    + 'xmlns:w="urn:schemas-microsoft-com:office:word" '
    + 'xmlns="http://www.w3.org/TR/REC-html40">'
    + '<head>'
    + '<meta charset="UTF-8">'
    + '<meta http-equiv="Content-Type" content="text/html; charset=utf-8">'
    + '<!--[if gte mso 9]>'
    + '<xml>'
    + '<w:WordDocument>'
    + '<w:View>Print</w:View>'
    + '<w:Zoom>100</w:Zoom>'
    + '<w:DoNotOptimizeForBrowser/>'
    + '</w:WordDocument>'
    + '</xml>'
    + '<![endif]-->'
    + '<style>'
    
    // Dikey sayfa ayarları (A4)
    + '@page { size: 21cm 29.7cm; margin: 2cm 1.5cm 2cm 2cm; mso-page-orientation: portrait; }'
    + '@page Section1 { size: 21cm 29.7cm; margin: 2cm 1.5cm 2cm 2cm; mso-page-orientation: portrait; }'
    + 'div.Section1 { page: Section1; }'
    
    // Yatay sayfa ayarları (Landscape)
    + '@page SectionLandscape { size: 29.7cm 21cm; margin: 1.5cm 2cm 1.5cm 2cm; mso-page-orientation: landscape; }'
    + 'div.SectionLandscape { page: SectionLandscape; }'
    
    // Genel stiller
    + 'body { font-family: "Times New Roman", Times, serif; font-size: 12pt; line-height: 1.15; color: #000; margin: 0; padding: 0; }'
    + 'p { margin: 0; padding: 0; }'
    
    // Bölüm başlıkları - kırmızı, italik
    + '.section-title { font-size: 12pt; font-weight: bold; font-style: italic; color: #C00000; margin: 10pt 0 8pt 0; }'
    
    // Tablo stilleri - MEB formatı
    + 'table { width: 100%; border-collapse: collapse; font-size: 11pt; }'
    + 'th, td { border: 1pt solid #000; padding: 5pt 8pt; vertical-align: top; }'
    
    // Header hücreleri - mavi arka plan (#B4C6E7)
    + '.header-cell { background-color: #B4C6E7; font-weight: bold; text-align: center; vertical-align: middle; }'
    + '.label-cell { background-color: #FFFFFF; font-weight: normal; vertical-align: middle; }'
    + '.value-cell { background-color: #FFFFFF; }'
    
    // Alt başlık hücreleri
    + '.sub-header { background-color: #B4C6E7; font-weight: bold; }'
    
    // BEP Plan tablosu
    + '.bep-table { table-layout: fixed; font-size: 9pt; }'
    + '.bep-table th { background-color: #B4C6E7; font-weight: bold; text-align: center; font-size: 9pt; padding: 4pt; vertical-align: middle; }'
    + '.bep-table td { font-size: 9pt; padding: 4pt; vertical-align: top; }'
    + '.course-row { background-color: #D9E2F3; font-weight: bold; text-align: center; }'
    
    // Dipnotlar
    + '.footnote { font-size: 9pt; margin-top: 12pt; line-height: 1.3; }'
    + '.footnote p { margin: 4pt 0; }'
    
    // Kapak stilleri
    + '.cover-center { text-align: center; }'
    + '.cover-title { font-size: 26pt; font-weight: bold; text-align: center; margin: 20pt 0 10pt 0; letter-spacing: 3pt; }'
    + '.cover-subtitle { font-size: 22pt; font-weight: bold; text-align: center; letter-spacing: 2pt; }'
    + '.cover-info-box { margin: 80pt auto 0 auto; }'
    + '.cover-info-box td { border: 1pt solid #000; padding: 15pt 20pt; font-size: 13pt; }'
    
    // Kırmızı altı çizili metin
    + '.red-underline { color: #C00000; text-decoration: underline; }'
    
    + '</style></head><body>';

  // ==================== SAYFA 1: KAPAK ====================
  html += '<div class="Section1">';
  html += '<p style="font-size:10pt; font-style:italic; color: #C00000;">Bireyselleştirilmiş Eğitim Programı (BEP) Dosyası Örnek Format</p>';
  html += '<br><br><br>';
  
  // MEB Logosu - Tablo ile ortalanmış daire
  html += '<table border="0" cellpadding="0" cellspacing="0" style="width:100%; border:none;"><tr><td style="border:none; text-align:center;">';
  html += '<table border="0" cellpadding="0" cellspacing="0" style="margin:0 auto; border:none;"><tr>';
  html += '<td style="width:100pt; height:100pt; border:3pt solid #C00000; border-radius:50%; text-align:center; vertical-align:middle;">';
  html += '<span style="color:#C00000; font-size:10pt; font-weight:bold; line-height:1.3;">T.C.<br>MİLLÎ EĞİTİM<br>BAKANLIĞI</span>';
  html += '</td></tr></table>';
  html += '</td></tr></table>';
  
  html += '<br><br><br><br><br>';
  html += '<p class="cover-title">BİREYSELLEŞTİRİLMİŞ EĞİTİM</p>';
  html += '<p class="cover-subtitle">PROGRAMI DOSYASI</p>';
  html += '<br><br><br><br><br><br>';
  
  // Öğrenci bilgi kutusu
  html += '<table class="cover-info-box" style="width:280pt; margin:0 auto;"><tr><td>';
  html += '<p style="font-weight:bold; font-size:13pt; margin-bottom:10pt;">ÖĞRENCİNİN</p>';
  html += '<p style="font-size:12pt; margin:6pt 0;"><b>ADI SOYADI:</b> ' + escapeHtml(formData.ogrenciAdi) + '</p>';
  html += '<p style="font-size:12pt; margin:6pt 0;"><b>OKULU:</b> ' + escapeHtml(formData.okulAdi) + '</p>';
  html += '<p style="font-size:12pt; margin:6pt 0;"><b>NUMARASI:</b> ' + escapeHtml(formData.okulNo) + '</p>';
  html += '</td></tr></table>';
  html += '</div>';

  // ==================== SAYFA 2: I-ÖĞRENCİ BİLGİLERİ (DİKEY) ====================
  html += '<br clear="all" style="mso-special-character:line-break; page-break-before:always">';
  html += '<div class="Section1">';
  html += '<p class="section-title">I-Öğrenci Bilgileri</p>';
  
  // Öğrenci ile ilgili bilgiler tablosu
  html += '<table style="margin-bottom:0;">';
  html += '<tr><th colspan="2" class="header-cell" style="height:25pt;">Öğrenci ile ilgili bilgiler</th></tr>';
  html += '<tr><td class="label-cell" style="width:50%;">Adı-Soyadı</td><td class="value-cell">' + escapeHtml(formData.ogrenciAdi) + '</td></tr>';
  html += '<tr><td class="label-cell">Sınıfı</td><td class="value-cell">' + escapeHtml(formData.sinif) + '</td></tr>';
  html += '<tr><td class="label-cell">Okul numarası</td><td class="value-cell">' + escapeHtml(formData.okulNo) + '</td></tr>';
  html += '<tr><td class="label-cell">Doğum tarihi</td><td class="value-cell">' + escapeHtml(dogumTarihi) + '</td></tr>';
  html += '<tr><td class="label-cell">İl/İlçe özel eğitim hizmetleri yerleştirme kurul kararı</td><td class="value-cell">' + escapeHtml(formData.ramRaporNo) + '</td></tr>';
  html += '<tr><td class="label-cell">Özel eğitim ihtiyacına yönelik aldığı eğitsel tanı</td><td class="value-cell">' + escapeHtml(formData.tpiAdi) + '</td></tr>';
  html += '<tr><td class="label-cell">Varsa daha önce aldığı okul içi ve okul dışı destek eğitim hizmetleri ve süresi*</td><td class="value-cell">' + escapeHtml(formData.oncekiDestekEgitim) + '</td></tr>';
  html += '<tr><td class="label-cell">Varsa almakta olduğu okul dışı destek eğitim hizmetleri ve süresi**</td><td class="value-cell">' + escapeHtml(formData.mevcutDestekEgitim) + '</td></tr>';
  html += '<tr><td class="label-cell">Varsa kullandığı destek materyalleri/cihazlar<br>(protez, işitme cihazı, baston, büyüteç vb.)</td><td class="value-cell">' + escapeHtml(formData.destekMateryalleri) + '</td></tr>';
  html += '<tr><td class="label-cell">Önemli sağlık bilgileri (alerji, sürekli kullandığı ilaç, tüketmesi sakıncalı gıdalar vb.)</td><td class="value-cell">' + escapeHtml(formData.saglikBilgileri) + '</td></tr>';
  html += '<tr><td class="label-cell">Eğitim ortamına ilişkin düzenlemeler***</td><td class="value-cell">' + escapeHtml(ortamDuzenlemeleri) + '</td></tr>';
  html += '<tr><td class="label-cell">BEP Başlangıç Tarihi</td><td class="value-cell">' + escapeHtml(bugun) + '</td></tr>';
  html += '<tr><td class="label-cell">BEP Bitiş Tarihi</td><td class="value-cell"></td></tr>';
  html += '</table>';

  // Aile ile ilgili bilgiler tablosu
  html += '<table style="margin-top:15pt;">';
  html += '<tr><th colspan="4" class="header-cell" style="height:25pt;">Aile ile İlgili bilgiler</th></tr>';
  html += '<tr><td class="header-cell" style="width:18%;"></td><td class="header-cell" style="width:27%;">Anne</td><td class="header-cell" style="width:27%;">Baba</td><td class="header-cell" style="width:28%;">Veli/Vasi</td></tr>';
  html += '<tr><td class="label-cell">Adı-Soyadı</td><td class="value-cell">' + escapeHtml(formData.anneAdi) + '</td><td class="value-cell">' + escapeHtml(formData.babaAdi) + '</td><td class="value-cell"></td></tr>';
  html += '<tr><td class="label-cell">Telefon</td><td class="value-cell">' + escapeHtml(formData.anneTelefon) + '</td><td class="value-cell">' + escapeHtml(formData.babaTelefon) + '</td><td class="value-cell"></td></tr>';
  html += '<tr><td class="label-cell">Ev Adresi</td><td colspan="3" class="value-cell">' + escapeHtml(formData.evAdresi) + '</td></tr>';
  html += '<tr><td class="label-cell">İş Adresi</td><td class="value-cell"></td><td class="value-cell"></td><td class="value-cell"></td></tr>';
  html += '</table>';

  // Dipnotlar
  html += '<div class="footnote">';
  html += '<p>*Öğrencinin daha önce almış olduğu okul içi ve okul dışı destek eğitim hizmetleri (destek eğitim odası, özel eğitim ve rehabilitasyon vb.) süresi ile birlikte bu kısma yazılmalıdır.</p>';
  html += '<p>**Öğrencinin BEP tamamlanma tarihine kadar aldığı/alacağı okul dışı destek eğitim hizmetleri (özel eğitim ve rehabilitasyon merkezi, yaygın eğitim kursları vb.) süresi ile birlikte bu kısma kaydedilmelidir.</p>';
  html += '<p>***Eğitim-öğretim yılı boyunca öğrencinin bireysel ihtiyaçlarına uygun olarak sınıf içi ve sınıf dışında yapılacak fiziki ortam düzenlemesi (sınıf içi oturma düzeni ışık ayarlaması vb.) eklenmelidir.</p>';
  html += '</div>';
  html += '</div>';

  // ==================== SAYFA 3: II-EĞİTSEL PERFORMANS FORMU (DİKEY - TAM SAYFA) ====================
  html += '<br clear="all" style="mso-special-character:line-break; page-break-before:always">';
  html += '<div class="Section1">';
  html += '<p class="section-title">II– Eğitsel Performans Formu*</p>';
  
  // Gelişim öyküsü - büyük alan
  html += '<table>';
  html += '<tr><td class="header-cell" style="width:35%; height:120pt; vertical-align:middle;"><b>Öğrencinin Gelişim Öyküsü</b></td>';
  html += '<td class="value-cell" style="vertical-align:top; padding:10pt;">' + escapeHtml(formData.gelisimOykusu).replace(/\n/g, '<br>') + '</td></tr>';
  html += '</table>';

  // Performans tablosu
  html += '<table style="margin-top:6pt;">';
  html += '<tr><td class="header-cell" style="width:35%;"><b>Gelişim alanları/Dersler</b></td><td class="header-cell"><b>Performans düzeyi</b></td></tr>';
  
  // Performans satırları - seçilen dersler için
  var addedRows = 0;
  if (typeof curriculumData !== 'undefined' && state && state.selectedStage) {
    var stage = curriculumData[state.selectedStage];
    if (stage && formData.performans) {
      state.selectedCourses.forEach(function(courseId) {
        var course = stage.courses.find(function(c) { return c.id === courseId; });
        var courseName = course ? course.name : courseId;
        var perfText = formData.performans[courseId] || "";
        if (perfText) {
          html += '<tr><td class="value-cell" style="height:60pt;">' + escapeHtml(courseName) + '</td><td class="value-cell">' + escapeHtml(perfText) + '</td></tr>';
          addedRows++;
        }
      });
    }
  }
  // Boş satırlar ekle - toplam 5 satır olacak şekilde
  var emptyRows = Math.max(5 - addedRows, 2);
  for (var i = 0; i < emptyRows; i++) {
    html += '<tr><td class="value-cell" style="height:60pt;"></td><td class="value-cell"></td></tr>';
  }
  html += '</table>';

  // Davranış problemi - kırmızı başlık, altı çizili
  html += '<table style="margin-top:6pt;">';
  html += '<tr><td class="header-cell" style="width:35%; height:100pt; vertical-align:middle;"><b><span class="red-underline">Varsa davranış problemini tanımlayınız.</span> **</b></td>';
  html += '<td class="value-cell" style="vertical-align:top; padding:10pt;">' + escapeHtml(formData.davranisProblemi).replace(/\n/g, '<br>') + '</td></tr>';
  html += '</table>';

  // Dipnotlar
  html += '<div class="footnote">';
  html += '<p><b>Not:</b> * Öğrencinin takip ettiği program esas alınarak, öğrencinin güçlü yanlarını belirlemek ve yıl içerisinde öğrencinin geliştirilmesi beklenen gelişim alanlarına/derslere ilişkin amaçların tespit edilebilmesi için <u>informal</u> değerlendirme araçları kullanılarak (gözlem, görüşme, kaba değerlendirme formları, yazılı sınavlar vb.) bu form doldurulmalıdır. Öğrencinin gelişim düzeyine ve bireysel ihtiyaçlarına göre gelişim alanları/dersler düzenlenebilir.</p>';
  html += '<p>**Öğrencinin davranış problemi varsa davranış problemlerinin azaltılmasına yönelik davranış değiştirme programı hazırlanma<u>lıdır</u>.</p>';
  html += '</div>';
  html += '</div>';

  // ==================== SAYFA 4: III-BİREYSELLEŞTİRİLMİŞ EĞİTİM PLANI (YATAY) ====================
  html += '<br clear="all" style="mso-special-character:line-break; page-break-before:always">';
  html += '<div class="SectionLandscape">';
  html += '<p class="section-title">III– Bireyselleştirilmiş Eğitim Planı</p>';
  
  html += '<table class="bep-table">';
  // Başlık satırı 1
  html += '<tr>';
  html += '<th rowspan="2" style="width:13%;">Uzun Dönemli<br>Amaçlar</th>';
  html += '<th rowspan="2" style="width:15%;">Kısa Dönemli<br>Amaçlar</th>';
  html += '<th rowspan="2" style="width:6%;">Ölçüt*</th>';
  html += '<th rowspan="2" style="width:10%;">Yöntem ve<br>Teknik</th>';
  html += '<th rowspan="2" style="width:10%;">Kullanılacak<br>Materyaller</th>';
  html += '<th rowspan="2" style="width:9%;">Başlama<br>ve Bitiş<br>Tarihi</th>';
  html += '<th colspan="3" style="width:37%;">Ölçme-Değerlendirme</th>';
  html += '</tr>';
  // Başlık satırı 2
  html += '<tr>';
  html += '<th style="width:12%;">Değerlendirme<br>Yöntem ve<br>Teknikleri</th>';
  html += '<th style="width:10%;">Değerlendirme<br>Tarihleri</th>';
  html += '<th style="width:15%;">Performans<br>Yeterli (+) /<br>Geliştirilmeli<br>(-)</th>';
  html += '</tr>';

  // BEP plan satırları
  var groups = planResult.groups || [];
  if (groups.length > 0) {
    groups.forEach(function(group) {
      var groupTitle = group.title.replace('Gelişim Alanı/Ders Adı: ', '');
      html += '<tr class="course-row"><td colspan="9">GELİŞİM ALAN/DERS ADI: ' + escapeHtml(groupTitle) + '</td></tr>';
      
      group.items.forEach(function(entry) {
        html += '<tr>';
        html += '<td>' + escapeHtml(entry.longTerm) + '</td>';
        html += '<td>' + escapeHtml(entry.shortTerm) + '</td>';
        html += '<td>' + escapeHtml(entry.measurement || "") + '</td>';
        html += '<td>' + escapeHtml(entry.methods.length ? entry.methods.join(", ") : "") + '</td>';
        html += '<td>' + escapeHtml(entry.materials.length ? entry.materials.join(", ") : "") + '</td>';
        html += '<td>' + escapeHtml(entry.dateRange || "") + '</td>';
        html += '<td></td>';
        html += '<td></td>';
        html += '<td></td>';
        html += '</tr>';
      });
    });
  }

  // Boş ders alanı ekle
  html += '<tr class="course-row"><td colspan="9">GELİŞİM ALAN/DERS ADI</td></tr>';
  for (var j = 0; j < 4; j++) {
    html += '<tr><td style="height:30pt;"></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>';
  }

  // Eğitim ortamı düzenlemeleri satırı
  html += '<tr>';
  html += '<td style="font-weight:bold;"><span class="red-underline">Eğitim ortamı düzenlemeleri:</span>**</td>';
  html += '<td colspan="8">' + escapeHtml(ortamDuzenlemeleri) + '</td>';
  html += '</tr>';
  html += '</table>';

  // Dipnotlar
  html += '<div class="footnote">';
  html += '<p>*Ölçüt; *Ölçüt (Gerçekleşme Düzeyi) yazılırken kazandırılmak istenen davranış kaç denemede başarılı sayılacak ise o düzey yazılmalıdır. Örneğin;<br>';
  html += '5 denemenin tamamında başarılı sayılacak ise 5/5 (<u>%100</u>)<br>';
  html += '5 denemenin 4\'ünde öğrenci başarılı sayılacak ise 4/5 (<u>%80</u>)<br>';
  html += '5 denemenin 3\'ünde öğrenci başarılı sayılacak ise 3/5 (<u>%60</u>) şeklinde yazılmalıdır.</p>';
  html += '<p>**Eğitim ortamı düzenlemeleri: Öğrencinin amaçlarına yönelik belirlenen derse/gelişim alanına ilişkin yapılacak düzenlemeler (<u>örn.</u> Fen laboratuvarının öğrencinin ihtiyaçlarına yönelik düzenlenmesi, öğretim materyali düzenlemeleri vb.) eklenmelidir.</p>';
  html += '</div>';
  html += '</div>';

  // ==================== SAYFA 5: IV-A BEP GELİŞTİRME BİRİM KARARLARI (YATAY) ====================
  html += '<br clear="all" style="mso-special-character:line-break; page-break-before:always">';
  html += '<div class="SectionLandscape">';
  html += '<p class="section-title">IV- BEP Geliştirme Birim Kararları</p>';
  
  html += '<table>';
  html += '<tr><td colspan="4" class="sub-header">A. Öğrencinin alacağı okul içi diğer eğitim hizmetleri (destek eğitim odası, grup eğitimine hazırlık uygulaması, tamamlayıcı eğitim faaliyeti vb.)</td></tr>';
  html += '<tr>';
  html += '<td class="header-cell" style="width:20%;">Hizmet<br>Türü</td>';
  html += '<td class="header-cell" style="width:30%;">Gelişim Alanı/Ders</td>';
  html += '<td class="header-cell" style="width:20%;">Haftalık<br>Süre*</td>';
  html += '<td class="header-cell" style="width:30%;">Sorumlu kişi(ler)**</td>';
  html += '</tr>';
  
  // Destek odası bilgisi
  if (formData.destekOdasi) {
    html += '<tr>';
    html += '<td class="value-cell" style="height:50pt;">Destek Eğitim Odası</td>';
    html += '<td class="value-cell">' + escapeHtml(formData.destekDers) + '</td>';
    html += '<td class="value-cell">' + escapeHtml(formData.destekSaat) + ' saat</td>';
    html += '<td class="value-cell"></td>';
    html += '</tr>';
  }
  
  // Boş satırlar
  for (var k = 0; k < 4; k++) {
    html += '<tr><td class="value-cell" style="height:50pt;"></td><td class="value-cell"></td><td class="value-cell"></td><td class="value-cell"></td></tr>';
  }
  html += '</table>';

  // Dipnotlar
  html += '<div class="footnote">';
  html += '<p>*Haftalık süre: Öğrencinin aldığı veya alacağı okul içi eğitim hizmetlerinin haftalık süresi ders saati olarak belirtilmelidir.</p>';
  html += '<p>**Sorumlu kişi(ler): Öğrenciye verilecek eğitim hizmetinden sorumlu öğretmen/öğretmenler yazılmalıdır.</p>';
  html += '</div>';
  html += '</div>';

  // ==================== SAYFA 6: IV-B - AİLE BİLGİLENDİRME SÜRECİ (YATAY) ====================
  html += '<br clear="all" style="mso-special-character:line-break; page-break-before:always">';
  html += '<div class="SectionLandscape">';
  html += '<table>';
  html += '<tr><td colspan="2" class="sub-header">B. Aile bilgilendirme süreci</td></tr>';
  html += '<tr><td class="label-cell" style="width:50%; height:50pt;">Aile öğrencinin gelişimi ile ilgili hangi sıklıkla bilgilendirilecek?</td><td class="value-cell">' + escapeHtml(formData.aileBilgilendirme || "") + '</td></tr>';
  html += '<tr><td class="label-cell" style="height:50pt;">Aile öğrencinin gelişimi ile ilgili hangi yolla bilgilendirilecek? (<u>telefon</u>, çevrimiçi/yüz yüze toplantı, yazılı vb.)</td><td class="value-cell"></td></tr>';
  html += '<tr><td class="label-cell" style="height:40pt;">Aile eğitimi yapılacak mı?</td><td class="value-cell">Evet ( )&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Hayır ( )</td></tr>';
  html += '<tr><td class="label-cell" style="height:50pt;">Aile eğitimi hangi yolla yapılacak? (<u>telefon</u>, çevrimiçi/yüz yüze toplantı, yazılı vb.)</td><td class="value-cell"></td></tr>';
  html += '</table>';
  html += '</div>';

  // ==================== SAYFA 7: IV-C - DİĞER KARARLAR (YATAY) ====================
  html += '<br clear="all" style="mso-special-character:line-break; page-break-before:always">';
  html += '<div class="SectionLandscape">';
  html += '<table>';
  html += '<tr><td class="sub-header">C. Diğer Kararlar</td></tr>';
  html += '<tr><td class="value-cell" style="height:35pt;">1. ' + escapeHtml(formData.digerKarar1 || "") + '</td></tr>';
  html += '<tr><td class="value-cell" style="height:35pt;">2. ' + escapeHtml(formData.digerKarar2 || "") + '</td></tr>';
  html += '<tr><td class="value-cell" style="height:35pt;">3. ' + escapeHtml(formData.digerKarar3 || "") + '</td></tr>';
  html += '<tr><td class="value-cell" style="height:35pt;">Bir Sonraki BEP geliştirme birimi toplantı <u>tarihi:</u>......./......./20...</td></tr>';
  html += '</table>';

  html += '<table style="margin-top:20pt;">';
  html += '<tr><td class="value-cell" style="height:150pt; vertical-align:top; padding:10pt;"><b><u>Genel</u> BEP <u>Değerlendirmesi</u>*</b><br><br>' + escapeHtml(formData.genelDegerlendirme || "") + '</td></tr>';
  html += '</table>';

  html += '<div class="footnote">';
  html += '<p>*Eğitim-öğretim yılı boyunca öğrenci için BEP içeriğinde yer alan amaçlara ulaşılma düzeyi genel olarak değerlendirilerek hazırlanan BEP\'in değerlendirilmesi yapılır. Bu değerlendirme sonucunda öğrencinin bir sonraki eğitim-öğretim yılı için hazırlanacak BEP\'in de öneri niteliğinde olacaktır.</p>';
  html += '</div>';
  html += '</div>';

  // ==================== SAYFA 8: V-BEP GELİŞTİRME BİRİM ÜYELERİ (DİKEY) ====================
  html += '<br clear="all" style="mso-special-character:line-break; page-break-before:always">';
  html += '<div class="Section1">';
  html += '<p class="section-title">V-BEP GELİŞTİRME BİRİM ÜYELERİ</p>';
  
  html += '<table>';
  html += '<tr><th colspan="3" class="header-cell">BEP Geliştirme Birimi<br>Üyeleri</th></tr>';
  html += '<tr><td class="header-cell" style="width:50%;">Unvanı</td><td class="header-cell" style="width:30%;">Adı Soyadı</td><td class="header-cell" style="width:20%;">İmza</td></tr>';
  html += '<tr><td class="label-cell" style="height:35pt;">Müdür/Müdür Yardımcısı (BEP Geliştirme Birimi Başkanı)</td><td class="value-cell">' + getMemberName(formData.birimUyeleri, "Müdür") + '</td><td class="value-cell"></td></tr>';
  html += '<tr><td class="label-cell" style="height:35pt;">Öğrencinin Velisi (Anne/Baba/Yasal Vasi)</td><td class="value-cell">' + getMemberName(formData.birimUyeleri, "Veli") + '</td><td class="value-cell"></td></tr>';
  html += '<tr><td class="label-cell" style="height:35pt;">Öğrencinin Sınıf Öğretmeni</td><td class="value-cell">' + getMemberName(formData.birimUyeleri, "Sınıf") + '</td><td class="value-cell"></td></tr>';
  html += '<tr><td class="label-cell" colspan="3" style="height:25pt;">Öğrencinin Dersini Okutan Alan Öğretmenleri</td></tr>';
  html += '<tr><td class="label-cell" style="text-align:right; padding-right:20pt; height:30pt;">Branşı 1</td><td class="value-cell"></td><td class="value-cell"></td></tr>';
  html += '<tr><td class="label-cell" style="text-align:right; padding-right:20pt; height:30pt;">Branşı 2</td><td class="value-cell"></td><td class="value-cell"></td></tr>';
  html += '<tr><td class="label-cell" style="text-align:right; padding-right:20pt; height:30pt;">Branşı 3</td><td class="value-cell"></td><td class="value-cell"></td></tr>';
  html += '<tr><td class="label-cell" style="height:35pt;">Rehber Öğretmen/Psikolojik Danışman</td><td class="value-cell">' + getMemberName(formData.birimUyeleri, "Rehber") + '</td><td class="value-cell"></td></tr>';
  html += '<tr><td class="label-cell" style="height:35pt;">Özel Eğitim Değerlendirme Kurulundan Üye (Varsa)</td><td class="value-cell">' + getMemberName(formData.birimUyeleri, "Özel Eğitim") + '</td><td class="value-cell"></td></tr>';
  html += '<tr><td class="label-cell" colspan="3" style="height:25pt;">Mesleki Eğitim Veren Özel Eğitim Okullarında Meslek Derslerini Okutan Alan Öğretmeni</td></tr>';
  html += '<tr><td class="label-cell" style="text-align:right; padding-right:20pt; height:30pt;">Branşı 1</td><td class="value-cell"></td><td class="value-cell"></td></tr>';
  html += '<tr><td class="label-cell" style="text-align:right; padding-right:20pt; height:30pt;">Branşı 2</td><td class="value-cell"></td><td class="value-cell"></td></tr>';
  html += '<tr><td class="label-cell" style="text-align:right; padding-right:20pt; height:30pt;">Branşı 3</td><td class="value-cell"></td><td class="value-cell"></td></tr>';
  html += '<tr><td class="label-cell" style="height:35pt;">Diğer</td><td class="value-cell"></td><td class="value-cell"></td></tr>';
  html += '</table>';

  // Onay bölümü
  html += '<p style="text-align:center; margin-top:50pt;"><u><b>Uygundur</b></u></p>';
  html += '<p style="text-align:center; margin-top:30pt;">.................................</p>';
  html += '<p style="text-align:center;"><u><b>Okul Müdürü</b></u></p>';
  html += '<p style="text-align:center; margin-top:10pt;">...../...../20....</p>';
  html += '</div>';

  html += '</body></html>';
  
  return html;
}

function getMemberName(members, role) {
  if (!members || !members.length) return "";
  var member = members.find(function(m) { 
    return m.gorevi && m.gorevi.toLowerCase().indexOf(role.toLowerCase()) !== -1; 
  });
  return member ? escapeHtml(member.adiSoyadi) : "";
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  
  try {
    var parts = dateStr.split("-");
    if (parts.length === 3) {
      return parts[2] + "." + parts[1] + "." + parts[0];
    }
  } catch(e) {}
  
  return dateStr;
}

function downloadBlob(blob, fileName) {
  var url = URL.createObjectURL(blob);
  var link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

window.generateFullBepDocument = generateFullBepDocument;
