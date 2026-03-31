Idéé petit projet 

Architecture du projet : 

backend/
├── src/
│   ├── controllers/    ← logique pour gérer les routes (CRUD, filtrage)
│   │   ├── authController.ts
│   │   ├── doctorController.ts
│   │   └── appointmentController.ts
│   │
│   ├── models/         ← définition des modèles / classes pour la BDD
│   │   ├── userModel.ts
│   │   ├── doctorModel.ts
│   │   └── appointmentModel.ts
│   │
│   ├── routes/         ← définition des routes REST
│   │   ├── authRoutes.ts
│   │   ├── doctorRoutes.ts
│   │   └── appointmentRoutes.ts
│   │
│   ├── middlewares/    ← middlewares pour auth, validation, etc.
│   │   └── authMiddleware.ts
│   │
│   ├── database/       ← config SQLite et fonctions utilitaires
│   │   └── db.ts
│   │
│   ├── utils/          ← fonctions utilitaires (hash password, validation)
│   │   └── helpers.ts
│   │
│   └── app.ts          ← point d’entrée du serveur
│
├── package.json
├── tsconfig.json
└── .env                ← clés secrètes (JWT, etc.)


frontend/
├── src/
│   ├── components/      ← composants réutilisables (inputs, cards, modals)
│   │   ├── AppointmentCard.tsx
│   │   └── Navbar.tsx
│   │
│   ├── pages/           ← pages principales
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── DashboardPatient.tsx
│   │   └── DashboardDoctor.tsx
│   │
│   ├── services/        ← appels API
│   │   ├── authService.ts
│   │   ├── doctorService.ts
│   │   └── appointmentService.ts
│   │
│   ├── context/         ← gestion d’état global (ex : user connecté)
│   │   └── AuthContext.tsx
│   │
│   ├── utils/           ← helpers front (format date, validation)
│   │   └── helpers.ts
│   │
│   ├── App.tsx          ← routeur principal
│   └── index.tsx

=====================
Backend : 
Crée le dossier backend

mkdir medapp-backend
cd medapp-backend


Initialise le projet Node.js

npm init -y


Installe TypeScript et les dépendances principales

npm install express sqlite3 dotenv cors
npm install --save-dev typescript @types/express @types/node ts-node-dev @types/cors

npm install sqlite
Initialise TypeScript

npx tsc --init

Étape 2 : Créer la structure des dossiers

===> Dans backend/ :

mkdir src
cd src
mkdir controllers models routes middlewares database utils


controllers/ → logique métier + reponse HTTP 

models/ → requêtes SQL pour interagir avec SQLite   parler à la base de données 

routes/ → routes REST

middlewares/ → auth, validation

database/ → connexion et initialisation SQLite

utils/ → fonctions utilitaires (hash password, validation…)


Pour lancer le projet : 
npm run dev 

================================ HASH 
Utilitaire pour hasher le mot de passe

Installe d’abord :

npm install bcrypt
npm install -D @types/bcrypt
================================================================== Front end 
Étape 1 : Créer le projet React

Ouvre ton terminal dans le dossier parent de ton frontend.

Tape : afin de creer un nouveau projet react 

npx create-react-app medapp-frontend --template typescript


--template typescript → pour utiliser TypeScript comme ton backend

Ça va créer :

medapp-frontend/
├── node_modules/
├── public/
├── src/
├── package.json
├── tsconfig.json
...


Va dans le projet :

cd medapp-frontend
Étapes pour remettre ça au propre
1️⃣ Supprime la version v4
npm uninstall tailwindcss


Comme ça on se débarrasse de la 4.1.18.

2️⃣ Réinstalle la version compatible CRA (v3.x)
npm install -D tailwindcss@3.4.19 postcss autoprefixer


Cette version fonctionne avec CRA et react-scripts sans toucher à PostCSS.

3️⃣ Crée les fichiers de config correctement

Toujours dans ton dossier frontend :

npx tailwindcss init -p


Ça va créer :

tailwind.config.js

postcss.config.js
Configurer Tailwind

Dans tailwind.config.js :

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {} },
  plugins: [],
};


Dans src/index.css, ajoute en haut :

@tailwind base;
@tailwind components;
@tailwind utilities;

Étape 3 : Créer la structure des dossiers

Dans src/ :

src/
├── pages/       ← Pages principales (Register, Login, Dashboard)
├── components/  ← Composants réutilisables (Input, Button, Card)
├── services/    ← Appels API vers le backend
├── utils/       ← Helpers (format date, validation)
========================================= pour lancer dans front run start 
│
├── package.json
└── tsconfig.json