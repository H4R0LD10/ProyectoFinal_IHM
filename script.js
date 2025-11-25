let speech = null;

document.getElementById("analyzeBtn").addEventListener("click", async () => {
    const archivo = document.getElementById("pdfInput").files[0];
    const resultadoDiv = document.getElementById("resultado");

    if (!archivo) {
        resultadoDiv.textContent = "Por favor selecciona un archivo.";
        return;
    }

    resultadoDiv.textContent = "Procesando, por favor espera...";

    // Datos para OCR
    const formData = new FormData();
    formData.append("file", archivo);
    formData.append("apikey", "K88435463988957L"); 
    formData.append("language", "spa");

    try {
        const response = await fetch("https://api.ocr.space/parse/image", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.IsErroredOnProcessing) {
            resultadoDiv.textContent = "Error procesando el archivo 😢";
            return;
        }

        const texto = data.ParsedResults[0].ParsedText || "No se detectó texto.";
        resultadoDiv.textContent = texto;

        // Crear audio
        speech = new SpeechSynthesisUtterance(texto);
        speech.lang = "es-PE";

    } catch (error) {
        resultadoDiv.textContent = "Ocurrió un error de conexión.";
        console.log(error);
    }
});


// ---------- CONTROLES DE AUDIO ----------

// Reproducir correctamente
document.getElementById("playBtn").addEventListener("click", () => {
    if (!speech) return;
    window.speechSynthesis.cancel(); // reinicia audio anterior
    window.speechSynthesis.speak(speech);
});

// Pausar
document.getElementById("pauseBtn").addEventListener("click", () => {
    window.speechSynthesis.pause();
});

// Reanudar
document.getElementById("resumeBtn")?.addEventListener("click", () => {
    window.speechSynthesis.resume();
});
