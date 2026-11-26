# Build
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:22-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
# SITE_URL / SITE_ALLOW_INDEXING are read at build time for the statically generated pages,
# so pass them as build args on the host (Railway passes service variables automatically).
ARG SITE_URL
ARG SITE_ALLOW_INDEXING
ARG SITE_SHOW_PREVIEW_BANNER
ARG SITE_DASHBOARD_URL
ARG SITE_DEVELOPER_PORTAL_URL
RUN npm run build

# Run
FROM node:22-alpine AS run
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
COPY --from=build /app/public ./public
COPY --from=build /app/content ./content
# Contact enquiries are written here; mount a persistent volume at /app/App_Data on the host.
RUN mkdir -p /app/App_Data/enquiries && chown -R node:node /app/App_Data
USER node
EXPOSE 3000
# Railway provides the port in $PORT.
CMD ["sh", "-c", "PORT=${PORT:-3000} exec node server.js"]
