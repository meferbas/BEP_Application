function generateCover() {
  var schoolName = document.getElementById("schoolInput").value.trim();
  var studentName = document.getElementById("studentNameInput").value.trim();
  var studentNumber = document.getElementById("studentNumberInput").value.trim();

  if (!schoolName || !studentName || !studentNumber) {
    alert("Lütfen tüm kapak bilgilerini doldurun (Okul Adı, Öğrenci Adı Soyadı, Öğrenci Okul Numarası).");
    return;
  }

  fetch("../bep_kapak.docx")
    .then(function(response) {
      if (!response.ok) {
        throw new Error("Kapak şablonu yüklenemedi");
      }
      return response.arrayBuffer();
    })
    .then(function(arrayBuffer) {
      var zip = new PizZip(arrayBuffer);
      var doc = new window.docxtemplater(zip, {
        paragraphLoop: true,
        linebreaks: true
      });

      doc.setData({
        OKUL_ADI: schoolName,
        OGRENCI_ADI: studentName,
        OGRENCI_NUMARASI: studentNumber
      });

      try {
        doc.render();
      } catch (error) {
        console.error("Şablon render hatası:", error);
        alert("Kapak oluşturulurken bir hata oluştu. Lütfen tekrar deneyin.");
        return;
      }

      var blob = doc.getZip().generate({
        type: "blob",
        mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      });

      var url = URL.createObjectURL(blob);
      var link = document.createElement("a");
      link.href = url;
      link.download = "bep-kapak.docx";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    })
    .catch(function(error) {
      console.error("Kapak oluşturma hatası:", error);
      alert("Kapak oluşturulurken bir hata oluştu: " + error.message);
    });
}

