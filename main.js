window.onload = function () {
    // Inizializza le funzioni Tizen per i tasti del telecomando
    registerKeyHandlers();
};

function registerKeyHandlers() {
    // Registra i tasti speciali di Tizen (Volume, Canali, Indietro)
    var usedKeys = [
        "MediaPlayPause",
        "MediaPlay",
        "MediaPause",
        "VolumeUp",
        "VolumeDown"
    ];

    usedKeys.forEach(function(keyName) {
        try {
            tizen.tvinputdevice.registerKey(keyName);
        } catch (error) {
            console.log("Errore nella registrazione del tasto: " + keyName, error);
        }
    });

    // Ascolta i tasti premuti sul telecomando
    window.addEventListener('keydown', function(e) {
        var iframe = document.getElementById('video-player');
        
        // Assicura che l'iframe abbia il focus per ricevere i comandi
        if (iframe) {
            iframe.contentWindow.focus();
        }

        switch (e.keyCode) {
            // Tasto CENTRALE del telecomando (Enter / OK) -> Mappa Barra Spaziatrice (Pausa)
            case 13: 
                console.log("Tasto Centrale (Enter) premuto -> Spazio (Pausa)");
                eseguiComandoIframe(iframe);
                break;

            // FRECCIA SINISTRA
            case 37: 
                console.log("Freccia Sinistra");
                break;

            // FRECCIA SU
            case 38: 
                console.log("Freccia Su");
                break;

            // FRECCIA DESTRA
            case 39: 
                console.log("Freccia Destra");
                break;

            // FRECCIA GIÙ
            case 40: 
                console.log("Freccia Giù");
                break;

            // Tasto RETURN/BACK del telecomando per uscire dall'app o tornare indietro
            case 10009: 
                console.log("Tasto Back premuto");
                try {
                    tizen.application.getCurrentApplication().exit();
                } catch (g) {
                    window.history.back();
                }
                break;

            default:
                console.log("Tasto non gestito. Codice: " + e.keyCode);
                break;
        }
    });
}

// Funzione di fallback per provare a inviare l'input all'interno dell'iframe
function eseguiComandoIframe(iframe) {
    try {
        iframe.contentWindow.focus();
        iframe.contentWindow.postMessage({ event: 'command', func: 'playVideo' }, '*');
    } catch (e) {
        console.log("Impossibile comunicare direttamente con l'iframe (Policy Cross-Origin)");
    }
}