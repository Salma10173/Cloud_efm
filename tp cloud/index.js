const express = require('express');
const app = express();
const equipe = require('./equipe.json');

app.use(express.json());

app.listen(3005, () => {
    console.log('hello 3005');
});

app.get('/equipe/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const equipeById = equipe.find(e => e.id === id);
    res.status(200).json(equipeById);
});

app.put('/equipe/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const equipeById = equipe.find(e => e.id === id);

    equipeById.name = req.body.name;
    equipeById.country = req.body.country;

    res.status(200).json(equipeById);
});
app.delete('/equipe/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const equipeById = equipe.find(e => e.id === id);  
    equipe.splice(equipe.indexOf(equipeById), 1);
    res.status(200).json(equipeById);
});