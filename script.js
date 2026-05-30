const gradePoints = {
    "O": 10,
    "A+": 9,
    "A": 8,
    "B+": 7,
    "B": 6
};

function calculateCGPA() {

    let credits = 0;
    let points = 0;

    document.querySelectorAll("#subjectTable tr").forEach(row => {

        const credit =
            Number(row.querySelector(".credit").value);

        const grade =
            row.querySelector(".grade").value;

        credits += credit;

        points += credit * gradePoints[grade];

    });

    let cgpa = credits
        ? (points / credits).toFixed(2)
        : 0;

    document.getElementById("cgpaDisplay").innerText = cgpa;
    document.getElementById("miniCgpa").innerText = cgpa;
    document.getElementById("cgpaSmall").innerText = cgpa;

    document.getElementById("credits").innerText = credits;
    document.getElementById("credit2").innerText = credits;
    document.getElementById("earned2").innerText = credits;

    document.getElementById("points").innerText =
        points.toFixed(2);

    document.getElementById("percent").innerText =
        ((cgpa / 10) * 100).toFixed(2) + "%";
}

document.getElementById("addSubject").onclick = () => {

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>
            <input type="text" placeholder="Subject">
        </td>

        <td>
            <input type="number" class="credit" value="3">
        </td>

        <td>
            <select class="grade">
                <option>O</option>
                <option>A+</option>
                <option>A</option>
                <option>B+</option>
                <option>B</option>
            </select>
        </td>

        <td>
            <button class="deleteBtn">🗑</button>
        </td>
    `;

    document
        .getElementById("subjectTable")
        .appendChild(row);

    attachEvents();
    calculateCGPA();
};

function attachEvents() {

    document
        .querySelectorAll(".credit,.grade")
        .forEach(el => {

            el.oninput = calculateCGPA;

        });

    document
        .querySelectorAll(".deleteBtn")
        .forEach(btn => {

            btn.onclick = function () {

                this.closest("tr").remove();

                calculateCGPA();

            };

        });
}

/* ===========================
   PDF EXPORT
=========================== */

document
    .getElementById("exportPdf")
    .addEventListener("click", () => {

        const studentName =
            document.getElementById("studentName").value.trim() || "Student";
        const semesterNumber =
            document.getElementById("semesterNumber").value || "N/A";
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        const cgpa =
            document.getElementById("cgpaDisplay").innerText;

        const credits =
            document.getElementById("credits").innerText;

        const points =
            document.getElementById("points").innerText;

        const percentage =
            document.getElementById("percent").innerText;

        /* HEADER */

        doc.setFillColor(15, 23, 42);
        doc.rect(0, 0, 210, 25, "F");

        doc.setTextColor(255, 255, 255);
        doc.setFontSize(22);
        doc.text("CGPA REPORT CARD", 58, 16);

        doc.setTextColor(0, 0, 0);

        /* STUDENT DETAILS */

        doc.setFontSize(12);

        doc.text(
            `Student Name : ${studentName}`,
            20,
            40
        );

        doc.text(
            `Semester : ${semesterNumber}`,
            20,
            50  
        );

        doc.text(
            "Date : " +
            new Date().toLocaleDateString(),
            20,
            60
        );

        /* TABLE HEADER */

        let y = 80;

        doc.setFillColor(220, 220, 220);

        doc.rect(
            15,
            y - 7,
            180,
            10,
            "F"
        );

        doc.text("Subject", 20, y);
        doc.text("Credits", 120, y);
        doc.text("Grade", 160, y);

        y += 12;

        /* SUBJECTS */

        document
            .querySelectorAll("#subjectTable tr")
            .forEach(row => {

                const subject =
                    row.querySelector("input[type='text']").value || "-";

                const credit =
                    row.querySelector(".credit").value;

                const grade =
                    row.querySelector(".grade").value;

                doc.text(subject, 20, y);
                doc.text(String(credit), 125, y);
                doc.text(grade, 160, y);

                y += 10;

            });

        /* SUMMARY BOX */

        y += 10;

        doc.roundedRect(
            15,
            y,
            180,
            45,
            3,
            3
        );

        doc.text(
            `Total Credits : ${credits}`,
            25,
            y + 10
        );

        doc.text(
            `Earned Points : ${points}`,
            25,
            y + 20
        );

        doc.text(
            `CGPA : ${cgpa}`,
            25,
            y + 30
        );

        doc.text(
            `Percentage : ${percentage}`,
            25,
            y + 40
        );

        /* FOOTER */

        doc.setFontSize(11);

        doc.text(
            "Consistency Today, Excellence Tomorrow",
            50,
            280
        );

        doc.save(
            `${studentName}_CGPA_Report.pdf`
        );

    });
    document.getElementById("semesterNumber").addEventListener("input", function(){

    const sem = this.value || "";

    document.getElementById("semesterHeading").textContent =
        sem ? `Semester ${sem}` : "Semester";

    });
attachEvents();
calculateCGPA();