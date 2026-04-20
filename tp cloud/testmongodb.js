const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
const cors = require('cors');
app.use(cors());
app.use(express.json());

const url = 'mongodb://localhost:27017';
const dbName = 'cloud-tp';
let db;

// connect MongoDB
MongoClient.connect(url)
    .then(client => {
        db = client.db(dbName);
        console.log('MongoDB connected');
    })
    .catch(err => console.log(err));

// GET all formations
app.get('/formation', (req, res) => {
    db.collection('formation').find().toArray()
        .then(data => res.json(data))
        .catch(err => res.status(500).json(err));
});

// POST formation
app.post('/formation', (req, res) => {
    db.collection('formation').insertOne(req.body)
        .then(result => res.json(result))
        .catch(err => res.status(500).json(err));
});

// PUT formation
app.put('/formation/:id', (req, res) => {
    const { _id, ...data } = req.body; 

    db.collection('formation').updateOne(
        { _id: new ObjectId(req.params.id) },
        { $set: data }
    )
    .then(result => res.json(result))
    .catch(err => res.status(500).json(err));
});

// DELETE formation
app.delete('/formation/:id', (req, res) => {
    db.collection('formation').deleteOne(
        { _id: new ObjectId(req.params.id) }
    )
    .then(result => res.json(result))
    .catch(err => res.status(500).json(err));
});

// server
app.listen(5000, () => {
    console.log('Server running on port 5000');
});