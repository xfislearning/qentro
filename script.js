const demoBtn = document.getElementById("demoBtn");

if (demoBtn) {
    demoBtn.addEventListener("click", function() {

        document.getElementById("demo-form").style.display = "block";

        document.getElementById("demo-form").scrollIntoView({
            behavior: "smooth"
        });

    });
}

const form = document.getElementById('demoForm');

if (form) {
    form.addEventListener('submit', function(event) {

        event.preventDefault();

        document.getElementById("successMessage").innerHTML =
            "Thank you for your interest. We will contact you soon!";

        form.reset();

    });
}