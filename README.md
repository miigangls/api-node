# API de Productos — API REST con Node.js y Express

API REST de productos hecha con **Node.js + Express 4** y **MySQL**: listado, detalle, creación, actualización y eliminación en formato JSON.

## Stack

- **Node.js 0.12 / 4** + **Express 4.12**
- **mysql 2.7** (driver con pool de conexiones)
- **body-parser 1.12**
- **MySQL 5.6**
- **Docker** (opcional, para correrla hoy)

## Estructura

```
├── config/
│   └── db.js            # Pool de conexiones MySQL (variables de entorno)
├── routes/
│   └── productos.js     # Rutas REST de productos
├── api.sql              # Dump de la base de datos (con datos de ejemplo)
├── server.js            # Servidor Express
└── package.json
```

## Configuración

```bash
cp .env.example .env
```

```env
DB_HOST=db
DB_NAME=apidb
DB_USER=root
DB_PASS=
PORT=3000
```

> Sin Docker usa `DB_HOST=127.0.0.1`. El dump `api.sql` sí va en el repo.

## Correr con Docker

```bash
docker compose up -d --build
```

| Servicio   | URL                    |
|------------|------------------------|
| API        | http://localhost:8107/ |
| phpMyAdmin | http://localhost:8108/ |
| MySQL      | localhost:3322         |

## Endpoints

| Método | Ruta              | Descripción           |
|--------|-------------------|-----------------------|
| GET    | /productos        | Lista los productos   |
| GET    | /productos/:id    | Detalle de un producto|
| POST   | /productos        | Crea un producto      |
| PUT    | /productos/:id    | Actualiza un producto |
| DELETE | /productos/:id    | Elimina un producto   |

### Ejemplo

```bash
curl http://localhost:8107/productos
curl -X POST http://localhost:8107/productos \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Parlantes 2.1","precio":95000,"stock":15}'
```
