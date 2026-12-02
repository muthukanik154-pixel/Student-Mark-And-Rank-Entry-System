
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
let students = JSON.parse(localStorage.getItem("students")) || defaultStudents;

// EDITING STUDENT INDEX
let editingStudentIndex = null;


// TAB CHANGE
function showTab(tab) {
    document.getElementById("signinForm").classList.add("hidden");
    document.getElementById("signupForm").classList.add("hidden");
    document.getElementById("resetForm").classList.add("hidden");

    document.querySelectorAll(".tab").forEach(button => {
        button.classList.remove("active");
    });

    if (tab === "signin") {
        document.getElementById("signinForm").classList.remove("hidden");
        document.querySelectorAll(".tab")[0].classList.add("active");
    }

    if (tab === "signup") {
        document.getElementById("signupForm").classList.remove("hidden");
        document.querySelectorAll(".tab")[1].classList.add("active");
    }

    if (tab === "reset") {
        document.getElementById("resetForm").classList.remove("hidden");
        document.querySelectorAll(".tab")[2].classList.add("active");
    }
}


// DEMO CREDENTIALS
function fillDemo() {
    document.getElementById("username").value = "admin";
    document.getElementById("password").value = "12345";
}


// LOGIN
function login() {
    let user = document.getElementById("username").value.trim();
    let pass = document.getElementById("password").value;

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
    let user = document.getElementById("newUsername").value.trim();
    let pass = document.getElementById("newUserPassword").value;
    let confirm = document.getElementById("confirmUserPassword").value;

    if (user === "" || pass === "" || confirm === "") {
        alert("Please fill all fields!");
        return;
    }

    if (pass.length < 5) {
        alert("Password must have at least 5 characters!");
        return;
    }

    if (pass !== confirm) {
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
    let user = document.getElementById("resetUsername").value.trim();
    let pass = document.getElementById("newPassword").value;
    let confirm = document.getElementById("confirmPassword").value;

    if (user === "" || pass === "" || confirm === "") {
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

    if (pass !== confirm) {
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
    let input = document.getElementById(id);

    input.type = input.type === "password" ? "text" : "password";
}


// CALCULATE TOTAL
function calculateTotal(student) {
    return student.marks.reduce((sum, mark) => sum + Number(mark), 0);
}


// CALCULATE RANKS
function calculateRanks() {
    let sorted = [...students].sort(
        (a, b) => calculateTotal(b) - calculateTotal(a)
    );

    sorted.forEach((student, index) => {
        if (
            index > 0 &&
            calculateTotal(student) === calculateTotal(sorted[index - 1])
        ) {
            student.rank = sorted[index - 1].rank;
        } else {
            student.rank = index + 1;
        }
    });
}


// SAVE STUDENTS
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}


// REFRESH STUDENT DROPDOWN
function refreshDropdown(selectedIndex = "") {
    calculateRanks();

    let select = document.getElementById("studentSelect");
    select.innerHTML = '<option value="">Select Student</option>';

    students.forEach((student, index) => {
        let option = document.createElement("option");
        option.value = index;
        option.textContent = student.name;
        select.appendChild(option);
    });

    select.value = String(selectedIndex);

    saveStudents();

    // Update overall ranking if it is already visible
    let rankArea = document.getElementById("overallRankArea");

    if (rankArea && !rankArea.classList.contains("hidden")) {
        showOverallRank();
    }
}


// DISPLAY INDIVIDUAL STUDENT RESULT
function displayStudent() {
    let index = document.getElementById("studentSelect").value;
    let area = document.getElementById("resultArea");

    if (index === "") {
        area.classList.add("hidden");
        return;
    }

    calculateRanks();

    let student = students[Number(index)];
    let total = calculateTotal(student);
    let percentage = (total / 300) * 100;
    let pass = student.marks.every(mark => mark >= 35);

    document.getElementById("resultName").textContent =
        "Student Name: " + student.name;

    document.getElementById("resultReg").textContent =
        "Register Number: " + student.regno;

    let table = document.getElementById("marksTable");
    table.innerHTML = "";

    subjects.forEach((subject, i) => {
        let row = table.insertRow();
        row.insertCell(0).textContent = subject;
        row.insertCell(1).textContent = student.marks[i];
    });

    document.getElementById("total").textContent =
        "Total Marks: " + total + "/300";

    document.getElementById("percentage").textContent =
        "Percentage: " + percentage.toFixed(2) + "%";

    document.getElementById("rank").textContent =
        "Rank: " + student.rank;

    document.getElementById("result").textContent =
        "Result: " + (pass ? "PASS" : "FAIL");

    document.getElementById("result").style.color =
        pass ? "green" : "red";

    area.classList.remove("hidden");
}


// CLEAR ADD STUDENT FORM
function clearStudentForm() {
    document.getElementById("studentName").value = "";
    document.getElementById("regNo").value = "";
    document.getElementById("mark1").value = "";
    document.getElementById("mark2").value = "";
    document.getElementById("mark3").value = "";

    editingStudentIndex = null;

    document.getElementById("addStudentBtn").textContent = "Add Student";
}


// ADD OR UPDATE STUDENT
function addStudent() {
    let name = document.getElementById("studentName").value.trim();
    let regno = document.getElementById("regNo").value.trim();

    let m1 = document.getElementById("mark1").value;
    let m2 = document.getElementById("mark2").value;
    let m3 = document.getElementById("mark3").value;

    if (name === "" || regno === "" || m1 === "" || m2 === "" || m3 === "") {
        alert("Please fill all fields!");
        return;
    }

    let marks = [Number(m1), Number(m2), Number(m3)];

    if (marks.some(mark => !Number.isFinite(mark) || mark < 0 || mark > 100)) {
        alert("Marks must be between 0 and 100!");
        return;
    }

    let duplicate = students.some((student, index) =>
        student.regno.toLowerCase() === regno.toLowerCase() &&
        index !== editingStudentIndex
    );

    if (duplicate) {
        alert("Register Number already exists!");
        return;
    }

    let selectedIndex;

    if (editingStudentIndex !== null) {
        selectedIndex = editingStudentIndex;

        students[editingStudentIndex] = {
            name: name,
            regno: regno,
            marks: marks
        };

        alert("Student Details Updated Successfully!");
    } else {
        students.push({
            name: name,
            regno: regno,
            marks: marks
        });

        selectedIndex = students.length - 1;

        alert("Student Added Successfully!");
    }

    clearStudentForm();
    refreshDropdown(selectedIndex);

    document.getElementById("resultArea").classList.add("hidden");
    document.getElementById("studentSelect").value = "";
    document.querySelector("#studentPage main .card").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// EDIT STUDENT
function editStudent() {
    let index = document.getElementById("studentSelect").value;

    if (index === "") {
        alert("Please select a student!");
        return;
    }

    let student = students[Number(index)];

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


// DELETE STUDENT
function deleteStudent() {
    let index = document.getElementById("studentSelect").value;

    if (index === "") {
        alert("Please select a student!");
        return;
    }

    let student = students[Number(index)];

    let confirmDelete = confirm(
        "Are you sure you want to delete " + student.name + "?"
    );

    if (!confirmDelete) {
        return;
    }

    students.splice(Number(index), 1);

    clearStudentForm();
    refreshDropdown();

    document.getElementById("resultArea").classList.add("hidden");
    document.getElementById("studentSelect").value = "";

    alert("Student Deleted Successfully!");
}


// SHOW OVERALL STUDENT RANK
function showOverallRank() {
    calculateRanks();

    let sortedStudents = [...students].sort(
        (a, b) => calculateTotal(b) - calculateTotal(a)
    );

    let table = document.getElementById("overallRankTable");
    let area = document.getElementById("overallRankArea");

    table.innerHTML = "";

    sortedStudents.forEach(student => {
        let total = calculateTotal(student);
        let percentage = (total / 300) * 100;
        let pass = student.marks.every(mark => mark >= 35);

        let row = table.insertRow();

        row.insertCell(0).textContent = student.rank;
        row.insertCell(1).textContent = student.name;
        row.insertCell(2).textContent = student.regno;
        row.insertCell(3).textContent = student.marks[0];
        row.insertCell(4).textContent = student.marks[1];
        row.insertCell(5).textContent = student.marks[2];
        row.insertCell(6).textContent = total + "/300";
        row.insertCell(7).textContent = percentage.toFixed(2) + "%";
        row.insertCell(8).textContent = pass ? "PASS" : "FAIL";
    });

    area.classList.remove("hidden");
    saveStudents();
}


// SHARE RESULT THROUGH EMAIL
function shareEmail() {
    let email = document.getElementById("email").value.trim();
    let index = document.getElementById("studentSelect").value;

    if (index === "") {
        alert("Please select a student!");
        return;
    }

    if (email === "") {
        alert("Please enter email address!");
        return;
    }

    calculateRanks();

    let student = students[Number(index)];
    let total = calculateTotal(student);
    let percentage = (total / 300) * 100;
    let pass = student.marks.every(mark => mark >= 35);

    let message = "";
    message += "Sri S. Ramasamy Naidu Memorial Polytechnic College, Sattur\n";
    message += "Department of Computer Science\n";
    message += "Student Mark & Rank Report\n\n";
    message += "Student Name: " + student.name + "\n";
    message += "Register Number: " + student.regno + "\n\n";

    subjects.forEach((subject, i) => {
        message += subject + ": " + student.marks[i] + "/100\n";
    });

    message += "\nTotal Marks: " + total + "/300\n";
    message += "Percentage: " + percentage.toFixed(2) + "%\n";
    message += "Rank: " + student.rank + "\n";
    message += "Result: " + (pass ? "PASS" : "FAIL");

    let gmailURL =
        "https://mail.google.com/mail/?view=cm&fs=1" +
        "&to=" + encodeURIComponent(email) +
        "&su=" + encodeURIComponent("Student Result - " + student.name) +
        "&body=" + encodeURIComponent(message);

    window.open(gmailURL, "_blank");
}


// SHARE RESULT THROUGH WHATSAPP
function shareWhatsApp() {
    let index = document.getElementById("studentSelect").value;

    if (index === "") {
        alert("Please select a student!");
        return;
    }

    calculateRanks();

    let student = students[Number(index)];
    let total = calculateTotal(student);
    let percentage = (total / 300) * 100;
    let pass = student.marks.every(mark => mark >= 35);

    let message = "";
    message += "*Sri S. Ramasamy Naidu Memorial Polytechnic College*\n";
    message += "*Department of Computer Science*\n";
    message += "*Student Mark Report*\n\n";
    message += "Student Name: " + student.name + "\n";
    message += "Register Number: " + student.regno + "\n\n";

    subjects.forEach((subject, i) => {
        message += subject + ": " + student.marks[i] + "/100\n";
    });

    message += "\nTotal: " + total + "/300\n";
    message += "Percentage: " + percentage.toFixed(2) + "%\n";
    message += "Rank: " + student.rank + "\n";
    message += "Result: " + (pass ? "PASS" : "FAIL");

    let whatsappURL = "https://wa.me/?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
}


// INITIAL LOAD
refreshDropdown();
