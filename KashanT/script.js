$(document).ready(function () {

    // Smooth fade animation
    $(".card").hide().fadeIn(1000);

    // Save Profile Data
    $("#profileForm").submit(function (e) {
        e.preventDefault();

        let name = $("#name").val();
        let email = $("#email").val();
        let phone = $("#phone").val();
        let className = $("#class").val();

        // Validation
        if (name === "" || email === "" || phone === "" || className === "") {
            alert("All fields are required!");
            return;
        }
        if (!/^\d+$/.test(phone)) {
            alert("Phone must be numeric!");
            return;
        }
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            alert("Enter a valid email!");
            return;
        }

        const student = { name, email, phone, className };
        localStorage.setItem("studentData", JSON.stringify(student));

        alert("Student profile saved successfully!");
        $("#profileForm")[0].reset();
    });

    // Course Search Filter
    $("#courseSearch").on("keyup", function () {
        let value = $(this).val().toLowerCase();
        $(".course-item").filter(function () {
            $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
        });
    });

    // Results Calculation
    $("#resultForm").submit(function (e) {
        e.preventDefault();

        let m1 = parseInt($("#sub1").val());
        let m2 = parseInt($("#sub2").val());
        let m3 = parseInt($("#sub3").val());

        let total = m1 + m2 + m3;
        let percentage = (total / 300) * 100;
        let grade = "";

        if (percentage >= 80) grade = "A";
        else if (percentage >= 70) grade = "B";
        else if (percentage >= 60) grade = "C";
        else if (percentage >= 50) grade = "D";
        else grade = "F";

        $("#displayResult").html(`
            <div class="alert alert-info mt-3">
                <h4>Total Marks: ${total}</h4>
                <h4>Percentage: ${percentage.toFixed(2)}%</h4>
                <h4>Grade: ${grade}</h4>
            </div>
        `);
    });

});
