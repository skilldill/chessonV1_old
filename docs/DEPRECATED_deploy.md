# Деплой

## Описание действий

Nginx и certbot работают из докера. Чтобы nginx при первом запуске нормально стартанул, необходимо закомментировать в ```nginx.conf``` вот эти строчки

```
ssl_certificate /etc/nginx/ssl/live/chesson.ru/fullchain.pem;
ssl_certificate_key /etc/nginx/ssl/live/chesson.ru/privkey.pem;
```

Стартануть докер

После этого запустить 

```
sh create_cert.sh
```

и можно перезапустить докер, либо все само перезапустится так как у nginx стоит restart.

Ссылка на статью из которой взял как настроить в докере сертбота 

[Ссылка](https://mindsers.blog/post/https-using-nginx-certbot-docker/)