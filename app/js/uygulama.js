const state = {
  selectedStage: "",
  selectedCourses: new Set(),
  selectedLongTerm: new Set(),
  shortTermStatus: new Map()
};

const curriculumData = buildCurriculum();

const stageSelect = document.getElementById("stageSelect");
const courseList = document.getElementById("courseList");
const coursePlaceholder = document.getElementById("coursePlaceholder");
const longTermContainer = document.getElementById("longTermContainer");
const shortTermContainer = document.getElementById("shortTermContainer");
const bepButton = document.getElementById("bepButton");
const planSection = document.getElementById("bepPlanSection");
const planPlaceholder = document.getElementById("planPlaceholder");
const planTableWrapper = document.getElementById("planTableWrapper");
const planBody = document.getElementById("bepPlanBody");

// Öğrenci adı ve okul numarası senkronizasyonu
const studentNameInput = document.getElementById("studentNameInput");
const studentNumberInput = document.getElementById("studentNumberInput");
const ogrenciAdi = document.getElementById("ogrenciAdi");
const okulNo = document.getElementById("okulNo");

if (studentNameInput && ogrenciAdi) {
  studentNameInput.addEventListener("input", function() {
    ogrenciAdi.value = this.value;
  });
  ogrenciAdi.addEventListener("input", function() {
    studentNameInput.value = this.value;
  });
}

if (studentNumberInput && okulNo) {
  studentNumberInput.addEventListener("input", function() {
    okulNo.value = this.value;
  });
  okulNo.addEventListener("input", function() {
    studentNumberInput.value = this.value;
  });
}

// Form verilerini toplama fonksiyonu
function collectFormData() {
  return {
    // Kapak bilgileri
    okulAdi: document.getElementById("schoolInput")?.value || "",
    
    // Öğrenci bilgileri
    tcKimlik: document.getElementById("tcKimlik")?.value || "",
    ogrenciAdi: document.getElementById("ogrenciAdi")?.value || "",
    dogumTarihi: document.getElementById("dogumTarihi")?.value || "",
    dogumYeri: document.getElementById("dogumYeri")?.value || "",
    sinif: document.getElementById("sinif")?.value || "",
    okulNo: document.getElementById("okulNo")?.value || "",
    tpiAdi: document.getElementById("tpiAdi")?.value || "",
    ramRaporNo: document.getElementById("ramRaporNo")?.value || "",
    ramRaporTarihi: document.getElementById("ramRaporTarihi")?.value || "",
    egitimOrtami: document.getElementById("egitimOrtami")?.value || "",
    ypiDurum: document.getElementById("ypiDurum")?.value || "",
    bepDonem: document.getElementById("bepDonem")?.value || "",
    
    // Ek bilgiler (yeni eklenen)
    oncekiDestekEgitim: document.getElementById("oncekiDestekEgitim")?.value || "",
    mevcutDestekEgitim: document.getElementById("mevcutDestekEgitim")?.value || "",
    destekMateryalleri: document.getElementById("destekMateryalleri")?.value || "",
    saglikBilgileri: document.getElementById("saglikBilgileri")?.value || "",
    
    // Aile bilgileri
    anneAdi: document.getElementById("anneAdi")?.value || "",
    anneMeslek: document.getElementById("anneMeslek")?.value || "",
    anneTelefon: document.getElementById("anneTelefon")?.value || "",
    babaAdi: document.getElementById("babaAdi")?.value || "",
    babaMeslek: document.getElementById("babaMeslek")?.value || "",
    babaTelefon: document.getElementById("babaTelefon")?.value || "",
    evAdresi: document.getElementById("evAdresi")?.value || "",
    
    // Eğitsel performans (yeni eklenen)
    gelisimOykusu: document.getElementById("gelisimOykusu")?.value || "",
    davranisProblemi: document.getElementById("davranisProblemi")?.value || "",
    performans: collectPerformanceData(),
    
    // BEP Birim kararları
    destekOdasi: document.getElementById("destekOdasi")?.checked || false,
    destekDers: document.getElementById("destekDers")?.value || "",
    destekSaat: document.getElementById("destekSaat")?.value || "",
    sinifIciDestek: document.getElementById("sinifIciDestek")?.checked || false,
    ozelEgitimDestek: document.getElementById("ozelEgitimDestek")?.checked || false,
    digerKararlarA: document.getElementById("digerKararlarA")?.value || "",
    aileBilgilendirme: document.getElementById("aileBilgilendirme")?.value || "",
    digerKararlarC: document.getElementById("digerKararlarC")?.value || "",
    
    // Eğitim ortamı düzenlemeleri
    egitimOrtamiDuzenleme: document.getElementById("environmentCheckbox")?.checked || false,
    egitimOrtamiText: document.getElementById("environmentText")?.value || "",
    
    // Birim üyeleri
    birimUyeleri: collectMembersData()
  };
}

function collectPerformanceData() {
  var performanceData = {};
  state.selectedCourses.forEach(function(courseId) {
    var textarea = document.getElementById("performance-" + courseId);
    if (textarea) {
      performanceData[courseId] = textarea.value;
    }
  });
  return performanceData;
}

function collectMembersData() {
  var members = [];
  var memberRows = document.querySelectorAll("#membersContainer .member-row");
  memberRows.forEach(function(row) {
    var role = row.querySelector(".memberRole")?.value || "";
    var name = row.querySelector(".memberName")?.value || "";
    if (role || name) {
      members.push({ gorevi: role, adiSoyadi: name });
    }
  });
  return members;
}


