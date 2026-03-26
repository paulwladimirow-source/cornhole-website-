// JavaScript für Interaktion

// Finde den Button und den Message-Bereich
const button = document.getElementById('myButton');
const messageArea = document.getElementById('message');

// Zähler für Klicks
let clickCount = 0;

// Event Listener für Button-Klicks
button.addEventListener('click', function() {
    clickCount++;
    
    if (clickCount === 1) {
        messageArea.textContent = '🎉 Erster Klick! Du machst das großartig!';
    } else if (clickCount === 5) {
        messageArea.textContent = '⭐ Schon 5 Klicks! Du bist ja fleißig!';
    } else if (clickCount === 10) {
        messageArea.textContent = '🚀 10 Klicks! Das ist beeindruckend!';
    } else {
        messageArea.textContent = `Du hast ${clickCount}x geklickt! 👆`;
    }
    
    // Button etwas größer machen bei jedem Klick
    button.style.transform = 'scale(1.05)';
    
    // Nach 0.2 Sekunden zurück zu normaler Größe
    setTimeout(function() {
        button.style.transform = 'scale(1)';
    }, 200);
});

// Optionaler Code: Willkommensmeldung in der Konsole
console.log('✅ Website wurde erfolgreich geladen!');
console.log('Willkommen im JavaScript! Öffne F12 um die Konsole zu sehen.');
