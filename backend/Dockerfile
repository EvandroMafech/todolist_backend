# Usa imagem base oficial do Node
FROM node:18

# Cria diretório de trabalho dentro do container
WORKDIR /app

# Copia package.json e package-lock.json
COPY package*.json ./

# Instala dependências
RUN npm install

# Copia o resto do código do projeto
COPY . .

# Define a porta que o Render vai usar
ENV PORT=10000
EXPOSE 10000

# Comando para rodar o servidor
CMD ["npm", "start"]