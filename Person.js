const { Schema, model } = require('mongoose');

// Définir le schema
const personSchema = new Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String]
});

// Créer le modèle
const Person = model('Person', personSchema);

module.exports = Person;
