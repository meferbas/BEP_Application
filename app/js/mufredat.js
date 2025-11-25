function makeCourse(id, name, longTerm) {
  return { id: id, name: name, longTerm: longTerm };
}

function goal(courseId, grade, title, shortTerm) {
  return {
    id: courseId + "-" + grade + "-" + slug(title),
    title: title,
    shortTerm: shortTerm
  };
}

function buildEnglishGoals() {
  return {
    9: [
      goal("ingilizce", "9", "i.9 Meeting New People And Introducing Oneself And Family Members", [
        "Students will be able to identify frequently used vocabulary for greetings and conversations in a simple recorded text.",
        "Students will be able to detect specific information about jobs, countries and nationalities."
      ]),
      goal("ingilizce", "9", "i.9 Talking About Possessions", [
        "Students will be able to name personal belongings in short dialogues.",
        "Students will be able to describe who an object belongs to using possessive adjectives."
      ])
    ],
    10: [
      goal("ingilizce", "10", "i.10 Expressing Opinions", [
        "Students will be able to share their preferences with supporting reasons in a short paragraph.",
        "Students will be able to ask for and respond to opinions during peer discussions."
      ])
    ],
    11: [
      goal("ingilizce", "11", "i.11 Talking About Past Events", [
        "Students will be able to sequence key events using simple past tense connectors.",
        "Students will be able to describe memorable experiences using time expressions."
      ])
    ],
    12: [
      goal("ingilizce", "12", "i.12 Asking And Answering Questions In An Interview", [
        "Students will be able to prepare structured interview questions about career choices.",
        "Students will be able to provide detailed responses using formal language."
      ])
    ]
  };
}

function buildGermanGoals() {
  return {
    9: [
      goal("almanca", "9", "a.9 Introducing Oneself And Others", [
        "Öğrenci basit selamlaşma ifadelerini kullanarak kendini tanıtır.",
        "Öğrenci aile bireylerini temel sıfatlarla tanımlar."
      ])
    ],
    10: [
      goal("almanca", "10", "a.10 Talking About Daily Routines", [
        "Öğrenci günlük rutinini saat belirterek anlatır.",
        "Öğrenci arkadaşının rutinini soran sorular oluşturur."
      ])
    ],
    11: [
      goal("almanca", "11", "a.11 Describing Past Holidays", [
        "Öğrenci geçtiğimiz tatilde neler yaptığını perfekt zamanla aktarır.",
        "Öğrenci tatil sırasında en sevdiği etkinliği ayrıntılandırır."
      ])
    ],
    12: [
      goal("almanca", "12", "a.12 Discussing Future Plans", [
        "Öğrenci üniversite planlarını doğru zaman yapılarıyla paylaşır.",
        "Öğrenci arkadaşının planlarına yönelik önerilerde bulunur."
      ])
    ]
  };
}

function buildPhysicsGoals() {
  return {
    9: [
      goal("fizik", "9", "F.9 Kuvvet ve Hareket", [
        "Öğrenci kuvvet, hız ve ivme ilişkisini grafik üzerinde yorumlar.",
        "Öğrenci günlük yaşamdan örneklerle net kuvvet kavramını açıklar."
      ])
    ],
    10: [
      goal("fizik", "10", "F.10 Enerji Dönüşümleri", [
        "Öğrenci enerji türlerini örnekleriyle sınıflandırır.",
        "Öğrenci enerji dönüşümü içeren bir deney tasarlar."
      ])
    ],
    11: [
      goal("fizik", "11", "F.11 Elektromanyetik Dalgalar", [
        "Öğrenci elektromanyetik spektrumu dalga boyuna göre sıralar.",
        "Öğrenci günlük teknolojilerde elektromanyetik dalgaların kullanımını açıklar."
      ])
    ],
    12: [
      goal("fizik", "12", "F.12 Modern Fizik Kavramları", [
        "Öğrenci fotoelektrik olayını enerji diyagramı üzerinde açıklar.",
        "Öğrenci modern fizik uygulamalarını mesleki alanlarla ilişkilendirir."
      ])
    ]
  };
}

function buildScienceGoals(courseId, label) {
  return {
    9: [
      goal(courseId, "9", label + " 9 Enerji Döngüleri", [
        "Öğrenci ekosistemlerde enerji aktarımını şema üzerinde gösterir.",
        "Öğrenci fotosentez ve solunum süreçlerini karşılaştırır."
      ])
    ],
    10: [
      goal(courseId, "10", label + " 10 Hücresel Yapılar", [
        "Öğrenci organellerin görevlerini örnekleriyle açıklar.",
        "Öğrenci hücre zarından madde geçişini deney tasarlayarak gösterir."
      ])
    ],
    11: [
      goal(courseId, "11", label + " 11 Genetik Biyoteknoloji", [
        "Öğrenci DNA temelli yapı taşlarını tanımlar.",
        "Öğrenci genetik mühendisliği uygulamalarına örnek verir."
      ])
    ],
    12: [
      goal(courseId, "12", label + " 12 İnsan Fizyolojisi", [
        "Öğrenci dolaşım sistemi bileşenlerini fonksiyonlarıyla eşleştirir.",
        "Öğrenci sinir sistemi hastalıklarını semptomlarıyla ilişkilendirir."
      ])
    ]
  };
}

function buildLiteratureGoals() {
  return {
    9: [
      goal("turk-dili", "9", "E.9 Hikaye Türü", [
        "Öğrenci hikaye türünün yapı unsurlarını belirler.",
        "Öğrenci okuduğu metni olay örgüsüne göre özetler."
      ])
    ],
    10: [
      goal("turk-dili", "10", "E.10 Şiir Çözümleme", [
        "Öğrenci şiirde ahenk unsurlarını tespit eder.",
        "Öğrenci şiirin temasıyla şairin yaşamı arasında bağlantı kurar."
      ])
    ],
    11: [
      goal("turk-dili", "11", "E.11 Roman İncelemesi", [
        "Öğrenci roman karakterlerini betimleyici kavramlarla analiz eder.",
        "Öğrenci anlatıcı bakış açısını sorgulayan sorular üretir."
      ])
    ],
    12: [
      goal("turk-dili", "12", "E.12 Cumhuriyet Dönemi Edebiyatı", [
        "Öğrenci Cumhuriyet dönemi edebi akımlarını ayırt eder.",
        "Öğrenci dönem sanatçılarının eserlerinden örnekler seçer."
      ])
    ]
  };
}

function buildMathGoals() {
  return {
    9: [
      goal("matematik", "9", "M.9 Cebirsel İfadeler", [
        "Öğrenci cebirsel ifadeleri sadeleştirir.",
        "Öğrenci çok adımlı denklemleri çözer."
      ])
    ],
    10: [
      goal("matematik", "10", "M.10 Fonksiyonlar", [
        "Öğrenci doğrusal fonksiyonların grafiklerini çizer.",
        "Öğrenci fonksiyonların günlük kullanım alanlarına örnek verir."
      ])
    ],
    11: [
      goal("matematik", "11", "M.11 Trigonometri", [
        "Öğrenci trigonometrik oranları dik üçgen üzerinde belirler.",
        "Öğrenci gerçek yaşam problemlerini trigonometrik ifadelerle modeller."
      ])
    ],
    12: [
      goal("matematik", "12", "M.12 İntegral Uygulamaları", [
        "Öğrenci integrali alan hesaplamalarında kullanır.",
        "Öğrenci integral ile hız ve konum ilişkisini analiz eder."
      ])
    ]
  };
}

function buildChemistryGoals() {
  return {
    9: [
      goal("kimya", "9", "K.9 Atomun Yapısı", [
        "Öğrenci atom altı parçacıkları tanımlar.",
        "Öğrenci elementlerin periyodik sistemdeki yerlerini açıklar."
      ])
    ],
    10: [
      goal("kimya", "10", "K.10 Kimyasal Tepkimeler", [
        "Öğrenci kimyasal denklemleri denkleştirir.",
        "Öğrenci tepkime hızını etkileyen faktörleri örnekler."
      ])
    ],
    11: [
      goal("kimya", "11", "K.11 Termokimya", [
        "Öğrenci endotermik ve ekzotermik tepkimeleri ayırt eder.",
        "Öğrenci entalpi değişimini deneysel verilere göre hesaplar."
      ])
    ],
    12: [
      goal("kimya", "12", "K.12 Organik Kimya", [
        "Öğrenci temel organik bileşik sınıflarını tanımlar.",
        "Öğrenci tepkime mekanizmalarını basit modellerle gösterir."
      ])
    ]
  };
}

function buildCurriculum() {
  return {
    ortaogretim: {
      label: "Ortaöğretim",
      courses: [
        makeCourse("ingilizce", "İngilizce", buildEnglishGoals()),
        makeCourse("almanca", "Almanca", buildGermanGoals()),
        makeCourse("fizik", "Fizik", buildPhysicsGoals()),
        makeCourse("biyoloji", "Biyoloji", buildScienceGoals("biyoloji", "Biyoloji")),
        makeCourse("turk-dili", "Türk Dili ve Edebiyatı", buildLiteratureGoals()),
        makeCourse("matematik", "Matematik", buildMathGoals()),
        makeCourse("kimya", "Kimya", buildChemistryGoals())
      ]
    },
    okulOncesi: { label: "Okul Öncesi", courses: [] },
    ilkogretim: { label: "İlköğretim", courses: [] },
    mesleki: { label: "Mesleki Ortaöğretim", courses: [] },
    ozelOkulOncesi: { label: "Özel Eğitim Okul Öncesi", courses: [] },
    ozel1: { label: "Özel Eğitim 1. Kademe", courses: [] },
    ozel2: { label: "Özel Eğitim 2. Kademe", courses: [] },
    ozel3: { label: "Özel Eğitim 3. Kademe", courses: [] }
  };
}


