function renderLongTermGoals() {
  longTermContainer.innerHTML = "";
  if (!state.selectedCourses.size) {
    longTermContainer.appendChild(createPlaceholder("Secilen dersler icin uzun donemli amaclar burada listelenecek."));
    return;
  }

  var stage = curriculumData[state.selectedStage];
  state.selectedCourses.forEach(function(courseId) {
    var course = stage.courses.find(function(c) { return c.id === courseId; });
    if (!course) {
      return;
    }

    var courseSection = document.createElement("div");
    courseSection.className = "grade-block";

    var title = document.createElement("h4");
    title.textContent = course.name + " (9., 10., 11. ve 12. Sınıflar)";
    courseSection.appendChild(title);

    Object.keys(course.longTerm).forEach(function(grade) {
      var goals = course.longTerm[grade];
      if (!goals.length) {
        return;
      }

      var gradeLabel = document.createElement("p");
      gradeLabel.style.fontWeight = "600";
      gradeLabel.style.margin = "10px 0 6px";
      gradeLabel.textContent = grade + ". Sınıf";
      courseSection.appendChild(gradeLabel);

      var list = document.createElement("ul");
      list.className = "long-term-list";

      goals.forEach(function(goal) {
        var li = document.createElement("li");
        var label = document.createElement("label");
        var checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.value = goal.id;
        checkbox.checked = state.selectedLongTerm.has(goal.id);
        checkbox.addEventListener("change", function() {
          if (checkbox.checked) {
            state.selectedLongTerm.add(goal.id);
          } else {
            state.selectedLongTerm.delete(goal.id);
            Array.from(state.shortTermStatus.keys()).forEach(function(key) {
              if (key.indexOf(goal.id + "-") === 0) {
                state.shortTermStatus.delete(key);
              }
            });
          }
          renderShortTermGoals();
        });

        label.appendChild(checkbox);
        label.appendChild(document.createTextNode(goal.title));
        li.appendChild(label);
        list.appendChild(li);
      });

      courseSection.appendChild(list);
    });

    longTermContainer.appendChild(courseSection);
  });
}


