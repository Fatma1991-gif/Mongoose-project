require('dotenv').config();
const mongoose = require('mongoose');

const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String]
});

const Person = mongoose.model('Person', personSchema);

console.log("Mongo URI:", process.env.MONGO_URI);

async function main() {
  try {
    // Connexion à MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("Connected to MongoDB ✅");

    // Créer et sauvegarder une personne
    const john = new Person({
      name: "John Doe",
      age: 25,
      favoriteFoods: ["pizza", "pasta"]
    });

    const savedPerson = await john.save(); // plus de callback !
    console.log("Person saved:", savedPerson);

    // Trouver toutes les personnes nommées "John Doe"
    const people = await Person.find({ name: "John Doe" });
    console.log("People found:", people);

    // Fermer la connexion
    await mongoose.connection.close();
    console.log("Connection closed");

  } catch (err) {
    console.error("Error:", err);
  }
}

main();
