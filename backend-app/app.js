const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'mysqlroot',
    database: 'dev_training'
});

const express = require('express');
const app = express();

// Ruta principal
app.get('/', (req, res) => {
    res.send('API funcionando');
});

// Ruta real con base de datos
app.get('/users', (req, res) => {
    connection.query('SELECT * FROM users', (err, results) => {
        if (err) {
            console.error(err);
            res.status(500).send('Error en la base de datos');
            return;
        }
        res.json(results);
    });
});

app.listen(3000, () => {
    console.log('Servidor corriendo en puerto 3000');
});