initializeStageOptions();
renderCourses();
renderLongTermGoals();
renderShortTermGoals();

stageSelect.addEventListener("change", handleStageChange);

var coverButton = document.getElementById("coverButton");
if (coverButton) {
  coverButton.addEventListener("click", generateCover);
}

var environmentCheckbox = document.getElementById("environmentCheckbox");
var environmentInputContainer = document.getElementById("environmentInputContainer");
if (environmentCheckbox && environmentInputContainer) {
  environmentCheckbox.addEventListener("change", function() {
    environmentInputContainer.style.display = this.checked ? "block" : "none";
  });
}

// Destek odası checkbox toggle
var destekOdasiCheckbox = document.getElementById("destekOdasi");
var destekOdasiDetails = document.getElementById("destekOdasiDetails");
if (destekOdasiCheckbox && destekOdasiDetails) {
  destekOdasiCheckbox.addEventListener("change", function() {
    destekOdasiDetails.style.display = this.checked ? "block" : "none";
  });
}

// Üye ekleme fonksiyonu
var addMemberBtn = document.getElementById("addMemberBtn");
var membersContainer = document.getElementById("membersContainer");
if (addMemberBtn && membersContainer) {
  addMemberBtn.addEventListener("click", function() {
    var memberRow = document.createElement("div");
    memberRow.className = "member-row";
    memberRow.innerHTML = 
      '<div class="input-group">' +
        '<label>Görevi</label>' +
        '<input type="text" class="memberRole" placeholder="Ör. Ders Öğretmeni">' +
      '</div>' +
      '<div class="input-group">' +
        '<label>Adı Soyadı</label>' +
        '<input type="text" class="memberName" placeholder="Adı Soyadı">' +
      '</div>' +
      '<button type="button" class="remove-member-btn">Sil</button>';
    
    membersContainer.appendChild(memberRow);
    
    // Silme butonu event listener
    var removeBtn = memberRow.querySelector(".remove-member-btn");
    removeBtn.addEventListener("click", function() {
      memberRow.remove();
    });
  });
}

// Performans alanlarını ders seçimine göre güncelle
function updatePerformanceFields() {
  var performanceContainer = document.getElementById("performanceContainer");
  if (!performanceContainer) return;
  
  performanceContainer.innerHTML = "";
  
  if (!state.selectedStage || state.selectedCourses.size === 0) {
    performanceContainer.innerHTML = '<div class="placeholder">Kademe ve ders seçtikten sonra performans alanları burada görünecek.</div>';
    return;
  }
  
  var stage = curriculumData[state.selectedStage];
  state.selectedCourses.forEach(function(courseId) {
    var course = stage.courses.find(function(c) { return c.id === courseId; });
    if (course) {
      var item = document.createElement("div");
      item.className = "performance-item";
      item.innerHTML = 
        '<h4>' + course.name + '</h4>' +
        '<textarea id="performance-' + courseId + '" rows="3" placeholder="' + course.name + ' dersindeki mevcut performans düzeyini yazınız..."></textarea>';
      performanceContainer.appendChild(item);
    }
  });
}

// Global erişim için window'a ekle
window.updatePerformanceFields = updatePerformanceFields;

// Kademe değiştiğinde de performans alanlarını güncelle
var originalHandleStageChange = handleStageChange;
handleStageChange = function(event) {
  originalHandleStageChange(event);
  updatePerformanceFields();
};

// BEP Oluştur butonu - DOCX dosyası indirir
bepButton.addEventListener("click", function() {
  // Önce planı oluştur (tablo önizlemesi için)
  var result = generateBepPlan();
  
  // DOCX dosyasını oluştur ve indir
  if (typeof generateFullBepDocument === 'function') {
    generateFullBepDocument();
  } else {
    // Fallback: sadece önizleme penceresi aç
    if (result.entries.length) {
      openPlanWindow(result.tableHtml, result.groups);
    }
  }
});


