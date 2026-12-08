FROM node:24-bookworm-slim

WORKDIR /app

ENV NODE_ENV=production \
    TEQFW_WEB__HOST=0.0.0.0 \
    TEQFW_WEB__PORT=3000 \
    TEQFW_WEB__TYPE=http

COPY package*.json ./
RUN npm install --omit=dev

COPY tmpl/ ./tmpl/
COPY web/ ./web/

USER node
EXPOSE 3000

CMD ["npm", "start"]
