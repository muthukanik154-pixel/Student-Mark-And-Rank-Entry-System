
"use strict";

// LOGIN DETAILS
let savedUsername = localStorage.getItem("appUsername") || "admin";
let savedPassword = localStorage.getItem("appPassword") || "12345";

// SUBJECTS
const subjects = ["5G", "Data Science", "Project"];

// DEFAULT STUDENTS
const defaultStudents = [
    { name: "Karthika.P", regno: "101", marks: [90, 95, 98] },
    { name: "Kalpana.S", regno: "102", marks: [85, 90, 95] },
    { name: "Manimeghalai.R", regno: "103", marks: [95, 92, 96] },
    { name: "Manimekalai.M", regno: "104", marks: [80, 85, 90] }
];

// LOAD STUDENTS
let students;

try {
    students = JSON.parse(localStorage.getItem("students"));

    if (!Array.isArray(students)) {
        students = defaultStudents.map(s => ({ ...s, marks: [...s.marks] }));
    }
} catch {
    students = defaultStudents.map(s => ({ ...s, marks: [...s.marks] }));
}

// EDITING INDEX
let editingStudentIndex = null;


// TAB CHANGE
function showTab(tab) {
    ["signinForm", "signupForm", "resetForm"].forEach(id => {
        document.getElementById(id).classList.add("hidden");
    });

    document.querySelectorAll(".tab").forEach(btn => {
        btn.classList.remove("active");
    });

    const tabMap = {
        signin: ["signinForm", 0],
        signup: ["signupForm", 1],
        reset: ["resetForm", 2]
    };

    if (tabMap[tab]) {
        document.getElementById(tabMap[tab][0]).classList.remove("hidden");
        document.querySelectorAll(".tab")[tabMap[tab][1]].classList.add("active");
    }
}


// DEMO LOGIN
function fillDemo() {
    document.getElementById("username").value = "admin";
    document.getElementById("password").value = "12345";
}


// LOGIN
function login() {
    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value;

    if (user === savedUsername && pass === savedPassword) {
        document.getElementById("loginPage").classList.add("hidden");
        document.getElementById("studentPage").classList.remove("hidden");
        refreshDropdown();
    } else {
        alert("Incorrect Username or Password!");
    }
}


// CREATE ACCOUNT
function createAccount() {
    const user = document.getElementById("newUsername").value.trim();
    const pass = document.getElementById("newUserPassword").value;
    const confirmPass = document.getElementById("confirmUserPassword").value;

    if (!user || !pass || !confirmPass) {
        alert("Please fill all fields!");
        return;
    }

    if (pass.length < 5) {
        alert("Password must have at least 5 characters!");
        return;
    }

    if (pass !== confirmPass) {
        alert("Passwords do not match!");
        return;
    }

    savedUsername = user;
    savedPassword = pass;

    localStorage.setItem("appUsername", user);
    localStorage.setItem("appPassword", pass);

    alert("Account created successfully!");

    document.getElementById("username").value = user;
    document.getElementById("password").value = "";

    showTab("signin");
}


// RESET PASSWORD
function resetPassword() {
    const user = document.getElementById("resetUsername").value.trim();
    const pass = document.getElementById("newPassword").value;
    const confirmPass = document.getElementById("confirmPassword").value;

    if (!user || !pass || !confirmPass) {
        alert("Please fill all fields!");
        return;
    }

    if (user !== savedUsername) {
        alert("Username does not exist!");
        return;
    }

    if (pass.length < 5) {
        alert("Password must have at least 5 characters!");
        return;
    }

    if (pass !== confirmPass) {
        alert("Passwords do not match!");
        return;
    }

    savedPassword = pass;
    localStorage.setItem("appPassword", pass);

    alert("Password reset successfully!");

    document.getElementById("username").value = savedUsername;
    document.getElementById("password").value = "";

    showTab("signin");
}


// LOGOUT
function logout() {
    document.getElementById("studentPage").classList.add("hidden");
    document.getElementById("loginPage").classList.remove("hidden");

    showTab("signin");

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}


// SHOW / HIDE PASSWORD
function togglePassword(id) {
    const input = document.getElementById(id);
    input.type = input.type === "password" ? "text" : "password";
}


// TOTAL
function calculateTotal(student) {
    return student.marks.reduce((sum, mark) => sum + Number(mark), 0);
}


// RANK CALCULATION
function calculateRanks() {
    const sorted = [...students].sort(
        (a, b) => calculateTotal(b) - calculateTotal(a)
    );

    let previousTotal = null;
    let previousRank = 0;

    sorted.forEach((student, index) => {
        const total = calculateTotal(student);

        if (total === previousTotal) {
            student.rank = previousRank;
        } else {
            student.rank = index + 1;
        }

        previousTotal = total;
        previousRank = student.rank;
    });
}


// SAVE
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}


// REFRESH DROPDOWN
function refreshDropdown(selectedIndex = "") {
    calculateRanks();

    const select = document.getElementById("studentSelect");
    select.innerHTML = '<option value="">Select Student</option>';

    students.forEach((student, index) => {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = student.name + " (" + student.regno + ")";
        select.appendChild(option);
    });

    select.value = selectedIndex === "" ? "" : String(selectedIndex);

    saveStudents();

    if (selectedIndex !== "") {
        displayStudent();
    }

    const rankArea = document.getElementById("overallRankArea");
    if (rankArea && !rankArea.classList.contains("hidden")) {
        showOverallRank();
    }
}


// DISPLAY STUDENT RESULT
function displayStudent() {
    const index = document.getElementById("studentSelect").value;
    const area = document.getElementById("resultArea");

    if (index === "") {
        area.classList.add("hidden");
        return;
    }

    calculateRanks();

    const student = students[Number(index)];
    if (!student) {
        area.classList.add("hidden");
        return;
    }

    const total = calculateTotal(student);
    const percentage = total / 300 * 100;
    const pass = student.marks.every(mark => Number(mark) >= 35);

    document.getElementById("resultName").textContent =
        "Student Name: " + student.name;

    document.getElementById("resultReg").textContent =
        "Register Number: " + student.regno;

    const table = document.getElementById("marksTable");
    table.innerHTML = "";

    subjects.forEach((subject, i) => {
        const row = table.insertRow();
        row.insertCell(0).textContent = subject;
        row.insertCell(1).textContent = student.marks[i];
    });

    document.getElementById("total").textContent = "Total Marks: " + total + "/300";
    document.getElementById("percentage").textContent = "Percentage: " + percentage.toFixed(2) + "%";
    document.getElementById("rank").textContent = "Rank: " + student.rank;
    document.getElementById("result").textContent = "Result: " + (pass ? "PASS" : "FAIL");
    document.getElementById("result").style.color = pass ? "green" : "red";

    area.classList.remove("hidden");
}


// CLEAR FORM
function clearStudentForm() {
    ["studentName", "regNo", "mark1", "mark2", "mark3"].forEach(id => {
        document.getElementById(id).value = "";
    });

    editingStudentIndex = null;
    document.getElementById("addStudentBtn").textContent = "➕ Add Student";
}


// ADD / UPDATE STUDENT
function addStudent() {
    const name = document.getElementById("studentName").value.trim();
    const regno = document.getElementById("regNo").value.trim();

    const rawMarks = [
        document.getElementById("mark1").value,
        document.getElementById("mark2").value,
        document.getElementById("mark3").value
    ];

    if (!name || !regno || rawMarks.some(mark => mark === "")) {
        alert("Please fill all fields!");
        return;
    }

    const marks = rawMarks.map(Number);

    if (marks.some(mark => !Number.isFinite(mark) || mark < 0 || mark > 100)) {
        alert("Marks must be between 0 and 100!");
        return;
    }

    const duplicate = students.some((student, index) =>
        String(student.regno).toLowerCase() === regno.toLowerCase() &&
        index !== editingStudentIndex
    );

    if (duplicate) {
        alert("Register Number already exists!");
        return;
    }

    let selectedIndex;

    if (editingStudentIndex !== null) {
        selectedIndex = editingStudentIndex;
        students[selectedIndex] = { name, regno, marks };
        alert("Student Updated Successfully!");
    } else {
        students.push({ name, regno, marks });
        selectedIndex = students.length - 1;
        alert("Student Added Successfully!");
    }

    clearStudentForm();
    refreshDropdown(selectedIndex);

    document.querySelector("#studentPage main .card").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// EDIT
function editStudent() {
    const index = document.getElementById("studentSelect").value;

    if (index === "") {
        alert("Please select a student!");
        return;
    }

    const student = students[Number(index)];
    editingStudentIndex = Number(index);

    document.getElementById("studentName").value = student.name;
    document.getElementById("regNo").value = student.regno;
    document.getElementById("mark1").value = student.marks[0];
    document.getElementById("mark2").value = student.marks[1];
    document.getElementById("mark3").value = student.marks[2];

    document.getElementById("addStudentBtn").textContent = "Update Student";

    document.getElementById("studentName").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// CANCEL EDIT
function cancelEdit() {
    clearStudentForm();
}


// DELETE
function deleteStudent() {
    const index = document.getElementById("studentSelect").value;

    if (index === "") {
        alert("Please select a student!");
        return;
    }

    const student = students[Number(index)];

    if (!confirm("Delete " + student.name + "?")) return;

    students.splice(Number(index), 1);

    clearStudentForm();
    document.getElementById("resultArea").classList.add("hidden");

    refreshDropdown();

    alert("Student Deleted Successfully!");
}


// OVERALL RANK TABLE
function showOverallRank() {
    calculateRanks();

    const sorted = [...students].sort(
        (a, b) => calculateTotal(b) - calculateTotal(a)
    );

    const table = document.getElementById("overallRankTable");
    table.innerHTML = "";

    sorted.forEach(student => {
        const total = calculateTotal(student);
        const percentage = total / 300 * 100;
        const pass = student.marks.every(mark => Number(mark) >= 35);

        const row = table.insertRow();
        [
            student.rank,
            student.name,
            student.regno,
            student.marks[0],
            student.marks[1],
            student.marks[2],
            total + "/300",
            percentage.toFixed(2) + "%",
            pass ? "PASS" : "FAIL"
        ].forEach(value => {
            row.insertCell().textContent = value;
        });
    });

    document.getElementById("overallRankArea").classList.remove("hidden");
    saveStudents();
}


// OVERALL RANK TEXT FOR SHARING
function getOverallRankText() {
    calculateRanks();

    const sorted = [...students].sort(
        (a, b) => calculateTotal(b) - calculateTotal(a)
    );

    let text = "SRNMPC - Overall Student Rank List\n";
    text += "Department of Computer Science\n\n";

    sorted.forEach(student => {
        const total = calculateTotal(student);
        const percentage = (total / 300 * 100).toFixed(2);
        const pass = student.marks.every(mark => Number(mark) >= 35);

        text += `Rank: ${student.rank}\n`;
        text += `Name: ${student.name}\n`;
        text += `Register Number: ${student.regno}\n`;
        text += `5G: ${student.marks[0]}\n`;
        text += `Data Science: ${student.marks[1]}\n`;
        text += `Project: ${student.marks[2]}\n`;
        text += `Total: ${total}/300\n`;
        text += `Percentage: ${percentage}%\n`;
        text += `Result: ${pass ? "PASS" : "FAIL"}\n\n`;
    });

    return text;
}


// SHARE OVERALL RANK WHATSAPP
function shareOverallWhatsApp() {
    const text = getOverallRankText();
    window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
}


// SHARE OVERALL RANK EMAIL
function shareOverallEmail() {
    const text = getOverallRankText();

    const url = "mailto:?subject=" +
        encodeURIComponent("Overall Student Rank List") +
        "&body=" + encodeURIComponent(text);

    window.location.href = url;
}


// DOWNLOAD CSV
function downloadOverallRankCSV() {
    calculateRanks();

    const sorted = [...students].sort(
        (a, b) => calculateTotal(b) - calculateTotal(a)
    );

    let csv = "Rank,Student Name,Register Number,5G,Data Science,Project,Total,Percentage,Result\n";

    sorted.forEach(student => {
        const total = calculateTotal(student);
        const percentage = (total / 300 * 100).toFixed(2);
        const pass = student.marks.every(mark => Number(mark) >= 35);

        const row = [
            student.rank,
            student.name,
            student.regno,
            ...student.marks,
            total,
            percentage + "%",
            pass ? "PASS" : "FAIL"
        ];

        csv += row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(",") + "\n";
    });

    const blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Overall_Student_Rank_List.csv";
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
}


// DOWNLOAD PDF
function downloadOverallRankPDF() {
    if (!window.jspdf || !window.jspdf.jsPDF) {
        alert("PDF library could not load. Check your internet connection and refresh the page.");
        return;
    }

    calculateRanks();

    const sorted = [...students].sort(
        (a, b) => calculateTotal(b) - calculateTotal(a)
    );

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: "landscape" });

    doc.setFontSize(15);
    doc.text("SRNMPC - Overall Student Rank List", 14, 15);

    const rows = sorted.map(student => {
        const total = calculateTotal(student);
        const percentage = (total / 300 * 100).toFixed(2);
        const pass = student.marks.every(mark => Number(mark) >= 35);

        return [
            student.rank,
            student.name,
            student.regno,
            student.marks[0],
            student.marks[1],
            student.marks[2],
            total + "/300",
            percentage + "%",
            pass ? "PASS" : "FAIL"
        ];
    });

    if (typeof doc.autoTable !== "function") {
        alert("PDF table plugin is not loaded. Refresh the page and try again.");
        return;
    }

    doc.autoTable({
        startY: 23,
        head: [[
            "Rank", "Student Name", "Register No",
            "5G", "Data Science", "Project",
            "Total", "Percentage", "Result"
        ]],
        body: rows,
        styles: { fontSize: 8 }
    });

    doc.save("Overall_Student_Rank_List.pdf");
}


// SHARE INDIVIDUAL EMAIL
function shareEmail() {
    const email = document.getElementById("email").value.trim();
    const index = document.getElementById("studentSelect").value;

    if (index === "") {
        alert("Please select a student!");
        return;
    }

    if (!email) {
        alert("Please enter email address!");
        return;
    }

    calculateRanks();

    const student = students[Number(index)];
    const total = calculateTotal(student);
    const percentage = (total / 300 * 100).toFixed(2);
    const pass = student.marks.every(mark => Number(mark) >= 35);

    let message = "SRNMPC Student Result\n\n";
    message += "Name: " + student.name + "\n";
    message += "Register Number: " + student.regno + "\n";

    subjects.forEach((subject, i) => {
        message += subject + ": " + student.marks[i] + "/100\n";
    });

    message += "\nTotal: " + total + "/300\n";
    message += "Percentage: " + percentage + "%\n";
    message += "Rank: " + student.rank + "\n";
    message += "Result: " + (pass ? "PASS" : "FAIL");

    const url = "https://mail.google.com/mail/?view=cm&fs=1" +
        "&to=" + encodeURIComponent(email) +
        "&su=" + encodeURIComponent("Student Result - " + student.name) +
        "&body=" + encodeURIComponent(message);

    window.open(url, "_blank");
}


// SHARE INDIVIDUAL WHATSAPP
function shareWhatsApp() {
    const index = document.getElementById("studentSelect").value;

    if (index === "") {
        alert("Please select a student!");
        return;
    }

    calculateRanks();

    const student = students[Number(index)];
    const total = calculateTotal(student);
    const percentage = (total / 300 * 100).toFixed(2);
    const pass = student.marks.every(mark => Number(mark) >= 35);

    let message = "*SRNMPC Student Result*\n\n";
    message += "Name: " + student.name + "\n";
    message += "Register Number: " + student.regno + "\n";

    subjects.forEach((subject, i) => {
        message += subject + ": " + student.marks[i] + "/100\n";
    });

    message += "\nTotal: " + total + "/300\n";
    message += "Percentage: " + percentage + "%\n";
    message += "Rank: " + student.rank + "\n";
    message += "Result: " + (pass ? "PASS" : "FAIL");

    window.open("https://wa.me/?text=" + encodeURIComponent(message), "_blank");
}


// INITIAL LOAD
calculateRanks();
saveStudents();
refreshDropdown();
