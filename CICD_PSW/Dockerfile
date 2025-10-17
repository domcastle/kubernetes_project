FROM node:20-slim
WORKDIR /app
COPY app/package.json app/package-lock.json* ./ 2>/dev/null || :
RUN npm install --omit=dev
COPY app/ .
EXPOSE 3000
CMD ["npm","start"]
