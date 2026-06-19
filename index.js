// Importamos el modulo de express para nuestro proyecto
const express = require('express')

// Creamos el objeto principal de la aplicacion Express
// (maneja rutas, middlewares y configuraciones)
const app = express()

// Middleware para procesar datos en formato JSON en el body de las peticiones
app.use(express.json())

// =============================================
// BASE DE DATOS SIMULADA (array hardcoded)
// Nota: los datos se reinician cada vez que
// el servidor se reinicia. Esto es intencional.
// =============================================
const estudiantes = [
    { id: 1, nombre: "Ana García",    edad: 18, correo: "ana.garcia@email.com"   },
    { id: 2, nombre: "Carlos López",  edad: 17, correo: "carlos.lopez@email.com" },
    { id: 3, nombre: "María Pérez",   edad: 18, correo: "maria.p@email.com"      }
]

// Variable auxiliar para generar IDs únicos aunque se eliminen registros
let nextId = 4

// =============================================
// ENDPOINTS DE LA API
// =============================================

// Endpoint raíz — bienvenida
app.get('/', (req, res) => {
    res.status(200).json({ message: 'Bienvenido a la API de Estudiantes' })
})

// --------------------------------------------------
// GET /estudiantes
// Devuelve la lista completa de estudiantes
// --------------------------------------------------
app.get('/estudiantes', (req, res) => {
    res.status(200).json(estudiantes)
})

// --------------------------------------------------
// GET /estudiantes/:estudianteId
// Devuelve un estudiante por su ID
// --------------------------------------------------
app.get('/estudiantes/:estudianteId', (req, res) => {
    const id = Number(req.params.estudianteId)
    const estudiante = estudiantes.find(e => e.id === id)

    if (!estudiante) {
        return res.status(404).json({ error: 'Estudiante no encontrado' })
    }

    res.status(200).json(estudiante)
})

// --------------------------------------------------
// POST /estudiantes
// Crea un nuevo estudiante
// Body requerido: { nombre, edad, correo }
// --------------------------------------------------
app.post('/estudiantes', (req, res) => {
    const { nombre, edad, correo } = req.body

    // Validacion de campos obligatorios
    if (!nombre || !edad || !correo) {
        return res.status(400).json({ error: 'Los campos nombre, edad y correo son obligatorios' })
    }

    const nuevoEstudiante = {
        id: nextId++,
        nombre,
        edad,
        correo
    }

    estudiantes.push(nuevoEstudiante)

    res.status(201).json({
        message: 'Estudiante registrado exitosamente',
        estudiante: nuevoEstudiante
    })
})

// --------------------------------------------------
// PUT /estudiantes/:estudianteId
// Actualiza TODOS los datos de un estudiante
// Body requerido: { nombre, edad, correo }
// --------------------------------------------------
app.put('/estudiantes/:estudianteId', (req, res) => {
    const id = Number(req.params.estudianteId)
    const index = estudiantes.findIndex(e => e.id === id)

    if (index === -1) {
        return res.status(404).json({ error: 'Estudiante no encontrado' })
    }

    const { nombre, edad, correo } = req.body

    // Validacion de campos obligatorios
    if (!nombre || !edad || !correo) {
        return res.status(400).json({ error: 'Los campos nombre, edad y correo son obligatorios para una actualizacion completa' })
    }

    // Reemplazamos el objeto completo manteniendo el mismo id
    estudiantes[index] = { id, nombre, edad, correo }

    res.status(200).json({
        message: 'Estudiante actualizado exitosamente',
        estudiante: estudiantes[index]
    })
})

// --------------------------------------------------
// DELETE /estudiantes/:estudianteId
// Elimina un estudiante por su ID
// --------------------------------------------------
app.delete('/estudiantes/:estudianteId', (req, res) => {
    const id = Number(req.params.estudianteId)
    const index = estudiantes.findIndex(e => e.id === id)

    if (index === -1) {
        return res.status(404).json({ error: 'Estudiante no encontrado' })
    }

    // Eliminamos el estudiante del array
    const eliminado = estudiantes.splice(index, 1)[0]

    res.status(200).json({
        message: 'Estudiante eliminado exitosamente',
        estudiante: eliminado
    })
})

// =============================================
// INICIO DEL SERVIDOR
// Comando para ejecutar: node index.js
// =============================================
app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000/')
})