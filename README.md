# Tutorial de Apollo Server: cliente

Cliente de pruebas del tutorial [Apollo: qué es y cómo se utiliza](https://www.neoguias.com/apollo/) de Neoguias. Es una aplicación de React con Apollo Client que consulta el campo `nombre` del servidor del repositorio [tutorial-apollo-server](https://github.com/neoguias/tutorial-apollo-server) y muestra el resultado.

## Requisitos

- Node.js 22.12 o superior
- El servidor de Apollo en marcha en `http://localhost:4000/`

## Instalación

```bash
npm install
```

## Uso

En otra terminal, arranca el servidor:

```bash
git clone https://github.com/neoguias/tutorial-apollo-server.git
cd tutorial-apollo-server
npm install
npm start
```

Después, en este proyecto:

```bash
npm run dev
```

Abre `http://localhost:5173/` en el navegador. Deberías ver `Edu Lazaro`.

## Scripts

- `npm run dev`: servidor de desarrollo de Vite.
- `npm run build`: compila la aplicación en la carpeta `dist`.
- `npm run preview`: sirve la versión compilada.
- `npm test`: ejecuta las pruebas con Vitest y `MockedProvider`, sin necesidad del servidor.

## Tecnologías

- React 19
- Apollo Client 4 (`@apollo/client`)
- Vite y Vitest
