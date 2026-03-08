# On part d'une image Node légère
FROM node:20-alpine

# Dossier de travail dans le container
WORKDIR /app

# On copie les fichiers de dépendances en premier
# (optimisation du cache Docker)
COPY package*.json ./

# Installation des dépendances
RUN npm install

# On copie le reste du code
COPY . .

# Le port qu'on va exposer
EXPOSE 5173

# Commande pour lancer le serveur de dev
CMD ["npm", "run", "dev"]
```

---

### `.dockerignore`
```
node_modules
dist
.git