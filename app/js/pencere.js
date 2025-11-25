function openPlanWindow(tableHtml, groups) {
  var popup = window.open("", "_blank");
  if (!popup) {
    return;
  }
  var content = "<!DOCTYPE html><html><head><meta charset='UTF-8'><title>BEP Planı</title><style>"
    + "body{font-family:Arial,sans-serif;background:#f4f6f8;color:#1f2a36;margin:32px;}"
    + "h2{margin:0 0 16px;font-size:22px;color:#b49b48;}"
    + "table{width:100%;border-collapse:collapse;font-size:13px;background:#fff;}"
    + "th,td{border:1px solid #6f7f90;padding:10px;vertical-align:top;}"
    + "th{background:#5e768f;color:#fff;font-weight:700;text-align:center;}"
    + ".course-heading{background:#8296ab;color:#fff;font-weight:700;text-align:left;}"
    + ".env-row td{font-weight:600;}"
    + ".plan-table{width:100%;border-collapse:collapse;font-size:13px;background:#fff;}"
    + ".actions{margin-bottom:16px;display:flex;gap:10px;}"
    + ".btn{appearance:none;border:none;border-radius:10px;padding:12px 18px;font-weight:700;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.12);}"
    + ".btn-print{background:#2b7a78;color:#fff;}"
    + ".btn-word{background:#6c5ce7;color:#fff;}"
    + "@media print{.actions{display:none !important;}}"
    + "</style></head><body>"
    + "<div class='actions'>"
    +   "<button class='btn btn-print' id='printBtn'>Yazdır</button>"
    +   "<button class='btn btn-word' id='exportWordBtn'>Word'e Aktar</button>"
    + "</div>"
    + "<h2>II – Bireyselleştirilmiş Eğitim Planı</h2>"
    + tableHtml
    + "</body></html>";
  popup.document.open();
  popup.document.write(content);
  popup.__GROUPS__ = groups || [];
  popup.document.close();

  try {
    var printBtn = popup.document.getElementById("printBtn");
    if (printBtn) {
      printBtn.addEventListener("click", function () { popup.print(); });
    }
    var exportBtn = popup.document.getElementById("exportWordBtn");
    if (exportBtn) {
      exportBtn.addEventListener("click", function () {
        var html = buildWordDocument(popup.__GROUPS__ || []);
        var blob = new Blob(["\ufeff" + html], { type: "application/msword" });
        var url = URL.createObjectURL(blob);
        var a = popup.document.createElement("a");
        a.href = url;
        a.download = "bep-plan.doc";
        popup.document.body.appendChild(a);
        a.click();
        popup.document.body.removeChild(a);
        URL.revokeObjectURL(url);
      });
    }
  } catch (e) {}
}

function buildWordDocument(groups) {
  var table = buildWordTable(groups);
  var footnotes = "<div class='footnotes'>"
    + "<p>* Ölçüt: Ölçüt (Gerçekleşme Düzeyi) yazılırken kazandırılmak istenen davranış kaç denemede başarılı sayılacak ise o düzey yazılmalıdır. Örn: 5 denemenin tamamında başarılı sayılacak ise 5/5 (%100), 5 denemenin 4'ünde öğrenci başarılı sayılacak ise 4/5 (%80), 5 denemenin 3'ünde öğrenci başarılı sayılacak ise 3/5 (%60) şeklinde yazılmalıdır.</p>"
    + "<p>** Eğitim ortamı düzenlemeleri: Öğrencinin amaçlarına yönelik belirlenen derse/gelişim alanına ilişkin yapılacak düzenlemeler (örn. fen laboratuvarının öğrencinin ihtiyaçlarına yönelik düzenlenmesi, öğretim materyali düzenlemeleri vb.) eklenmelidir.</p>"
    + "</div>";

  return "<!DOCTYPE html><html><head><meta charset='UTF-8>'"
    + "><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom><w:DoNotOptimizeForBrowser/></w:WordDocument></xml>"
    + "<style>"
    + "@page Section1{size:29.7cm 21cm; mso-page-orientation:landscape; margin:2cm;}"
    + "div.Section1{page:Section1;}"
    + "body{font-family:Arial,sans-serif;color:#1f2a36;}"
    + "h2{color:#b49b48;font-size:22px;margin-bottom:12px;}"
    + "table{width:100%;border-collapse:collapse;font-size:12px;table-layout:fixed;}"
    + "th,td{border:1px solid #6f7f90;padding:8px;vertical-align:top;word-wrap:break-word;}"
    + "th{background:#7b90a5;color:#fff;font-weight:700;text-align:center;}"
    + ".group-row td{background:#9cadc0;color:#fff;font-weight:700;}"
    + ".env-row td:first-child{font-weight:700;}"
    + ".footnotes{font-size:10pt;margin-top:18px;line-height:1.4;}"
    + "</style></head><body><div class='Section1'><h2>II – Bireyselleştirilmiş Eğitim Planı</h2>"
    + table + footnotes + "</div></body></html>";
}

function buildWordTable(groups) {
  var header = "<thead><tr>"
    + "<th>Uzun Dönemli Amaçlar</th>"
    + "<th>Kısa Dönemli Amaçlar</th>"
    + "<th>Ölçüt*</th>"
    + "<th>Yöntem ve Teknik</th>"
    + "<th>Kullanılacak Materyaller</th>"
    + "<th>Başlama ve Bitiş Tarihi</th>"
    + "<th>Değerlendirme Yöntem ve Teknikleri</th>"
    + "<th>Değerlendirme Tarihleri</th>"
    + "<th>Performans Yeterli (+) / Geliştirilmeli (-)</th>"
    + "</tr></thead>";
  var body = "<tbody>";
  groups.forEach(function(group) {
    body += "<tr class='group-row'><td colspan='9'>" + escapeHtml(group.title) + "</td></tr>";
    group.items.forEach(function(entry) {
      body += "<tr><td>" + escapeHtml(entry.longTerm) + "</td>"
        + "<td>" + escapeHtml(entry.shortTerm) + "</td>"
        + "<td>" + escapeHtml(entry.measurement || "-") + "</td>"
        + "<td>" + escapeHtml(entry.methods.length ? entry.methods.join(", ") : "-") + "</td>"
        + "<td>" + escapeHtml(entry.materials.length ? entry.materials.join(", ") : "-") + "</td>"
        + "<td>" + escapeHtml(entry.dateRange || "-") + "</td>"
        + "<td></td><td></td><td></td></tr>";
    });
  });
  var environmentText = "";
  var environmentCheckbox = document.getElementById("environmentCheckbox");
  var environmentTextarea = document.getElementById("environmentText");
  
  if (environmentCheckbox && environmentCheckbox.checked && environmentTextarea && environmentTextarea.value.trim()) {
    environmentText = escapeHtml(environmentTextarea.value.trim());
  } else {
    environmentText = "Herhangi bir düzenlemeye ihtiyaç duyulmamıştır.";
  }

  body += "<tr class='env-row'><td>Eğitim ortamı düzenlemeleri</td>"
    + "<td colspan='8'>" + environmentText + "</td></tr>";
  body += "</tbody>";
  return "<table>" + header + body + "</table>";
}


