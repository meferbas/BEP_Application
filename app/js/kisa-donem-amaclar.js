function createInterventionPanel(prefix) {
  var container = document.createElement("div");
  container.className = "intervention-details";

  var grid = document.createElement("div");
  grid.className = "intervention-grid";

  grid.appendChild(buildSelectField(prefix + "-measurement", "Olcut", measurementOptions));
  grid.appendChild(buildSelectField(prefix + "-method", "Ogretim Yontemi", teachingMethods, true));
  grid.appendChild(buildSelectField(prefix + "-materials", "Kullanilacak Materyaller", materials, true));
  grid.appendChild(buildDateField(prefix + "-start", "Baslama Tarihi"));
  grid.appendChild(buildDateField(prefix + "-end", "Bitis Tarihi"));

  container.appendChild(grid);
  return container;
}

function renderShortTermGoals() {
  shortTermContainer.innerHTML = "";
  if (!state.selectedLongTerm.size) {
    shortTermContainer.appendChild(createPlaceholder("Uzun dönemli amaç seçtiğinizde kısa dönemli amaçlar burada belirecek."));
    return;
  }

  var stage = curriculumData[state.selectedStage];
  state.selectedCourses.forEach(function(courseId) {
    var course = stage.courses.find(function(c) { return c.id === courseId; });
    if (!course) {
      return;
    }

    Object.keys(course.longTerm).forEach(function(grade) {
      var goals = course.longTerm[grade];
      goals.forEach(function(goal) {
        if (!state.selectedLongTerm.has(goal.id)) {
          return;
        }

        var article = document.createElement("article");
        var header = document.createElement("header");
        var heading = document.createElement("h4");
        heading.textContent = course.name + " (" + grade + ". Sınıf) - " + goal.title;
        header.appendChild(heading);
        article.appendChild(header);

        goal.shortTerm.forEach(function(text, index) {
          var shortId = goal.id + "-st-" + index;
          var status = state.shortTermStatus.get(shortId) || "yapar";

          var wrapper = document.createElement("div");
          wrapper.className = "short-term-goal";

          var goalHeader = document.createElement("div");
          goalHeader.className = "goal-header";
          goalHeader.appendChild(document.createTextNode(text));

          var select = document.createElement("select");
          select.innerHTML = '<option value="yapar">Yapar</option><option value="yapamaz">Yapamaz</option>';
          select.value = status;
          goalHeader.appendChild(select);
          wrapper.appendChild(goalHeader);

          var details = createInterventionPanel(shortId);
          details.hidden = status !== "yapamaz";
          wrapper.appendChild(details);

          select.addEventListener("change", function() {
            state.shortTermStatus.set(shortId, select.value);
            details.hidden = select.value !== "yapamaz";
          });

          article.appendChild(wrapper);
        });

        shortTermContainer.appendChild(article);
      });
    });
  });
}


