const express = require('express');
const app = express();
const joueur = require('./joueurs.json');

app.use(express.json()); 

app.listen(3005, () => {
    console.log('hello 3005');
});

app.get('/joueurs/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const joueurById = joueur.find(e => e.id === id);
    res.status(200).json(joueurById);
});

app.put('/joueurs/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const joueurById = joueur.find(e => e.id === id);

    joueurById.name = req.body.name;
    joueurById.idE = req.body.idE;
    joueurById.poste = req.body.poste;
    joueurById.numero = req.body.numero;

    res.status(200).json(joueurById);
});
app.delete('/joueurs/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const joueurById = joueur.find(e => e.id === id);  
    joueur.splice(joueur.indexOf(joueurById), 1);
    res.status(200).json(joueurById);
})
app.get('/equipe-joueurs/:id', (req, res) => {
    const idEquip = parseInt(req.params.id);
    const joueursByEquipeId = joueur.filter(e => e.idE === idEquip);
    res.status(200).json(joueursByEquipeId);
});