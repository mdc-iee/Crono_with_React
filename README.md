# Instalación
laravel new 01_react

No selecciono nada y tampoco boost
## Instalo breeze

```bash
composer require laravel/breeze
```

php artisan breeze:install

En la instalación seleccionamos React with Inertia y no seleccionamos SSR ni Typescript

### Actualizo tailwind a V4

1.- Elimino las referencias de tailwindcss en package.json

> 

Elimino la carpeta node-modules

Elimino los package-log.json, postcss.config.js

2.- Instalo tailwind

```bash
npm install tailwindcss @tailwindcss/vite
```

3- Instalo daisyUI
```bash
npm install -D daisyui@latest
```
