FROM node:20-alpine

WORKDIR /app

# Copiar arquivos de dependências
COPY package*.json ./

# Instalar dependências
RUN npm ci --only=production

# Copiar código compilado
COPY dist/ ./dist/

# Expor porta (para health check se necessário)
EXPOSE 3000

# Comando para iniciar o servidor MCP
CMD ["node", "dist/index.js"]
