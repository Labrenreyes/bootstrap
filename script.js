document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('alertButton').addEventListener('click', function() {
        const alertContainer = document.getElementById('alertContainer');
        
        const alertHTML = `
            <div class="alert alert-warning alert-dismissible fade show" role="alert">
                Alerta, alguien presionó el botón
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        `;
        
        alertContainer.innerHTML = alertHTML;
    });
});