# Frontend - Notas del instituto

Frontend con HTML, CSS y JavaScript para el backend `backend-express`.

## Cómo ejecutarlo

1. Arrancar el backend:

```bash
cp backend-express/.env.example backend-express/.env
cd backend-express
npm install
docker compose up -d db
npm start
```

2. Abrir la carpeta raíz del proyecto (la que contiene `backend-express` y `frontend`) con VS Code e iniciar Live Server.

3. Entrar en `http://localhost:5500/frontend/login.html`.

Importante: hay que usar `localhost` y no `127.0.0.1`, porque el backend solo acepta peticiones desde `http://localhost:5500`.

## Usuarios de prueba

La contraseña de todos es `1234`.

- Alumnos: `alumne@escola.test`, `pau@escola.test`, `joan@escola.test`
- Profesores: `laura@escola.test`, `jordi@escola.test`

## Archivos

- `login.html` y `login.js`: inicio de sesión.
- `notes.html` y `notes.js`: página del alumno.
- `avaluacio.html` y `avaluacio.js`: página del profesor.
- `comu.js`: funciones que usan todas las páginas.
- `estils.css`: estilos.

## Capturas

![Alumno](captures/alumne.png)

![Profesor](captures/professor.png)
