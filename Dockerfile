FROM node:22-slim
WORKDIR /app
COPY server/package.json server/package-lock.json* ./
RUN npm install --no-audit --no-fund
COPY web/ ./web/
COPY server/src/ ./src/
COPY server/tsconfig.json ./
ENV ST_HOST=0.0.0.0
ENV ST_PORT=3360
EXPOSE 3360
CMD ["node", "src/main.ts"]
