const express = require('express'); //Crea servidor
const app = express();

app.get('/', (req, res) => {
    res.send('Hola, mi servidor funciona');
}); // Le da una ruta al servidor

app.listen(3000, () => {
    console.log('Servidor corriendo en puerto 3000');
}); //Enciende servidor