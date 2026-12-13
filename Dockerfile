FROM node:20-alpine
WORKDIR /app
COPY package.json ./
COPY index.html SKILLS.md PROMPTS.md README.md manifest.webmanifest service-worker.js ./
COPY assets ./assets
COPY docs ./docs
COPY protocol ./protocol
COPY prompts ./prompts
COPY src ./src
EXPOSE 8080
ENV PORT=8080
CMD ["node", "src/server.mjs"]
