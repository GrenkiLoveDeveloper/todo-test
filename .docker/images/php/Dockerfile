FROM php:8.4.19-fpm-alpine AS build

ARG user
ARG uid

RUN apk add --no-cache --virtual .build-deps \
  autoconf g++ make $PHPIZE_DEPS \
  libzip-dev freetype-dev oniguruma-dev libxml2-dev krb5-dev \
  && apk add --no-cache \
  bash tzdata curl unzip git gnupg postgresql-dev \
  libzip freetype \
  && docker-php-ext-install pdo_pgsql mbstring exif pcntl bcmath zip \
  \
  && pecl install redis raphf \
  && docker-php-ext-enable redis raphf \
  \
  && apk del .build-deps \
  && rm -rf /tmp/pear /var/cache/apk/* /root/.pearrc

RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/bin --filename=composer

WORKDIR /var/www/api

RUN adduser -D -u ${uid} -h /home/${user} ${user} \
  && addgroup ${user} www-data \
  && addgroup ${user} root \
  && mkdir -p /home/${user}/.composer \
  \
  && mkdir -p /var/www/api/storage /var/www/api/bootstrap/cache \
  && chown -R ${user}:www-data /home/${user} /var/www/api/storage /var/www/api/bootstrap/cache \
  && chmod -R 775 /var/www/api/storage /var/www/api/bootstrap/cache

COPY .docker/images/php/php.ini /usr/local/etc/php/php.ini

USER ${user}
