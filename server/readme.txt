npm init -y

npm install express mongoose dotenv cors bcrypt jsonwebtoken

npm install -D nodemon

package.json :
"type": "module",
"scripts": {
  "start": "node server/server.js",
  "dev": "nodemon server/server.js"
}


.env:
PORT=5000
MONGO_URI=mongodb://localhost:27017/todo_jwt
JWT_SECRET=twoj_super_tajny_klucz

npm start

npm run dev


source/
│
├── client/                # Frontend (statyczne pliki, które serwuje Express)
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── main.js
│   │   ├── login.js
│   │   └── register.js
│   ├── index.html
│   ├── login.html
│   └── register.html
│
├── server/                # Backend (Express, API, bazy danych)
│   ├── config/
│   │   └── db.js          # Połączenie z MongoDB
│   ├── controllers/
│   │   ├── auth.js
│   │   └── taskController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── Task.js
│   │   └── User.js
│   ├── routing/
│   │   ├── auth.js
│   │   └── tasks.js
│   ├── server.js
|
|.env               # Plik z danymi do środowiska (NIE wrzucaj do repozytorium!)
├── package.json           # Plik konfiguracyjny npm (root projektu)
└── README.md              # (opcjonalnie) Dokumentacja projektu
