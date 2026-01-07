# Mongoose & Node.js Checkpoint 🗂️

## Description

Ce projet est un checkpoint pour apprendre à utiliser **Mongoose** avec **Node.js** et gérer une base de données **MongoDB**.  
Il couvre les opérations CRUD (Create, Read, Update, Delete) et l’utilisation des requêtes chainées de Mongoose.

---

## Technologies utilisées

- **Node.js** (v22+)
- **MongoDB Atlas** (cloud)
- **Mongoose** (v7+)
- **dotenv** pour gérer les variables d'environnement
- **Nodemon** pour le rechargement automatique en développement

---

## Structure du projet

Mongoose-Nodejs-checkpoint/
│
├─ .env # Contient le MONGO_URI (ne pas commiter)
├─ package.json
├─ package-lock.json
├─ server.js # Point d'entrée + CRUD examples
├─ models/
│ └─ Person.js # Schema et modèle Person
├─ controllers/ # (optionnel) Fonctions CRUD séparées
├─ data/ # (optionnel) fichiers de seed
└─ .gitignore


---


## ⚡ Installation

1. Cloner le projet :

```bash
git clone <ton-repo-url>
cd Checkpoint-mongoose-nodejs
```

2. Installer les dépendances :
```bash
npm install
```

Créer un fichier .env à la racine du projet et ajouter votre URI MongoDB :

MONGODB_URI="mongodb://localhost:27017/checkpoint-mongoose"


⚠️ Remplacez par votre URI si vous utilisez MongoDB Atlas.

## 🚀 Lancer le projet

Pour lancer le serveur avec Node.js :
```bash
node server.js
```

Pour lancer avec nodemon (rechargement automatique) :
```bash
npm run dev
```

Vous devriez voir dans le terminal :

🌐 MongoDB URI: mongodb://localhost:27017/checkpoint-mongoose
✅ MongoDB Connected
📝 Creating a new person...
✅ Person saved: { ... }

## 📝 Fonctionnalités du projet

1️⃣ Create and Save a Person

Crée un document Person et le sauvegarde dans la base.
```bash
const john = new Person({ name: "John Doe", age: 25, favoriteFoods: ["pizza", "pasta"] });
const savedPerson = await john.save();

```

2️⃣ Create Many Records

Créer plusieurs documents à la fois :
```bash
const arrayOfPeople = [
  { name: "Alice", age: 30, favoriteFoods: ["salad", "burger"] },
  { name: "Bob", age: 22, favoriteFoods: ["sushi", "ramen"] },
  { name: "Mary", age: 28, favoriteFoods: ["burritos", "tacos"] }
];
await Person.create(arrayOfPeople);

```
3️⃣ Find People by Name

Rechercher toutes les personnes portant un nom précis :
```bash
const people = await Person.find({ name: "Alice" });

```

4️⃣ Find One by Favorite Food

Rechercher une personne par son plat préféré :
```bash
const person = await Person.findOne({ favoriteFoods: "pizza" });

```

5️⃣ Find Person by ID

Rechercher une personne par son _id :
```bash
const personById = await Person.findById(savedPerson._id);

```

6️⃣ Classic Update: Find, Edit, Save

Ajouter un plat à favoriteFoods d’une personne :
```bash
personById.favoriteFoods.push("hamburger");
const updatedPerson = await personById.save();

```

7️⃣ New Update: findOneAndUpdate

Mettre à jour l’âge d’une personne par son nom :
```bash
const updatedBob = await Person.findOneAndUpdate(
  { name: "Bob" },
  { age: 20 },
  { new: true }
);

```

8️⃣ Delete One Document by ID

Supprimer une personne par _id :
```bash
const removedPerson = await Person.findByIdAndRemove(savedPerson._id);

```

9️⃣ Delete Many Documents

Supprimer toutes les personnes portant un nom précis :
```bash
const deleteResult = await Person.deleteMany({ name: "Mary" });

```

🔟 Chain Query Helpers

Trouver des personnes qui aiment un plat, trier, limiter et sélectionner des champs :
```bash
const data = await Person.find({ favoriteFoods: "burritos" })
  .sort({ name: 1 })
  .limit(2)
  .select('-age');

```

## 📚 Ressources

Mongoose Documentation

MongoDB Atlas

Node.js

## 🎉 Conclusion

Ce checkpoint te permet de maîtriser les opérations CRUD sur MongoDB avec Mongoose, et de préparer le terrain pour des projets Node.js plus complexes comme des API REST ou des applications fullstack.


## Auteur

 . Fatma Chenkaoui

