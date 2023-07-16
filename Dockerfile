FROM node:16

WORKDIR /usr/src/app/my-dashboard-frontend

COPY shopping-list-frontend.conf /usr/src/app/my-dashboard-frontend/my-dashboard-frontend.conf
COPY package.json /usr/src/app/my-dashboard-frontend/package.json
COPY package-lock.json /usr/src/app/my-dashboard-frontend/package-lock.json

RUN npm install -g @angular/cli @angular-devkit/build-angular && npm install

EXPOSE 4201

CMD ["npm", "start"]