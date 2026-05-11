const express = require('express');
const app = express();
const path = require('path');

const PORT = 3000;

let salarios = [];

app.use(express.static(path.join(__dirname, 'public')));

app.get('/salario', (req, res) => {
    const valor = parseFloat(req.query.valor);

    if (isNaN(valor)) {
        return res.send("Valor inválido!");
    }

    salarios.push(valor);

    const maior = Math.max(...salarios);

    res.send(`
        <h2>Salário adicionado: ${valor}</h2>
        <h3>Lista de salários:</h3>
        <p>${salarios.join(", ")}</p>

        <h3>Maior salário:</h3>
        <p>${maior}</p>

        <br><a href="/">Voltar</a>
    `);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
