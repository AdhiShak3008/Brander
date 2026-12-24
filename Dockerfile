FROM node:20-alpine

WORKDIR /app

# Copy package manifests and install dependencies
COPY package.json package-lock.json ./
RUN npm ci

# Copy application source
COPY . .

# Ensure writable directories for Mem0, generated websites, logos & Shopify exports (HF Spaces runs as UID 1000)
RUN mkdir -p /app/output/logos /app/output/site /app/shopify && \
    chown -R 1000:1000 /app

USER 1000

ENV PORT=7860
ENV NODE_ENV=production

EXPOSE 7860

CMD ["npm", "start"]

