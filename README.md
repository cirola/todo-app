# Mis Tareas - To-Do App

Aplicación de gestión de tareas construida con Next.js, TypeScript, Tailwind CSS, NextAuth.js y Prisma.

## Stack

- **Next.js 16** con App Router y TypeScript
- **Tailwind CSS** para estilos
- **NextAuth.js** para autenticación (credenciales: email + password)
- **Prisma** como ORM
- **SQLite** como base de datos

## Requisitos

- Node.js 18+
- npm

## Instalación

```bash
# Clonar el repositorio
git clone <url-del-repo>
cd todo-app

# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.example .env

# Generar un NEXTAUTH_SECRET seguro y reemplazarlo en .env
openssl rand -base64 32

# Crear la base de datos y ejecutar migraciones
npx prisma migrate dev

# (Opcional) Cargar datos de ejemplo
npx tsx prisma/seed.ts
```

## Ejecutar en desarrollo

```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

## Usuario de ejemplo (si se ejecutó el seed)

- **Email:** demo@example.com
- **Password:** 123456

## Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run start` | Servidor de producción |
| `npm run db:migrate` | Ejecutar migraciones |
| `npm run db:seed` | Cargar datos de ejemplo |
| `npm run db:reset` | Resetear la base de datos |

## Estructura del proyecto

```
src/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/  # NextAuth handler
│   │   ├── register/            # Registro de usuarios
│   │   └── tasks/               # CRUD de tareas
│   ├── dashboard/               # Dashboard (protegido)
│   ├── login/                   # Página de login
│   ├── register/                # Página de registro
│   ├── layout.tsx               # Layout principal
│   └── page.tsx                 # Redirect según sesión
├── components/
│   ├── AuthForm.tsx             # Formulario login/registro
│   ├── Navbar.tsx               # Barra de navegación
│   ├── SessionProvider.tsx      # Provider de NextAuth
│   ├── TaskForm.tsx             # Formulario nueva tarea
│   ├── TaskItem.tsx             # Componente de tarea individual
│   └── TaskList.tsx             # Lista de tareas con filtros
├── lib/
│   ├── auth.ts                  # Configuración de NextAuth
│   └── prisma.ts                # Cliente Prisma singleton
└── types/
    └── next-auth.d.ts           # Types extendidos de NextAuth
```
