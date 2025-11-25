function generateBepPlan() {
  planSection.classList.remove("hidden");
  var entries = sortPlanEntries(collectPlanEntries());

  if (!entries.length) {
    planBody.innerHTML = "";
    planPlaceholder.classList.remove("hidden");
    planTableWrapper.hidden = true;
    return { entries: [], tableHtml: "", groups: [] };
  }

  var groups = groupPlanEntries(entries);

  planPlaceholder.classList.add("hidden");
  planTableWrapper.hidden = false;
  planBody.innerHTML = "";

  groups.forEach(function(group) {
    var headingRow = document.createElement("tr");
    var headingCell = document.createElement("td");
    headingCell.colSpan = 9;
    headingCell.className = "course-heading";
    headingCell.textContent = group.title;
    headingRow.appendChild(headingCell);
    planBody.appendChild(headingRow);

    group.items.forEach(function(entry) {
      var row = document.createElement("tr");
      row.appendChild(createTableCell(entry.longTerm));
      row.appendChild(createTableCell(entry.shortTerm));
      row.appendChild(createTableCell(entry.measurement || "-"));
      row.appendChild(createTableCell(entry.methods.length ? entry.methods.join(", ") : "-"));
      row.appendChild(createTableCell(entry.materials.length ? entry.materials.join(", ") : "-"));
      row.appendChild(createTableCell(entry.dateRange || "-"));
      row.appendChild(createTableCell(""));
      row.appendChild(createTableCell(""));
      row.appendChild(createTableCell(""));
      planBody.appendChild(row);
    });
  });

  appendEnvironmentRow(planBody);
  var tableHtml = planTableWrapper.innerHTML;
  return { entries: entries, tableHtml: tableHtml, groups: groups };
}

function sortPlanEntries(entries) {
  return entries.slice().sort(function(a, b) {
    var courseCompare = a.courseName.localeCompare(b.courseName);
    if (courseCompare !== 0) {
      return courseCompare;
    }
    return parseInt(a.grade, 10) - parseInt(b.grade, 10);
  });
}

function groupPlanEntries(entries) {
  var groups = [];
  var currentGroup = null;

  entries.forEach(function(entry) {
    var title = "Gelişim Alanı/Ders Adı: " + entry.courseName + " (" + entry.grade + ". Sınıf)";
    if (!currentGroup || currentGroup.title !== title) {
      currentGroup = { title: title, items: [] };
      groups.push(currentGroup);
    }
    currentGroup.items.push(entry);
  });

  return groups;
}

function appendEnvironmentRow(tbody) {
  var envRow = document.createElement("tr");
  envRow.className = "env-row";

  var envTitle = createTableCell("Eğitim ortamı düzenlemeleri");
  envTitle.style.fontWeight = "700";
  envRow.appendChild(envTitle);

  var environmentText = "";
  var environmentCheckbox = document.getElementById("environmentCheckbox");
  var environmentTextarea = document.getElementById("environmentText");
  
  if (environmentCheckbox && environmentCheckbox.checked && environmentTextarea && environmentTextarea.value.trim()) {
    environmentText = environmentTextarea.value.trim();
  } else {
    environmentText = "Herhangi bir düzenlemeye ihtiyaç duyulmamıştır.";
  }

  var envDetail = createTableCell(environmentText);
  envDetail.colSpan = 8;
  envRow.appendChild(envDetail);

  tbody.appendChild(envRow);
}

function collectPlanEntries() {
  var result = [];
  if (!state.selectedStage) {
    return result;
  }

  var stage = curriculumData[state.selectedStage];
  state.selectedCourses.forEach(function(courseId) {
    var course = stage.courses.find(function(courseItem) {
      return courseItem.id === courseId;
    });
    if (!course) {
      return;
    }

    Object.keys(course.longTerm).forEach(function(grade) {
      var goals = course.longTerm[grade];
      goals.forEach(function(goal) {
        if (!state.selectedLongTerm.has(goal.id)) {
          return;
        }

        goal.shortTerm.forEach(function(shortText, index) {
          var shortId = goal.id + "-st-" + index;
          if (state.shortTermStatus.get(shortId) !== "yapamaz") {
            return;
          }

          var measurementSelect = document.getElementById(shortId + "-measurement");
          var methodSelect = document.getElementById(shortId + "-method");
          var materialSelect = document.getElementById(shortId + "-materials");
          var startInput = document.getElementById(shortId + "-start");
          var endInput = document.getElementById(shortId + "-end");

          result.push({
            courseName: course.name,
            grade: grade,
            longTerm: goal.title,
            shortTerm: shortText,
            measurement: measurementSelect ? getMeasurementLabel(measurementSelect.value) : "",
            methods: methodSelect ? getSelectedOptions(methodSelect) : [],
            materials: materialSelect ? getSelectedOptions(materialSelect) : [],
            dateRange: formatDateRange(startInput ? startInput.value : "", endInput ? endInput.value : "")
          });
        });
      });
    });
  });

  return result;
}

function createTableCell(text) {
  var td = document.createElement("td");
  td.textContent = text || "";
  return td;
}


