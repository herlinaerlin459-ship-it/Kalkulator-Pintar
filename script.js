let currentInput = "0";

function updateDisplay() {
    document.getElementById("main-display").innerText = currentInput;
    console.log("Log Operasi:", currentInput);
}

function append(char) {
    if (currentInput === "0") currentInput = char;
    else currentInput += char;
    updateDisplay();
}

function clearAll() {
    currentInput = "0";
    updateDisplay();
}

function deleteLast() {
    currentInput = currentInput.slice(0, -1) || "0";
    updateDisplay();
}

function calculate() {
    try {
        let result = eval(currentInput.replace('×', '*').replace('÷', '/').replace('−', '-'));
        currentInput = result.toString();
        updateDisplay();
    } catch (e) {
        currentInput = "Error";
        updateDisplay();
    }
}

function toggleSign() {
    currentInput = (parseFloat(currentInput) * -1).toString();
    updateDisplay();
}

function processNLP() {
    let input = document.getElementById("nlp-input").value.toLowerCase();
    let resultBox = document.getElementById("nlp-result");

    if (input.includes("siapa namamu")) {
        resultBox.innerText = "HAII! AKU AERLYN,SALAM KENAL YA "; 
        return;
    }

    const wordMap = { "satu": 1, "dua": 2, "tiga": 3, "empat": 4, "lima": 5 };
    let processedInput = input;
    for (let word in wordMap) {
        processedInput = processedInput.replace(new RegExp(word, 'g'), wordMap[word]);
    }

    let numbers = processedInput.match(/\d+/g);
    if (numbers && numbers.length >= 2) {
        let n1 = parseInt(numbers[0]);
        let n2 = parseInt(numbers[1]);
        let hasil = input.includes("tambah") || input.includes("total") ? n1 + n2 : n1 - n2;
        let benda = input.match(/mobil|apel|buku/i) || [""];
        
        resultBox.innerText = "Hasil: " + hasil + " " + benda[0];
        console.log("NLP Result:", hasil);
    } else {
        resultBox.innerText = "MAAF,AKU TIDAK MENGERTI,COBA TANYAKAN HAL LAIN SEPERTI 'siapa namamu, berapa 2 tambah 3 atau berapa 5 dikurangi2'";
    }
}