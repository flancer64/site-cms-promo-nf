FROM node:24-bookworm-slim

WORKDIR /app

ENV NODE_ENV=production \
    TEQFW_WEB__HOST=0.0.0.0 \
    TEQFW_WEB__PORT=3000 \
    TEQFW_WEB__TYPE=http \
    HOST_TRUST_NORTHFLANK_INGRESS=true \
    TEQFW_TMPL__ALLOWED_LOCALES=en \
    TEQFW_TMPL__DEFAULT_LOCALE=en \
    TEQFW_TMPL__ENGINE=nunjucks \
    TEQ_CMS__AGENT_MESSAGE_ENABLED=false

COPY package.json .npmrc ./
RUN npm install --omit=dev

COPY bootstrap/ ./bootstrap/
COPY src/ ./src/
COPY tmpl/ ./tmpl/
COPY --chown=node:node web/ ./web/

USER node
EXPOSE 3000

CMD ["npm", "start"]
