// Student Details
const students = [
    {
        name: "Rahul",
        roll: "101",
        marks: [85, 76, 90, 65, 32, 88, 74, 91, 80, 69]
    },

    {
        name: "Priya",
        roll: "102",
        marks: [90, 85, 78, 92, 88, 75, 81, 95, 89, 84]
    },

    {
        name: "Arjun",
        roll: "103",
        marks: [75, 28, 80, 65, 90, 35, 72, 88, 25, 60]
    }
];

// Subject Names
const subjects = [
    "Mathematics",
    "Physics",
    "Chemistry",
    "English",
    "Electronics",
    "Digital Systems",
    "Signals",
    "Communication",
    "Microprocessors",
    "Programming"
];

// Search Function
function searchResult() {

    let roll = document.getElementById("rollInput").value.trim();

    let student = students.find(s => s.roll === roll);

    let result = document.getElementById("result");

    let error = document.getElementById("error");

    result.style.display = "none";
    error.innerHTML = "";

    if (roll === "") {
        error.innerHTML = "Please enter Roll Number!";
        return;
    }

    if (!student) {
        error.innerHTML = "Roll Number not found!";
        return;
    }

    document.getElementById("studentName").innerText =
        student.name;

    document.getElementById("studentRoll").innerText =
        student.roll;

    let table = document.getElementById("subjectDetails");

    table.innerHTML = "";

    let total = 0;

    let failed = false;

    student.marks.forEach((mark, index) => {

        let passed = mark >= 35;

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>

            <td>${subjects[index]}</td>

            <td class="${passed ? 'pass' : 'fail'}">
                ${passed ? mark : "-"}
            </td>

            <td class="${passed ? 'pass' : 'fail'}">
                ${passed ? "PASS" : "FAIL"}
            </td>
        `;

        table.appendChild(row);

        if (passed) {
            total += mark;
        } else {
            failed = true;
        }

    });

    document.getElementById("total").innerText = total;

    document.getElementById("percentage").innerText =
        ((total / 1000) * 100).toFixed(2);

    let overall = document.getElementById("overall");

    overall.innerText = failed ? "FAIL" : "PASS";

    overall.className = failed ? "fail" : "pass";

    result.style.display = "block";
}