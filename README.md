# Descripcion

## Correr en dev

1. Clonar el repositorio
2. Crear una copia del archivo `.env.template` y renombrarlo a `.env` y cambiar las variables de entorno
3. Instalar las dependencias `bash npm install`
4. Levantar la base de datos `docker compose up -d`
5. Correr las migraciones de Prisma `npx prisma migrate dev`
6. Correr el proyecto `bash npm run dev`

## Correr en produccion

| Comando | Descripción |
| ------- | ------------- |
| bash npm run build | Compila el proyecto |

> Nota: Asegurarse de tener las variables de entorno configuradas correctamente en el archivo `.env` antes de ejecutar los comandos en producción.
> Las variables de entorno pueden incluir configuraciones para la base de datos, puertos, claves API, entre otros.

###### Hola

1. First Line

```ts
import express from 'express';

const app = express()

app.lister(4000, () => {}
  console.log('Server running on port 4000');
}))
```

> [!NOTE]
> This is a note block in markdown.

> [!WARNING]
> This is a warning block in markdown.

### I need to write more stuff here
