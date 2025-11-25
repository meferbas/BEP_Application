function createPlaceholder(text) {
  var div = document.createElement("div");
  div.className = "placeholder";
  div.textContent = text;
  return div;
}

function buildSelectField(id, labelText, options, multiple) {
  var field = document.createElement("div");
  field.className = "field";
  var label = document.createElement("label");
  label.htmlFor = id;
  label.textContent = labelText;
  field.appendChild(label);
  var select = document.createElement("select");
  select.id = id;
  if (multiple) {
    select.multiple = true;
  }
  options.forEach(function(option) {
    var opt = document.createElement("option");
    if (typeof option === "string") {
      opt.value = option;
      opt.textContent = option;
    } else {
      opt.value = option.value;
      opt.textContent = option.label;
    }
    select.appendChild(opt);
  });
  field.appendChild(select);
  return field;
}

function buildDateField(id, labelText) {
  var field = document.createElement("div");
  field.className = "field";
  var label = document.createElement("label");
  label.htmlFor = id;
  label.textContent = labelText;
  field.appendChild(label);
  var input = document.createElement("input");
  input.type = "date";
  input.id = id;
  field.appendChild(input);
  return field;
}

function getMeasurementLabel(value) {
  if (!value) {
    return "";
  }
  var option = measurementOptions.find(function(item) {
    return item.value === value;
  });
  return option ? option.label : value;
}

function getSelectedOptions(selectElement) {
  return Array.from((selectElement && selectElement.selectedOptions) || []).map(function(option) {
    return option.textContent.trim();
  }).filter(function(item) {
    return item.length > 0;
  });
}

function formatDateRange(startValue, endValue) {
  var start = formatSingleDate(startValue);
  var end = formatSingleDate(endValue);
  if (start && end) {
    return start + " - " + end;
  }
  return start || end || "";
}

function formatSingleDate(value) {
  if (!value) {
    return "";
  }
  var date = new Date(value);
  if (isNaN(date.getTime())) {
    return "";
  }
  var monthIndex = date.getMonth();
  var year = date.getFullYear();
  return MONTH_NAMES_TR[monthIndex] + " " + year;
}

function escapeHtml(text) {
  return (text || "").replace(/[&<>"']/g, function(char) {
    switch (char) {
      case "&": return "&amp;";
      case "<": return "&lt;";
      case ">": return "&gt;";
      case '"': return "&quot;";
      case "'": return "&#39;";
      default: return char;
    }
  });
}

function slug(text) {
  if (!text) {
    return "";
  }
  var normalized = text.toString().trim().toLowerCase();
  var replacements = [
    { pattern: /[çÇ]/g, value: "c" },
    { pattern: /[ğĞ]/g, value: "g" },
    { pattern: /[ıİ]/g, value: "i" },
    { pattern: /[öÖ]/g, value: "o" },
    { pattern: /[şŞ]/g, value: "s" },
    { pattern: /[üÜ]/g, value: "u" }
  ];
  replacements.forEach(function(rep) {
    normalized = normalized.replace(rep.pattern, rep.value);
  });
  return normalized
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}


