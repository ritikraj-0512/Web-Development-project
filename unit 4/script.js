document.getElementById("calculate").addEventListener("click", function() {

    let name = document.getElementById("name").value;

    let m1 = Number(document.getElementById("m1").value);
    let m2 = Number(document.getElementById("m2").value);
    let m3 = Number(document.getElementById("m3").value);
    let m4 = Number(document.getElementById("m4").value);
    let m5 = Number(document.getElementById("m5").value);

    let marks = [m1, m2, m3, m4, m5];

    if (name === "" || marks.some(m => !Number.isFinite(m) || m < 0 || m > 100)) {
        alert("Please enter name and valid marks between 0 and 100.");
        return;
    }

    let total = m1 + m2 + m3 + m4 + m5;

    let percentage = total / 5;

    let grade;

    if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 40) {
        grade = "D";
    }
    else {
        grade = "Fail";
    }

    document.getElementById("result").innerHTML =
        "Student Name: " + name +
        "<br>Total Marks: " + total +
        "<br>Percentage: " + percentage + "%" +
        "<br>Grade: " + grade;

});