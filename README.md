# API Estudiantes

API REST construida con **Node.js** y **Express.js** para gestionar una lista de estudiantes.  
Los datos se almacenan en un array de JavaScript (hardcoded), sin base de datos.  
Cada vez que el servidor se reinicia, los datos vuelven al estado inicial.

---

## Requisitos

- [Node.js](https://nodejs.org/) v18 o superior
- npm (incluido con Node.js)

---

## Instalación y ejecución

```bash
# 1. Clonar el repositorio
git clone <url-del-repositorio>

# 2. Entrar a la carpeta del proyecto
cd API_Estudiante

# 3. Instalar dependencias
npm install

# 4. Iniciar el servidor
npm start
```

El servidor quedará corriendo en: **http://localhost:3000/**

---

## Endpoints disponibles

| Método   | Ruta                          | Descripción                            | Código de respuesta |
|----------|-------------------------------|----------------------------------------|---------------------|
| `GET`    | `/`                           | Mensaje de bienvenida                  | `200 OK`            |
| `GET`    | `/estudiantes`                | Obtiene la lista de todos los estudiantes | `200 OK`         |
| `GET`    | `/estudiantes/:estudianteId`  | Obtiene un estudiante por su ID        | `200 OK` / `404`    |
| `POST`   | `/estudiantes`                | Crea un nuevo estudiante               | `201 Created`       |
| `PUT`    | `/estudiantes/:estudianteId`  | Actualiza todos los datos de un estudiante | `200 OK` / `404` |
| `DELETE` | `/estudiantes/:estudianteId`  | Elimina un estudiante por su ID        | `200 OK` / `404`    |

---

## Ejemplos de uso

### GET todos los estudiantes
```http
GET http://localhost:3000/estudiantes
```

### GET estudiante por ID
```http
GET http://localhost:3000/estudiantes/1
```

### POST crear estudiante
```http
POST http://localhost:3000/estudiantes
Content-Type: application/json

{
  "nombre": "Luis Martínez",
  "edad": 19,
  "correo": "luis.martinez@email.com"
}
```

### PUT actualizar estudiante
```http
PUT http://localhost:3000/estudiantes/1
Content-Type: application/json

{
  "nombre": "Ana García Ruiz",
  "edad": 19,
  "correo": "ana.garcia.ruiz@email.com"
}
```

### DELETE eliminar estudiante
```http
DELETE http://localhost:3000/estudiantes/2
```

---

## Tecnologías utilizadas

- **Node.js** — Entorno de ejecución de JavaScript
- **Express.js v5** — Framework para crear el servidor HTTP
