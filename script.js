// LOGIN DETAILS
let savedUsername = localStorage.getItem("appUsername") || "admin";
let savedPassword = localStorage.getItem("appPassword") || "12345";

// SUBJECTS
const subjects = ["5G", "Data Science", "Project"];

// DEMO STUDENTS
let defaultStudents = [
    { name: "Karthika.P", regno: "101", marks: [90, 95, 98] },
    { name: "Kalpana.S", regno: "102", marks: [85, 90, 95] },
    { name: "Manimeghalai.R", regno: "103", marks: [95, 92, 96] },
    { name: "Manimekalai.M", regno: "104", marks: [80, 85, 90] }
];

let students = JSON.parse(localStorage.getItem("students")) || defaultStudents;

// LOGIN
function login() {
    let user = document.getElementById("username").value.trim();
    let pass = document.getElementById("password").value;

    if (user === savedUsername && pass === savedPassword) {
        sessionStorage.setItem("loggedIn", "true");

        document.getElementById("loginPage").classList.add("hidden");
        document.getElementById("resetPage").classList.add("hidden");
        document.getElementById("studentPage").classList.remove("hidden");

        refreshDropdown();
    } else {
        alert("Wrong Username or Password!");
    }
}

// LOGOUT
function logout() {
    sessionStorage.removeItem("loggedIn");

    document.getElementById("studentPage").classList.add("hidden");
    document.getElementById("loginPage").classList.remove("hidden");

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}

// SHOW/HIDE PASSWORD
function togglePassword(id) {
    let input = document.getElementById(id);

    if (input.type === "password") {
        input.type = "text";
    } else {
        input.type = "password";
    }
}

// FORGOT PASSWORD
function showResetPage() {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("studentPage").classList.add("hidden");
    document.getElementById("resetPage").classList.remove("hidden");
}

// BACK TO LOGIN
function showLoginPage() {
    document.getElementById("resetPage").classList.add("hidden");
    document.getElementById("loginPage").classList.remove("hidden");
}

// RESET PASSWORD
function resetPassword() {
    let user = document.getElementById("resetUsername").value.trim();
    let newPass = document.getElementById("newPassword").value;
    let confirmPass = document.getElementById("confirmPassword").value;

    if (user === "") {
        alert("Enter Username!");
        return;
    }

    if (user !== savedUsername) {
        alert("Username not found!");
        return;
    }

    if (newPass.length < 5) {
        alert("Password must contain at least 5 characters!");
        return;
    }

    if (newPass !== confirmPass) {
        alert("Passwords do not match!");
        return;
    }

    savedPassword = newPass;
    localStorage.setItem("appPassword", savedPassword);

    alert("Password reset successfully!");

    document.getElementById("resetUsername").value = "";
    document.getElementById("newPassword").value = "";
    document.getElementById("confirmPassword").value = "";

    showLoginPage();
}

// TOTAL
function calculateTotal(student) {
    return student.marks.reduce((sum, mark) => sum + mark, 0);
}

// RANK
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

// SAVE
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

// DROPDOWN
function refreshDropdown() {
    calculateRanks();

    let select = document.getElementById("studentSelect");
    select.innerHTML = '<option value="">Select Student</option>';

    students.forEach((student, index) => {
        let option = document.createElement("option");
        option.value = index;
        option.textContent = student.name;
        select.appendChild(option);
    });

    saveStudents();
}

// DISPLAY
function displayStudent() {
    let index = document.getElementById("studentSelect").value;
    let area = document.getElementById("resultArea");

    if (index === "") {
        area.classList.add("hidden");
        return;
    }

    calculateRanks();

    let student = students[index];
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

// ADD STUDENT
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

    if (marks.some(mark => mark < 0 || mark > 100)) {
        alert("Marks must be between 0 and 100!");
        return;
    }

    if (students.some(student => student.regno === regno)) {
        alert("Register Number already exists!");
        return;
    }

    students.push({
        name: name,
        regno: regno,
        marks: marks
    });

    saveStudents();
    refreshDropdown();

    document.getElementById("studentName").value = "";
    document.getElementById("regNo").value = "";
    document.getElementById("mark1").value = "";
    document.getElementById("mark2").value = "";
    document.getElementById("mark3").value = "";

    alert("Student Added Successfully!");
}

// EMAIL SHARE THROUGH GMAIL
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

    let student = students[index];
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

    message += "\nTotal: " + total + "/300\n";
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

// INITIAL SETUP
refreshDropdown();