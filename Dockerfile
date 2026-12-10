FROM node:24-bookworm-slim
WORKDIR /app
COPY package.json ./
COPY product/server.cjs product/server.cjs
COPY product/public product/public
RUN mkdir -p /app/product/data && chown -R node:node /app
ENV HOST=0.0.0.0
ENV PORT=4174
USER node
EXPOSE 4174
VOLUME ["/app/product/data"]
CMD ["node", "product/server.cjs"]
