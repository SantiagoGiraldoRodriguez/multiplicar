alert("algo");

document.getElementById('btn').addEventListener('click', async () => {  // Cambié 'Click' a 'click'
    const num1 = parseFloat(document.getElementById('num1').value);  // Convertimos a número
    const num2 = parseFloat(document.getElementById('num2').value);  // Convertimos a número

    // Asegúrate de que los números son válidos
    if (isNaN(num1) || isNaN(num2)) {
        alert("Por favor, ingrese números válidos.");
        return;
    }

    const response = await fetch('http://localhost:3000/multiplicar', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ a: num1, b: num2 })
    });

    const data = await response.json();
    
    // Corrigimos 'Document' a 'document' (minúsculas)
    document.getElementById('resultado').textContent = `Resultado: ${data.resultado}`;
});
