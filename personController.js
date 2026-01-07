const Person = require('../models/Person');

// Créer une personne
const createPerson = (data, callback) => {
  const person = new Person(data);
  person.save(callback);
};

// Trouver toutes les personnes avec un nom
const findPeopleByName = (name, callback) => {
  Person.find({ name }, callback);
};

// Exporter les fonctions
module.exports = { createPerson, findPeopleByName };
