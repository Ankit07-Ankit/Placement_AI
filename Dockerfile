FROM node:24-alpine AS prepare
WORKDIR /src
COPY public/ public/
COPY scripts/prepare-civilian-preview.mjs scripts/prepare-civilian-preview.mjs
RUN node scripts/prepare-civilian-preview.mjs

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=4173 PLACEMENTAI_CONTAINER=true PREVIEW_PUBLIC_DIR=/app/public
COPY --from=prepare /src/preview-public/ public/
COPY scripts/local-preview.mjs scripts/local-preview.mjs
COPY server/tutor.mjs server/community-tutor.mjs server/tutor-bank.json server/
USER node
EXPOSE 4173
HEALTHCHECK --interval=30s --timeout=5s CMD node -e "fetch('http://127.0.0.1:4173/api/account/status').then(r=>{if(!r.ok)process.exit(1)}).catch(()=>process.exit(1))"
CMD ["node","scripts/local-preview.mjs"]
