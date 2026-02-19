FROM nginx:alpine
COPY web/landing /usr/share/nginx/html
EXPOSE 80
