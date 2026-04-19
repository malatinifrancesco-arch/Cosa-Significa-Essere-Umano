document.addEventListener("DOMContentLoaded", function() {
    const trigger = document.getElementById('trigger-glitch');
    const modal = document.getElementById('modal-glitch');
    const closeBtn = document.getElementById('close-glitch');

    if (trigger && modal && closeBtn) {
        // Apri
        trigger.addEventListener('click', function() {
            modal.style.display = "flex";
        });

        // Chiudi con tasto NO
        closeBtn.addEventListener('click', function() {
            modal.style.display = "none";
        });

        // Chiudi cliccando fuori
        window.addEventListener('click', function(event) {
            if (event.target === modal) {
                modal.style.display = "none";
            }
        });
        
        console.log("Sistema Glitch caricato correttamente!");
    } else {
        console.error("Errore: Uno degli ID (trigger-glitch, modal-glitch o close-glitch) non è stato trovato nell'HTML.");
    }
});