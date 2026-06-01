const form = document.getElementById('demoRequest');

if(form) {
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        showMessage();
        document.getElementById("successMessage").innerHTML = "Thank you for your interest. We will contact you soon!"; 
        
        form.reset();
    });
}