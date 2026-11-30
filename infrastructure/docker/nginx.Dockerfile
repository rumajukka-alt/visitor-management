FROM node:22-alpine AS kiosk-build

WORKDIR /app
COPY apps/visitor-kiosk/package.json apps/visitor-kiosk/package-lock.json ./
RUN npm ci
COPY apps/visitor-kiosk/ ./
ARG VITE_API_URL=/api
ENV VITE_API_URL=${VITE_API_URL}
RUN npm run build

FROM node:22-alpine AS host-portal-build

WORKDIR /app
COPY apps/host-portal/package.json apps/host-portal/package-lock.json ./
RUN npm ci
COPY apps/host-portal/ ./
ARG VITE_API_URL=/api
ARG VITE_BASE_PATH=/host-portal/
ENV VITE_API_URL=${VITE_API_URL}
ENV VITE_BASE_PATH=${VITE_BASE_PATH}
RUN npm run build

FROM nginx:stable-alpine

COPY infrastructure/nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=kiosk-build /app/dist/ /usr/share/nginx/html/
COPY --from=host-portal-build /app/dist/ /usr/share/nginx/html/host-portal/
