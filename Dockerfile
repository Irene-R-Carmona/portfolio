FROM nginxinc/nginx-unprivileged:mainline-alpine

# --------------------------------------------------------------------------
# Metadatos OCI
# --------------------------------------------------------------------------
LABEL org.opencontainers.image.title="Portfolio Irene Reyes Carmona" \
    org.opencontainers.image.description="Sitio web estático — portfolio profesional" \
    org.opencontainers.image.authors="Irene Reyes Carmona <reyescarmona.irene@gmail.com>" \
    org.opencontainers.image.source="https://github.com/Irene-R-Carmona/portfolio" \
    org.opencontainers.image.licenses="LicenseRef-Proprietary"

# --------------------------------------------------------------------------
# Configuración de NGINX
# --------------------------------------------------------------------------
RUN rm -f /etc/nginx/conf.d/default.conf

COPY nginx.conf /etc/nginx/conf.d/portfolio.conf

# --------------------------------------------------------------------------
# Contenido del sitio
# --------------------------------------------------------------------------
COPY public/ /usr/share/nginx/html/

# --------------------------------------------------------------------------
# Puerto y healthcheck
# --------------------------------------------------------------------------
EXPOSE 8080

HEALTHCHECK \
    --interval=30s \
    --timeout=3s \
    --start-period=5s \
    --retries=3 \
    CMD wget -qO /dev/null http://localhost:8080/ || exit 1
