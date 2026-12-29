# Docker

## Check the installation

```sh
docker --version
docker info
```

## Images

An image is a read-only template; a container is a running instance of an image.

```sh
docker pull ubuntu:22.04        # download an image
docker images                   # list local images
docker rmi <image_id>           # delete an image
docker build -t my-app:latest .   # build an image from a Dockerfile
```

## Container lifecycle

```sh
docker run -d --name my-app -p 8080:80 my-app:latest   # run in the background, mapped port
docker ps                       # running containers
docker ps -a                     # all containers, including stopped ones
docker logs -f my-app           # live logs
docker exec -it my-app bash     # open a shell in the container
docker stop my-app
docker start my-app
docker rm my-app                # remove (stopped container)
docker rm -f my-app              # force stop + remove
```

## Minimal Dockerfile

Example for a Node app, but the structure (base image → dependencies → code → start command) is the same for any language:

```dockerfile
FROM node:20-slim

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

EXPOSE 3000
CMD ["node", "server.js"]
```

## Multi-stage Dockerfile (C++/CMake build)

Useful for compiling in a full environment, then shipping a lightweight final image without the build tools:

```dockerfile
# --- Stage 1: build ---
FROM ubuntu:22.04 AS build

RUN apt-get update && apt-get install -y \
    build-essential cmake ninja-build git \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /src
COPY . .
RUN cmake -B build -G Ninja -DCMAKE_BUILD_TYPE=Release \
    && cmake --build build --parallel

# --- Stage 2: final image ---
FROM ubuntu:22.04
COPY --from=build /src/build/my_app /usr/local/bin/my_app
ENTRYPOINT ["/usr/local/bin/my_app"]
```

## .dockerignore

Avoids sending unnecessary (and large) files to the build context:

```
.git
build/
node_modules/
*.log
```

## Volumes and bind mounts

A volume is managed by Docker (persistent, portable); a bind mount points directly to a folder on the host machine.

```sh
docker volume create my_data
docker run -v my_data:/data my-app          # named volume
docker run -v $(pwd)/src:/app/src my-app         # bind mount (useful in dev, live reload)
docker volume ls
docker volume rm my_data
```

## Networks

```sh
docker network create my-network
docker network ls
docker run --network my-network --name db postgres
docker run --network my-network --name app my-app   # "app" can reach "db" by its name
```

## Docker Compose

To orchestrate several containers together (app + database, for example):

```yaml
services:
  app:
    build: .
    ports:
      - "8080:80"
    environment:
      - DATABASE_URL=postgresql://user:pass@db:5432/mydb
    depends_on:
      - db

  db:
    image: postgres:16
    environment:
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=pass
      - POSTGRES_DB=mydb
    volumes:
      - db_data:/var/lib/postgresql/data

volumes:
  db_data:
```

Related commands:

```sh
docker compose up -d          # start all services in the background
docker compose down           # stop and remove the containers
docker compose down -v        # + remove the volumes
docker compose logs -f app    # logs of a specific service
docker compose exec app bash  # shell in a service
docker compose build          # rebuild the images without starting
```

## Cleanup

Docker quickly accumulates unused images and containers:

```sh
docker system df              # disk space used by Docker
docker system prune            # remove stopped containers, unused networks and images
docker system prune -a --volumes   # full cleanup (careful, also removes volumes)
```

## Use case: isolated and reproducible dev environment

Avoid installing system dependencies directly on the machine, and guarantee that everyone builds in the same environment:

```sh
# Build the dev image once
docker build -t a056-dev -f Dockerfile.dev .

# Start a shell in it, with the source code bind-mounted
docker run -it --rm -v $(pwd):/src -w /src a056-dev bash

# Inside the container: normal build
cmake -B build -G Ninja && cmake --build build
```

## Use case: local stack to test an API + DB

```sh
docker compose up -d db          # start only the database
docker compose exec db psql -U user -d mydb   # inspect the database directly
docker compose up app             # run the app in the foreground to see the logs
```
