document.getElementById("waterForm").addEventListener("submit", function(e) {
e.preventDefault();

```
let ph = parseFloat(document.getElementById("ph").value);
let tds = parseFloat(document.getElementById("tds").value);
let turbidity = parseFloat(document.getElementById("turbidity").value);
let hardness = parseFloat(document.getElementById("hardness").value);

let safe = true;
let message = "";

if (ph < 6.5 || ph > 8.5) {
    safe = false;
    message += "pH is unsafe. ";
}

if (tds > 1000) {
    safe = false;
    message += "TDS is too high. ";
}

if (turbidity > 5) {
    safe = false;
    message += "Water is too turbid. ";
}

if (hardness > 600) {
    safe = false;
    message += "Water is too hard. ";
}

let resultCard = document.getElementById("resultCard");
let resultText = document.getElementById("resultText");

if (safe) {
    resultCard.className = "result-card safe";
    resultText.innerHTML = "✅ Water is SAFE for drinking.";
} else {
    resultCard.className = "result-card unsafe";
    resultText.innerHTML = "❌ Water is UNSAFE. " + message;
}
```

});
