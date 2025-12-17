# Sistema de Asistencia Laboral - Frontend

Sistema de registro y control de asistencia laboral certificable por la Dirección del Trabajo de Chile. Frontend desarrollado en React con TailwindCSS.

## 🏗️ Arquitectura

- **Frontend**: React 19 + Vite + TailwindCSS (este repositorio)
- **Backend**: Node.js + Express (repositorio separado)
- **Base de Datos**: PostgreSQL en Supabase
- **Hosting Frontend**: Netlify
- **Hosting Backend**: Render

## 📋 Requisitos del Sistema según DT

Este sistema cumple con todos los requisitos establecidos por la Dirección del Trabajo de Chile:

✅ Identificación única de trabajadores mediante RUT chileno  
✅ Múltiples métodos de autenticación (contraseña modificable)  
✅ Registro automático de marcaciones con fecha/hora/ubicación  
✅ Generación automática de código hash SHA-256 por marcación  
✅ Comprobantes automáticos enviados por email  
✅ Almacenamiento offline con sincronización automática  
✅ Verificación pública de integridad de marcaciones  
✅ Interfaces en español para trabajador, empleador y fiscalizador DT  

## 🚀 Instalación y Desarrollo

### Requisitos Previos

- [Bun](https://bun.sh/) v1.3.5 o superior
- Node.js 18+ (alternativa a Bun)

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/daranedag/sistema-asistencia-chilcos.git
cd sistema-asistencia-chilcos

# Instalar dependencias
bun install

# Copiar archivo de variables de entorno
cp .env.example .env

# Configurar variables de entorno
# Editar .env con la URL del backend
```

### Variables de Entorno

Crear un archivo `.env` con las siguientes variables:

```env
# URL del backend (local o en Render)
VITE_API_URL=http://localhost:3000

# Ambiente
VITE_ENVIRONMENT=development

# Supabase (opcional, si se usa directamente desde frontend)
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

### Comandos de Desarrollo

```bash
# Iniciar servidor de desarrollo
bun run dev

# Construir para producción
bun run build

# Previsualizar build de producción
bun run preview

# Linter
bun run lint
```

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   └── ComprobanteMarcacion.jsx
├── pages/              # Páginas/vistas principales
│   ├── Login.jsx
│   ├── Registro.jsx
│   ├── VerificarMarcacion.jsx
│   └── trabajador/
│       └── Marcaciones.jsx
├── services/           # Servicios de API y externos
│   └── api.js
├── contexts/           # Contextos de React
│   └── AuthContext.jsx
├── hooks/              # Custom hooks
├── utils/              # Utilidades y helpers
│   ├── rutValidator.js       # Validación RUT chileno
│   ├── dateFormatter.js      # Formato de fechas/horas DT
│   └── offlineStorage.js     # Almacenamiento offline
├── constants/          # Constantes y configuraciones
│   ├── roles.js
│   └── marcaciones.js
├── App.jsx            # Componente principal y rutas
├── main.jsx           # Punto de entrada
└── index.css          # Estilos globales Tailwind
```

## 🔐 Autenticación y Roles

El sistema maneja 4 roles de usuario:

1. **Trabajador**: Registro de marcaciones, visualización de historial
2. **Empleador**: Gestión de trabajadores, reportes, configuración
3. **Fiscalizador DT**: Consulta de marcaciones para auditoría
4. **Admin**: Acceso completo al sistema

## 📱 Funcionalidades Implementadas

### ✅ Completadas

- [x] Sistema de autenticación con RUT y contraseña
- [x] Enrolamiento/registro de trabajadores
- [x] Validación de RUT chileno (algoritmo módulo 11)
- [x] Registro de marcaciones (entrada/salida/descanso)
- [x] Comprobantes digitales con código hash
- [x] Almacenamiento offline con sincronización automática
- [x] Verificación pública de marcaciones por hash
- [x] Interfaces móvil-first responsive
- [x] Configuración para despliegue en Netlify

### 🚧 En Desarrollo

- [ ] Panel de empleador (dashboard, reportes)
- [ ] Panel de fiscalización DT
- [ ] Historial de marcaciones del trabajador
- [ ] Gestión de establecimientos y ubicaciones
- [ ] PWA (Progressive Web App)
- [ ] Service Worker para offline completo
- [ ] Exportación de reportes (PDF, Excel)

## 🌐 Despliegue en Netlify

### Configuración

1. Conectar repositorio a Netlify
2. Configurar build settings:
   - Build command: `bun run build`
   - Publish directory: `dist`
3. Configurar variables de entorno:
   - `VITE_API_URL`: URL del backend en Render
   - `VITE_ENVIRONMENT`: `certificacion` o `produccion`

### Ambientes

Se recomienda crear dos sitios en Netlify:

- **Certificación**: Para pruebas y presentación a DT (gratuito)
- **Producción**: Para uso real con trabajadores (pago)

Cada sitio debe apuntar a un backend diferente con bases de datos independientes.

## 🔒 Seguridad

- Validación de RUT con algoritmo módulo 11
- Autenticación JWT (manejada por backend)
- Headers de seguridad configurados en Netlify
- Hash SHA-256 para integridad de marcaciones
- Sanitización de inputs
- HTTPS obligatorio en producción

## 📚 Documentación DT

Este sistema se basa en los siguientes requisitos de la Dirección del Trabajo:

- Código del Trabajo de Chile
- Ordinario N° 2328/019 sobre sistemas de control de asistencia
- Requisitos técnicos para certificación de sistemas electrónicos

## 🤝 Contribución

1. Fork el proyecto
2. Crear branch para feature (`git checkout -b feature/NuevaFuncionalidad`)
3. Commit cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push al branch (`git push origin feature/NuevaFuncionalidad`)
5. Crear Pull Request

## 📄 Licencia

Este proyecto es software propietario. Todos los derechos reservados.

## 📞 Soporte

Para soporte técnico o consultas sobre certificación DT, contactar al equipo de desarrollo.

---

**Nota**: Este es el repositorio del frontend. El backend se encuentra en un repositorio separado y debe ser desplegado en Render antes de usar esta aplicación.
