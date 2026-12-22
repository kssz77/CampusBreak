const express = require('express');
const app = express();
const PORT = 3000;
const lugares = [];

app.use(express.json());
app.use(express.static('public'));


app.listen(PORT, () => {
        console.log(`Servidor en http://localhost:${PORT}`);
});