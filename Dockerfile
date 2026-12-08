FROM node:22-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --chown=node:node app.js ./
COPY --chown=node:node src ./src
USER node
EXPOSE 5000
CMD ["node", "app.js"]
