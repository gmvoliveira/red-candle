# Build the static app.
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Serve it with nginx. The Girandole address is read from
# GIRANDOLE_BASE_URL when the container starts, so one image works
# with any server.
FROM nginx:1.29-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY docker/write-config.sh /docker-entrypoint.d/40-write-config.sh
COPY --from=build /app/dist /usr/share/nginx/html
# Strip Windows line endings in case the repo was checked out with CRLF.
RUN sed -i 's/\r$//' /docker-entrypoint.d/40-write-config.sh /etc/nginx/conf.d/default.conf \
    && chmod +x /docker-entrypoint.d/40-write-config.sh
EXPOSE 80
