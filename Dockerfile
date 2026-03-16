FROM node:24-alpine AS build
WORKDIR /app

COPY package.json package.json
RUN npm install

COPY . .

ARG VITE_API_BASE_URL=/api
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL

RUN npm run build

FROM nginx:1.29-alpine
ENV PORT=8080
ENV GATEWAY_BASE_URL=http://gateway:8080
COPY docker/nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8080
