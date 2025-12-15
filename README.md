# 🚀 miCrush Backend

Backend API REST para miCrush construido con **NestJS**, **TypeORM** y **PostgreSQL** siguiendo principios de **Clean Architecture**.

## 📋 Descripción

API backend que implementa Clean Architecture con separación clara de capas (Domain, Application, Infrastructure), siguiendo principios SOLID y Domain-Driven Design.

## ✨ Características

- 🏛️ **Clean Architecture** - Separación clara de capas (Domain, Application, Infrastructure)
- 🎯 **SOLID Principles** - Código mantenible y escalable
- 💉 **Dependency Injection** - Inversión de dependencias con tokens
- 🔐 **Security** - Hash de contraseñas con bcrypt
- 📊 **TypeORM** - ORM robusto para PostgreSQL
- 🐳 **Docker** - Contenedores para desarrollo y producción
- 📝 **TypeScript** - Tipado estático fuerte
- 🔄 **Swagger** - Documentación automática de API
- ✅ **Validation** - Validación de DTOs con class-validator

## 🛠️ Stack Tecnológico

- **Framework**: NestJS 11
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: TypeORM
- **Security**: bcrypt
- **Validation**: class-validator, class-transformer
- **Documentation**: Swagger/OpenAPI
- **Containerization**: Docker & Docker Compose

## 📁 Estructura del Proyecto

```
src/
├── common/                      # Módulos compartidos
│   ├── domain/
│   │   └── interfaces/          # Interfaces de dominio compartidas
│   └── infrastructure/
│       └── security/            # Implementaciones de seguridad
├── config/                      # Configuraciones
├── modules/
│   ├── database/                # Módulo de base de datos
│   └── user/                    # Módulo de usuarios
│       ├── domain/              # Entidades y contratos
│       │   ├── entities/
│       │   └── repositories/
│       ├── application/         # Lógica de negocio
│       │   ├── dto/
│       │   └── use-cases/
│       └── infrastructure/      # Detalles de implementación
│           ├── controllers/
│           └── persistence/
└── main.ts                      # Punto de entrada
```

## 🚀 Instalación

### Prerrequisitos

- Node.js >= 18
- npm >= 9
- Docker & Docker Compose (opcional)

### 1. Clonar el repositorio

```bash
git clone <repository-url>
cd backend
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Copia el archivo de ejemplo y configura tus credenciales:

```bash
cp .env.development .env
```

Edita `.env` con tus configuraciones:

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=your_username
DB_PASSWORD=your_password
DB_NAME=your_database

# Application
NODE_ENV=development
PORT=3000
```

### 4. Iniciar base de datos con Docker (opcional)

```bash
docker-compose up -d
```

### 5. Ejecutar la aplicación

```bash
# Modo desarrollo
npm run start:dev

# Modo producción
npm run build
npm run start:prod
```

La API estará disponible en `http://localhost:3000`

## 🧪 Testing

```bash
# Tests unitarios
npm run test

# Tests e2e
npm run test:e2e

# Cobertura de tests
npm run test:cov

# Tests en modo watch
npm run test:watch
```

## 📚 Documentación API

Una vez la aplicación esté corriendo, accede a la documentación Swagger en:

```
http://localhost:3000/api
```

## 🐳 Docker

### Construir imagen

```bash
docker build -t micrush-backend .
```

### Ejecutar con Docker Compose

```bash
docker-compose up
```

## 🏗️ Principios de Arquitectura

### Clean Architecture

El proyecto sigue los principios de Clean Architecture:

1. **Domain Layer** (Capa de Dominio)
   - Entidades de negocio
   - Interfaces de repositorios
   - Lógica de negocio pura

2. **Application Layer** (Capa de Aplicación)
   - Casos de uso
   - DTOs
   - Orquestación de lógica de negocio

3. **Infrastructure Layer** (Capa de Infraestructura)
   - Controladores HTTP
   - Implementaciones de repositorios
   - Conexiones a base de datos
   - Frameworks y librerías externas

### Inversión de Dependencias

Las capas internas (Domain) no conocen las externas (Infrastructure). Las dependencias apuntan hacia adentro:

```
Infrastructure → Application → Domain
```

## 🔧 Scripts Disponibles

```bash
npm run start          # Iniciar aplicación
npm run start:dev      # Modo desarrollo con watch
npm run start:debug    # Modo debug
npm run build          # Compilar para producción
npm run format         # Formatear código con Prettier
npm run lint           # Analizar código con ESLint
```

## 📝 Convenciones de Código

- **Naming**: camelCase para variables y funciones, PascalCase para clases
- **Imports**: Usar path aliases (@user, @common)
- **Formatting**: Prettier con configuración del proyecto
- **Linting**: ESLint con reglas de NestJS
