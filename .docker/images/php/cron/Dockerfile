FROM laravel-php:local

ARG ALPINE_MIRROR="mirror.yandex.ru/mirrors/alpine"

USER root

RUN sed -i "s|dl-cdn.alpinelinux.org/alpine|${ALPINE_MIRROR}|g" /etc/apk/repositories

RUN apk add --no-cache dcron tzdata
ENV TZ=Europe/Moscow

COPY .docker/images/php/cron/crontab /etc/crontabs/root
RUN chmod 0600 /etc/crontabs/root && chown root:root /etc/crontabs/root
RUN touch /var/log/cron.log && chmod 666 /var/log/cron.log && chown root:root /var/log/cron.log

ENTRYPOINT []

CMD ["sh", "-c", "crond -f -l 8 & tail -F /var/log/cron.log"]