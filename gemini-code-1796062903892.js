/* =========================================================
   Student Performance Analytics and Insights - Vanilla JS
   Replicates your Python/Pandas EDA cleaning & visualizations
   ========================================================= */

// 1. Demonstration fallback records (matching your notebook's exact 17 columns)
// Used only if the user opens index.html directly without uploading the CSV yet.
const SAMPLE_DEMO_DATA = [
  { Student_ID: "STU0001", Gender: "Female", Age: 22, Department: "Electronics", Attendance_Percentage: 93.6, Study_Hours_Per_Week: 24.7, Previous_GPA: 4.57, Assignments_Completed: 8, Sleep_Hours_Per_Day: 8.6, Extracurricular_Activities: "No", Internet_Access: "No", Parental_Education: "Postgraduate", Math_Score: 61, Programming_Score: 30, Communication_Score: 88, Final_Exam_Score: 57, Result_Status: "Pass" },
  { Student_ID: "STU0002", Gender: "Female", Age: 20, Department: null, Attendance_Percentage: 92.0, Study_Hours_Per_Week: 16.1, Previous_GPA: 5.36, Assignments_Completed: 10, Sleep_Hours_Per_Day: 7.3, Extracurricular_Activities: "No", Internet_Access: "Yes", Parental_Education: "Postgraduate", Math_Score: 87, Programming_Score: 42, Communication_Score: 71, Final_Exam_Score: 60, Result_Status: "Pass" },
  { Student_ID: "STU0003", Gender: "Male", Age: 17, Department: "AI & Data Science", Attendance_Percentage: 95.2, Study_Hours_Per_Week: 27.5, Previous_GPA: 5.17, Assignments_Completed: 5, Sleep_Hours_Per_Day: 4.3, Extracurricular_Activities: "Yes", Internet_Access: "No", Parental_Education: "School", Math_Score: 80, Programming_Score: 75, Communication_Score: 94, Final_Exam_Score: 73, Result_Status: "Pass" },
  { Student_ID: "STU0004", Gender: "Male", Age: 22, Department: "AI & Data Science", Attendance_Percentage: 76.1, Study_Hours_Per_Week: 7.4, Previous_GPA: 4.78, Assignments_Completed: null, Sleep_Hours_Per_Day: 6.9, Extracurricular_Activities: "Yes", Internet_Access: "Yes", Parental_Education: "Graduate", Math_Score: 74, Programming_Score: 96, Communication_Score: 55, Final_Exam_Score: 75, Result_Status: "Pass" },
  { Student_ID: "STU0005", Gender: "Female", Age: 20, Department: "Civil", Attendance_Percentage: null, Study_Hours_Per_Week: 10.8, Previous_GPA: 8.09, Assignments_Completed: 10, Sleep_Hours_Per_Day: 5.2, Extracurricular_Activities: "Yes", Internet_Access: "No", Parental_Education: "School", Math_Score: 84, Programming_Score: 83, Communication_Score: 83, Final_Exam_Score: 76, Result_Status: "Pass" },
  { Student_ID: "STU0006", Gender: "Male", Age: 21, Department: "Computer Science", Attendance_Percentage: 84.5, Study_Hours_Per_Week: 21.0, Previous_GPA: 7.45, Assignments_Completed: 12, Sleep_Hours_Per_Day: 7.0, Extracurricular_Activities: "Yes", Internet_Access: "Yes", Parental_Education: "Graduate", Math_Score: 78, Programming_Score: 85, Communication_Score: 72, Final_Exam_Score: 79, Result_Status: "Pass" },
  { Student_ID: "STU0007", Gender: "Female", Age: 19, Department: "IT", Attendance_Percentage: 61.2, Study_Hours_Per_Week: 5.5, Previous_GPA: 5.10, Assignments_Completed: 3, Sleep_Hours_Per_Day: 6.1, Extracurricular_Activities: "No", Internet_Access: "Yes", Parental_Education: "High School", Math_Score: 31, Programming_Score: 28, Communication_Score: 40, Final_Exam_Score: 34, Result_Status: "Fail" },
  { Student_ID: "STU0008", Gender: "Male", Age: 23, Department: "Mechanical", Attendance_Percentage: 88.4, Study_Hours_Per_Week: 19.3, Previous_GPA: 6.82, Assignments_Completed: 9, Sleep_Hours_Per_Day: 7.5, Extracurricular_Activities: "No", Internet_Access: "Yes", Parental_Education: "Graduate", Math_Score: 68, Programming_Score: 64, Communication_Score: 66, Final_Exam_Score: 66, Result_Status: "Pass" },
  { Student_ID: "STU0009", Gender: "Female", Age: 18, Department: "Computer Science", Attendance_Percentage: 58.0, Study_Hours_Per_Week: 4.2, Previous_GPA: 4.90, Assignments_Completed: 2, Sleep_Hours_Per_Day: 8.2, Extracurricular_Activities: "No", Internet_Access: "No", Parental_Education: "School", Math_Score: 25, Programming_Score: 33, Communication_Score: 38, Final_Exam_Score: 32, Result_Status: "Fail" },
  { Student_ID: "STU0010", Gender: "Other", Age: 21, Department: "Electronics", Attendance_Percentage: 79.5, Study_Hours_Per_Week: 15.8, Previous_GPA: 7.12, Assignments_Completed: 11, Sleep_Hours_Per_Day: 6.8, Extracurricular_Activities: "Yes", Internet_Access: "Yes", Parental_Education: "Postgraduate", Math_Score: 70, Programming_Score: 72, Communication_Score: 65, Final_Exam_Score: 69, Result_Status: "Pass" },
  { Student_ID: "STU0011", Gender: "Male", Age: 20, Department: "Civil", Attendance_Percentage: 91.0, Study_Hours_Per_Week: 26.4, Previous_GPA: 8.30, Assignments_Completed: 14, Sleep_Hours_Per_Day: 7.1, Extracurricular_Activities: "Yes", Internet_Access: "Yes", Parental_Education: "Graduate", Math_Score: 89, Programming_Score: 81, Communication_Score: 77, Final_Exam_Score: 82, Result_Status: "Pass" },
  { Student_ID: "STU0012", Gender: "Female", Age: 22, Department: "IT", Attendance_Percentage: 74.8, Study_Hours_Per_Week: 14.2, Previous_GPA: 6.40, Assignments_Completed: 7, Sleep_Hours_Per_Day: 6.5, Extracurricular_Activities: "No", Internet_Access: "Yes", Parental_Education: "High School", Math_Score: 58, Programming_Score: 67, Communication_Score: 62, Final_Exam_Score: 62, Result_Status: "Pass" },
  { Student_ID: "STU0013", Gender: "Male", Age: 24, Department: "Mechanical", Attendance_Percentage: 63.5, Study_Hours_Per_Week: 8.9, Previous_GPA: 5.55, Assignments_Completed: 4, Sleep_Hours_Per_Day: 5.8, Extracurricular_Activities: "No", Internet_Access: "No", Parental_Education: "School", Math_Score: 36, Programming_Score: 35, Communication_Score: 42, Final_Exam_Score: 38, Result_Status: "Fail" },
  { Student_ID: "STU0014", Gender: "Female", Age: 19, Department: "AI & Data Science", Attendance_Percentage: 86.7, Study_Hours_Per_Week: 22.1, Previous_GPA: 8.75, Assignments_Completed: 13, Sleep_Hours_Per_Day: 7.4, Extracurricular_Activities: "Yes", Internet_Access: "Yes", Parental_Education: "Postgraduate", Math_Score: 91, Programming_Score: 94, Communication_Score: 85, Final_Exam_Score: 90, Result_Status: "Pass" },
  { Student_ID: "STU0015", Gender: "Male", Age: 20, Department: "Computer Science", Attendance_Percentage: 81.3, Study_Hours_Per_Week: 18.0, Previous_GPA: 6.95, Assignments_Completed: 9, Sleep_Hours_Per_Day: 7.0, Extracurricular_Activities: "Yes", Internet_Access: "Yes", Parental_Education: "Graduate", Math_Score: 64, Programming_Score: 71, Communication_Score: 60, Final_Exam_Score: 65, Result_Status: "Pass" }
];

const EXPECTED_COLUMNS = [
  "Student_ID", "Gender", "Age", "Department", "Attendance_Percentage",
  "Study_Hours_Per_Week", "Previous_GPA", "Assignments_Completed",
  "Sleep_Hours_Per_Day", "Extracurricular_Activities", "Internet_Access",
  "Parental_Education", "Math_Score", "Programming_Score",
  "Communication_Score", "Final_Exam_Score", "Result_Status"
];

const NUMERIC_COLUMNS = [
  "Age", "Attendance_Percentage", "Study_Hours_Per_Week", "Previous_GPA",
  "Assignments_Completed", "Sleep_Hours_Per_Day", "Math_Score",
  "Programming_Score", "Communication_Score", "Final_Exam_Score"
];

// Global Application State
const state = {
  isSampleData: true,
  sourceFilename: "Demo Sample (15 rows)",
  rawRowCount: 15,
  duplicatesRemoved: 0,
  cleanedData: [],
  filteredData: [],
  searchQuery: "",
  departmentFilter: "ALL",
  statusFilter: "ALL",
  sortColumn: "Student_ID",
  sortDirection: "asc",
  currentPage: 1,
  rowsPerPage: 10,
  charts: {}
};

// =========================================================
// Initialization
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  setupEventListeners();
  loadDemoDataset();
  tryAutoLoadLocalCSV();
});

// Automatically attempts to load local CSV if opened via a local server (e.g., Live Server / python -m http.server)
async function tryAutoLoadLocalCSV() {
  const candidateFiles = [
    "student_performance_nulls_duplicates_1500.csv",
    "Student_Performance_Cleaned.csv"
  ];

  for (const filename of candidateFiles) {
    try {
      const response = await fetch(filename);
      if (response.ok) {
        const csvText = await response.text();
        processRawCSV(csvText, filename);
        break;
      }
    } catch (err) {
      // Silently ignore fetch errors when opened via file:// protocol; user can use Upload CSV button
    }
  }
}

function loadDemoDataset() {
  state.isSampleData = true;
  state.sourceFilename = "Demo Sample (15 rows)";
  state.rawRowCount = SAMPLE_DEMO_DATA.length;
  state.duplicatesRemoved = 0;
  state.cleanedData = SAMPLE_DEMO_DATA.map((row) => ({ ...row }));
  updateDatasetBanner();
  populateDepartmentDropdown();
  renderPreprocessingSection();
  applyFiltersAndRender();
}

// =========================================================
// CSV Parsing & Preprocessing (Mirrors Python Notebook)
// =========================================================
function processRawCSV(csvText, filename) {
  const lines = csvText.split(/\r?\n/).filter((line) => line.trim() !== "");
  if (lines.length < 2) {
    alert("The uploaded CSV file appears to be empty.");
    return;
  }

  // Step 1: Strip extra spaces from column headers (df.columns = df.columns.str.strip())
  const headers = parseCSVLine(lines[0]).map((h) => h.trim());

  // Step 2: Parse rows and strip whitespace from string values
  const rawRecords = [];
  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]);
    if (values.length === 0) continue;

    const record = {};
    headers.forEach((col, idx) => {
      const rawVal = values[idx] !== undefined ? values[idx].trim() : "";
      record[col] = rawVal === "" || rawVal.toLowerCase() === "nan" ? null : rawVal;
    });
    rawRecords.push(record);
  }

  // Step 3: Exact duplicate row detection and removal (df.drop_duplicates())
  const seenRows = new Set();
  const deduplicated = [];
  let duplicateCount = 0;

  rawRecords.forEach((row) => {
    const rowSignature = EXPECTED_COLUMNS.map((c) => (row[c] === null ? "__NULL__" : String(row[c]))).join("||");
    if (seenRows.has(rowSignature)) {
      duplicateCount++;
    } else {
      seenRows.add(rowSignature);
      deduplicated.push(row);
    }
  });

  // Step 4: Numeric type coercion (pd.to_numeric(..., errors="coerce"))
  // Missing values remain null (not imputed or dropped, matching the notebook)
  const cleaned = deduplicated.map((row) => {
    const cleanRow = { ...row };
    NUMERIC_COLUMNS.forEach((col) => {
      if (cleanRow[col] === null || cleanRow[col] === undefined || cleanRow[col] === "") {
        cleanRow[col] = null;
      } else {
        const parsed = Number(cleanRow[col]);
        cleanRow[col] = Number.isFinite(parsed) ? parsed : null;
      }
    });
    return cleanRow;
  });

  state.isSampleData = false;
  state.sourceFilename = filename;
  state.rawRowCount = rawRecords.length;
  state.duplicatesRemoved = duplicateCount;
  state.cleanedData = cleaned;
  state.currentPage = 1;

  updateDatasetBanner();
  populateDepartmentDropdown();
  renderPreprocessingSection();
  applyFiltersAndRender();
}

// Handles standard CSV fields including quoted strings
function parseCSVLine(line) {
  const result = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === "," && !inQuotes) {
      result.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current);
  return result;
}

function updateDatasetBanner() {
  const banner = document.getElementById("dataset-banner");
  const badge = document.getElementById("dataset-badge");
  const text = document.getElementById("dataset-banner-text");
  const sidebarLabel = document.getElementById("dataset-source-label");

  sidebarLabel.textContent = `${state.sourceFilename} (${state.cleanedData.length} rows)`;

  if (state.isSampleData) {
    banner.className = "status-banner sample-mode";
    badge.textContent = "DEMO SAMPLE DATA";
    text.innerHTML =
      'Showing 15 demonstration rows matching your notebook schema. Click <strong>Upload CSV</strong> and select <code>student_performance_nulls_duplicates_1500.csv</code> (or <code>Student_Performance_Cleaned.csv</code>) to analyze your full 1,485-record dataset.';
  } else {
    banner.className = "status-banner real-mode";
    badge.textContent = "ACTUAL EDA DATASET LOADED";
    text.innerHTML = `Loaded <strong>${state.sourceFilename}</strong> (${state.rawRowCount.toLocaleString()} raw rows &rarr; ${state.duplicatesRemoved} duplicates removed &rarr; <strong>${state.cleanedData.length.toLocaleString()} cleaned records</strong>).`;
  }
}

// =========================================================
// Filtering, Sorting & Rendering Pipeline
// =========================================================
function populateDepartmentDropdown() {
  const select = document.getElementById("department-filter");
  const departments = new Set();

  state.cleanedData.forEach((row) => {
    if (row.Department) departments.add(row.Department);
  });

  select.innerHTML = '<option value="ALL">All Departments</option>';
  Array.from(departments)
    .sort()
    .forEach((dept) => {
      const option = document.createElement("option");
      option.value = dept;
      option.textContent = dept;
      select.appendChild(option);
    });
}

function applyFiltersAndRender() {
  const query = state.searchQuery.toLowerCase().trim();

  // 1. Filter records
  let result = state.cleanedData.filter((row) => {
    const matchesDept =
      state.departmentFilter === "ALL" || row.Department === state.departmentFilter;
    const matchesStatus =
      state.statusFilter === "ALL" || row.Result_Status === state.statusFilter;

    if (!matchesDept || !matchesStatus) return false;

    if (!query) return true;
    const searchableText = [
      row.Student_ID,
      row.Gender,
      row.Department,
      row.Result_Status,
      row.Parental_Education
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return searchableText.includes(query);
  });

  // 2. Sort records
  const col = state.sortColumn;
  const dir = state.sortDirection === "asc" ? 1 : -1;

  result.sort((a, b) => {
    const valA = a[col];
    const valB = b[col];
    if (valA === null && valB === null) return 0;
    if (valA === null) return 1;
    if (valB === null) return -1;

    if (typeof valA === "number" && typeof valB === "number") {
      return (valA - valB) * dir;
    }
    return String(valA).localeCompare(String(valB)) * dir;
  });

  state.filteredData = result;

  // Update all dashboard sections dynamically
  renderKPICards();
  renderAllCharts();
  renderStudentTable();
  renderInsightsSection();
}

// Helper: Calculate arithmetic mean ignoring null/NaN (matches Pandas .mean())
function calculateMean(rows, field) {
  let sum = 0;
  let count = 0;
  rows.forEach((r) => {
    if (typeof r[field] === "number" && !Number.isNaN(r[field])) {
      sum += r[field];
      count++;
    }
  });
  return count > 0 ? sum / count : 0;
}

// =========================================================
// Section A: Dynamic Statistic Cards
// =========================================================
function renderKPICards() {
  const rows = state.filteredData;
  const total = rows.length;

  const avgFinal = calculateMean(rows, "Final_Exam_Score");
  const avgAttendance = calculateMean(rows, "Attendance_Percentage");
  const avgStudy = calculateMean(rows, "Study_Hours_Per_Week");

  const passCount = rows.filter((r) => r.Result_Status === "Pass").length;
  const failCount = rows.filter((r) => r.Result_Status === "Fail").length;

  const passPct = total > 0 ? (passCount / total) * 100 : 0;
  const failPct = total > 0 ? (failCount / total) * 100 : 0;

  document.getElementById("kpi-total-students").textContent = total.toLocaleString();
  document.getElementById("kpi-total-note").textContent =
    total === state.cleanedData.length
      ? "All cleaned records"
      : `Filtered from ${state.cleanedData.length.toLocaleString()}`;

  document.getElementById("kpi-avg-final").textContent = avgFinal.toFixed(2);
  document.getElementById("kpi-avg-attendance").textContent = `${avgAttendance.toFixed(2)}%`;
  document.getElementById("kpi-avg-study").textContent = `${avgStudy.toFixed(2)} hrs`;

  document.getElementById("kpi-pass-pct").textContent = `${passPct.toFixed(2)}%`;
  document.getElementById("kpi-pass-count").textContent = `${passCount.toLocaleString()} students passed`;

  document.getElementById("kpi-fail-pct").textContent = `${failPct.toFixed(2)}%`;
  document.getElementById("kpi-fail-count").textContent = `${failCount.toLocaleString()} students failed`;
}

// =========================================================
// Section B: Interactive Charts (Chart.js)
// =========================================================
function getChartThemeColors() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  return {
    text: isDark ? "#cbd5e1" : "#475569",
    grid: isDark ? "rgba(148, 163, 184, 0.14)" : "rgba(100, 116, 139, 0.14)"
  };
}

function renderAllCharts() {
  const rows = state.filteredData;
  const theme = getChartThemeColors();

  // Destroy existing charts before re-rendering
  Object.values(state.charts).forEach((chart) => {
    if (chart) chart.destroy();
  });

  // 1. Histogram: Distribution of Final Exam Scores (10 bins matching plt.hist(..., bins=10))
  const binLabels = ["0-10", "11-20", "21-30", "31-40", "41-50", "51-60", "61-70", "71-80", "81-90", "91-100"];
  const binCounts = new Array(10).fill(0);
  rows.forEach((r) => {
    if (typeof r.Final_Exam_Score === "number") {
      const idx = Math.min(9, Math.max(0, Math.floor((r.Final_Exam_Score - 0.01) / 10)));
      binCounts[r.Final_Exam_Score === 0 ? 0 : idx]++;
    }
  });

  state.charts.scoreDist = new Chart(document.getElementById("scoreDistChart"), {
    type: "bar",
    data: {
      labels: binLabels,
      datasets: [{
        label: "Number of Students",
        data: binCounts,
        backgroundColor: "#2563eb",
        borderRadius: 5
      }]
    },
    options: baseChartOptions(theme, "Final Exam Score Range", "Students")
  });

  // 2. Doughnut: Pass vs Fail Student Count
  const passCount = rows.filter((r) => r.Result_Status === "Pass").length;
  const failCount = rows.filter((r) => r.Result_Status === "Fail").length;

  state.charts.passFail = new Chart(document.getElementById("passFailChart"), {
    type: "doughnut",
    data: {
      labels: ["Pass", "Fail"],
      datasets: [{
        data: [passCount, failCount],
        backgroundColor: ["#16a34a", "#dc2626"],
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "bottom", labels: { color: theme.text } }
      }
    }
  });

  // 3. Bar: Average Final Exam Score by Department
  const deptMap = {};
  rows.forEach((r) => {