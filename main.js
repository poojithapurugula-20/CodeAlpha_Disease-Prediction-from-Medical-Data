// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");

    if (form) {

        form.addEventListener("submit", function (event) {

            const inputs = form.querySelectorAll("input[required], select[required]");

            let valid = true;

            inputs.forEach(function (input) {

                if (input.value.trim() === "") {
                    valid = false;
                    input.style.border = "2px solid red";
                } else {
                    input.style.border = "1px solid #ccc";
                }

            });

            if (!valid) {
                event.preventDefault();
                alert("Please fill in all required fields.");
            }

        });

    }

});

// Highlight input field on focus
const fields = document.querySelectorAll("input, select");

fields.forEach(function(field) {

    field.addEventListener("focus", function() {
        this.style.backgroundColor = "#eef7ff";
    });

    field.addEventListener("blur", function() {
        this.style.backgroundColor = "#ffffff";
    });

});