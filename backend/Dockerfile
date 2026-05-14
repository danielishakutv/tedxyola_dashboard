# syntax=docker/dockerfile:1.7
# TEDxYola Laravel API — single-container image built on FrankenPHP.

FROM dunglas/frankenphp:1-php8.3-alpine

# PHP extensions Laravel + PostgreSQL need. `install-php-extensions`
# ships with the FrankenPHP image.
RUN install-php-extensions \
        pdo_pgsql \
        pcntl \
        opcache \
        intl \
        zip \
        bcmath

WORKDIR /app

# Composer binary from the official image.
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# --- Dependencies (own layer so code changes don't bust the cache) ---
COPY composer.json composer.lock ./
RUN composer install \
        --no-dev --no-scripts --no-autoloader \
        --prefer-dist --no-interaction

# --- Application code ---
COPY . .
RUN composer dump-autoload --optimize --no-dev --no-interaction \
    && mkdir -p storage/framework/cache storage/framework/sessions \
                storage/framework/views storage/logs bootstrap/cache \
    && chmod -R 775 storage bootstrap/cache

COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

ENV APP_ENV=production \
    APP_DEBUG=false

EXPOSE 8000

ENTRYPOINT ["docker-entrypoint.sh"]
# Classic (non-worker) FrankenPHP server pointed at Laravel's public/.
CMD ["frankenphp", "php-server", "--root", "/app/public", "--listen", ":8000"]
