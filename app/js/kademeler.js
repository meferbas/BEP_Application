function initializeStageOptions() {
  Object.keys(curriculumData).forEach(function(key) {
    var option = document.createElement("option");
    option.value = key;
    option.textContent = curriculumData[key].label;
    stageSelect.appendChild(option);
  });
}

function handleStageChange(event) {
  state.selectedStage = event.target.value;
  state.selectedCourses.clear();
  state.selectedLongTerm.clear();
  state.shortTermStatus.clear();
  renderCourses();
  renderLongTermGoals();
  renderShortTermGoals();
}

function renderCourses() {
  courseList.innerHTML = "";
  if (!state.selectedStage) {
    coursePlaceholder.textContent = "Kademe seçerek dersleri görüntüleyin.";
    coursePlaceholder.style.display = "block";
    return;
  }

  var stage = curriculumData[state.selectedStage];
  if (!stage.courses.length) {
    coursePlaceholder.textContent = "Bu kademe icin ders listesi yakinda eklenecek.";
    coursePlaceholder.style.display = "block";
    return;
  }

  coursePlaceholder.style.display = "none";
  stage.courses.forEach(function(course) {
    var li = document.createElement("li");
    var label = document.createElement("label");
    var checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = course.id;
    checkbox.checked = state.selectedCourses.has(course.id);
    checkbox.addEventListener("change", function(evt) {
      if (evt.target.checked) {
        state.selectedCourses.add(course.id);
      } else {
        state.selectedCourses.delete(course.id);
        state.selectedLongTerm.forEach(function(goalId) {
          if (goalId.indexOf(course.id + "-") === 0) {
            state.selectedLongTerm.delete(goalId);
          }
        });
        Array.from(state.shortTermStatus.keys()).forEach(function(key) {
          if (key.indexOf(course.id + "-") === 0) {
            state.shortTermStatus.delete(key);
          }
        });
      }
      renderLongTermGoals();
      renderShortTermGoals();
      // Performans alanlarını güncelle
      if (typeof updatePerformanceFields === 'function') {
        updatePerformanceFields();
      }
    });

    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(course.name));
    li.appendChild(label);
    courseList.appendChild(li);
  });
}


