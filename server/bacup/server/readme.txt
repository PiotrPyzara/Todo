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