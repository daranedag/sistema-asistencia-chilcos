# Documentación Técnica para Certificación DT

Este documento contiene la información técnica requerida por la Dirección del Trabajo de Chile para la certificación del Sistema de Asistencia Laboral.

## 1. Arquitectura del Sistema

### 1.1 Diagrama de Arquitectura

```
┌─────────────────────────────────────────────────────────────┐
│                      USUARIOS FINALES                        │
│  (Trabajadores, Empleadores, Fiscalizadores DT)             │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ HTTPS
                     │
┌────────────────────▼────────────────────────────────────────┐
│                  FRONTEND (Netlify)                          │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  React 19 + Vite + TailwindCSS                       │   │
│  │  - Interfaces móvil-first responsive                 │   │
│  │  - Validación RUT chileno                            │   │
│  │  - Almacenamiento offline (LocalStorage)             │   │
│  │  - PWA (Progressive Web App)                         │   │
│  └──────────────────────────────────────────────────────┘   │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ REST API (HTTPS)
                     │
┌────────────────────▼────────────────────────────────────────┐
│                   BACKEND (Render)                           │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Node.js + Express                                   │   │
│  │  - Autenticación JWT                                 │   │
│  │  - Generación hash SHA-256                           │   │
│  │  - Envío automático de emails                        │   │
│  │  - API REST documentada                              │   │
│  └──────────────────────────────────────────────────────┘   │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ SQL
                     │
┌────────────────────▼────────────────────────────────────────┐
│             BASE DE DATOS (Supabase)                         │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  PostgreSQL 15                                       │   │
│  │  - Tablas: trabajadores, empleadores, marcaciones    │   │
│  │  - Triggers para auditoría                           │   │
│  │  - Backups automáticos diarios                       │   │
│  │  - Retención: mínimo 5 años                          │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### 1.2 Componentes del Sistema

#### Frontend (este repositorio)
- **Tecnología**: React 19, Vite, TailwindCSS, JavaScript
- **Hosting**: Netlify (HTTPS automático, CDN global)
- **Funciones principales**:
  - Autenticación de usuarios
  - Registro de marcaciones
  - Visualización de comprobantes
  - Verificación pública de hash
  - Almacenamiento offline

#### Backend (repositorio separado)
- **Tecnología**: Node.js, Express, JWT
- **Hosting**: Render
- **Funciones principales**:
  - API REST
  - Generación de hash SHA-256
  - Envío de emails con comprobantes
  - Gestión de usuarios y permisos

#### Base de Datos
- **Tecnología**: PostgreSQL 15
- **Hosting**: Supabase
- **Características**:
  - Backups automáticos
  - Replicación
  - Retención mínima 5 años

## 2. Cumplimiento de Requisitos DT

### 2.1 Identificación de Trabajadores

✅ **Implementado**: Validación de RUT chileno con algoritmo módulo 11

```javascript
// src/utils/rutValidator.js
export const validarRut = (rut) => {
  // Implementación del algoritmo módulo 11
  // Valida formato y dígito verificador
};
```

✅ **Múltiples métodos de autenticación**:
- RUT + Contraseña (modificable por el trabajador)
- Posibilidad de agregar: biometría, tarjeta, código PIN

### 2.2 Registro de Marcaciones

Cada marcación registra automáticamente:

✅ **Fecha completa**: formato dd/mm/aa  
✅ **Hora completa**: formato hh:mm:ss  
✅ **Nombre del trabajador**: nombres + apellidos  
✅ **RUT del trabajador**: con formato chileno  
✅ **Razón social del empleador**  
✅ **RUT del empleador**  
✅ **Ubicación**: establecimiento, faena, comuna/región  
✅ **Hash de verificación**: SHA-256 automático  

```javascript
// Ejemplo de marcación registrada
{
  "id": 12345,
  "trabajador_rut": "12.345.678-9",
  "trabajador_nombre": "Juan Carlos González López",
  "empleador_rut": "76.123.456-7",
  "empleador_nombre": "Empresa Demo SpA",
  "tipo_marcacion": "entrada",
  "timestamp": "2025-12-17T18:30:45.123Z",
  "fecha": "17/12/25",
  "hora": "18:30:45",
  "ubicacion": "Casa Matriz, Santiago, Región Metropolitana",
  "hash": "a3f5d9e2b8c1f4e7d6a9b2c5f8e1d4a7b0c3e6f9d2a5b8c1f4e7d0a3b6c9"
}
```

### 2.3 Función Hash de Verificación

✅ **Algoritmo**: SHA-256 (estándar criptográfico)  
✅ **Generación**: Automática en el backend por cada marcación  
✅ **Verificación**: Pública y gratuita mediante interfaz web  

```javascript
// Backend genera hash con todos los datos de la marcación
const datos = `${rut}${nombre}${fecha}${hora}${tipo}${empleador}`;
const hash = crypto.createHash('sha256').update(datos).digest('hex');
```

### 2.4 Comprobantes de Marcación

✅ **Entrega automática**: Inmediata después de cada marcación  
✅ **Medio de envío**: Email personal del trabajador  
✅ **Formato**: HTML imprimible con PDF adjunto  
✅ **Contenido obligatorio**:
- Fecha y hora completa
- Nombre y RUT del trabajador
- Tipo de marcación
- Razón social y RUT del empleador
- Código hash de verificación
- Indicación de régimen especial (si aplica)

### 2.5 Transmisión y Almacenamiento

✅ **Transmisión en línea**: Todas las marcaciones se envían inmediatamente a la BD central  
✅ **Fallback offline**: Si no hay conexión, se almacenan localmente y se sincronizan automáticamente  
✅ **Timestamp**: Cada marcación incluye timestamp completo  

```javascript
// src/utils/offlineStorage.js
export const guardarMarcacionPendiente = (marcacion) => {
  // Almacena en LocalStorage si no hay conexión
  // Se sincroniza automáticamente al recuperar señal
};
```

### 2.6 Seguridad y Veracidad

✅ **No hay versiones de prueba**: Sistema completo desde el inicio  
✅ **Hash estándar**: SHA-256  
✅ **Respaldo automático**: Diario en Supabase  
✅ **Recuperación**: Plan de disaster recovery documentado  
✅ **Email único**: Validación en registro, un email por trabajador  

## 3. Interfaces de Usuario

### 3.1 Interfaz del Trabajador

**Funcionalidades**:
- Login con RUT y contraseña
- Registro de marcaciones (entrada/salida/descanso)
- Visualización de comprobante digital
- Historial de marcaciones personales
- Modificación de contraseña

**Características técnicas**:
- Responsive móvil-first
- Botones grandes para uso en terreno
- Funcionamiento offline
- PWA instalable

### 3.2 Interfaz del Empleador

**Funcionalidades**:
- Dashboard con estadísticas
- Gestión de trabajadores (alta/baja/edición)
- Visualización de marcaciones en tiempo real
- Configuración de establecimientos
- Exportación de reportes
- Gestión de horarios y turnos

### 3.3 Interfaz del Fiscalizador DT

**Funcionalidades**:
- Consulta de marcaciones por RUT/período
- Verificación de integridad con hash
- Visualización de historial completo
- Exportación de datos para auditoría
- Acceso de solo lectura

### 3.4 Verificación Pública

**Funcionalidades**:
- Ingreso de código hash
- Verificación de autenticidad
- Visualización de datos de la marcación
- Acceso sin autenticación

## 4. Procedimientos de Respaldo

### 4.1 Base de Datos

**Frecuencia**: Diario (automático en Supabase)  
**Retención**: Mínimo 5 años  
**Tipo**: Completo (full backup)  
**Almacenamiento**: Distribuido geográficamente  

### 4.2 Código Fuente

**Sistema**: Git + GitHub  
**Ramas**:
- `main`: Producción
- `develop`: Desarrollo
- `certificacion`: Para presentación a DT

### 4.3 Plan de Recuperación

**RTO** (Recovery Time Objective): < 4 horas  
**RPO** (Recovery Point Objective): < 24 horas  

**Procedimiento**:
1. Detección de incidente
2. Evaluación de impacto
3. Restauración desde backup más reciente
4. Validación de integridad
5. Vuelta a operación

## 5. Idioma y Documentación

✅ **Idioma**: Español en todas las interfaces  
✅ **Manuales**:
- Manual de usuario (trabajador)
- Manual de usuario (empleador)
- Manual técnico de instalación
- Manual de seguridad
- Manual de configuración

✅ **Documentación técnica**:
- README.md completo
- Comentarios en código
- Diagramas de arquitectura
- API documentation
- Esta documentación para DT

## 6. Plataforma Web Tripartita

El sistema proporciona acceso web diferenciado según rol:

### Trabajador
- URL: `/trabajador/marcaciones`
- Acceso: Autenticación con RUT y contraseña
- Permisos: Registro y visualización de sus propias marcaciones

### Empleador
- URL: `/empleador/dashboard`
- Acceso: Autenticación con RUT y contraseña
- Permisos: Gestión completa de trabajadores y marcaciones

### Fiscalizador DT
- URL: `/fiscalizador/consultas`
- Acceso: Credenciales especiales proporcionadas por la DT
- Permisos: Solo lectura, acceso a todos los datos

### Verificación Pública
- URL: `/verificar`
- Acceso: Sin autenticación
- Funcionalidad: Verificación de hash de marcaciones

## 7. Disponibilidad y Retención

✅ **Disponibilidad**: 99.9% garantizada por Netlify y Render  
✅ **Retención de datos**: Mínimo 5 años  
✅ **Acceso para fiscalización**: Siempre disponible  
✅ **Exportación**: Formatos estándar (CSV, Excel, PDF)  

## 8. Hardware de Identificación

### 8.1 Enrolamiento

**Hardware**: Teléfono móvil del trabajador  
**Proceso**:
1. Trabajador accede desde su móvil
2. Completa formulario con datos personales
3. Proporciona RUT (validado con módulo 11)
4. Crea contraseña personal
5. Proporciona email único
6. Acepta términos y condiciones

### 8.2 Marcación

**Hardware**: Mismo teléfono móvil  
**Alternativas futuras**:
- Terminal fijo con lector de tarjetas
- Lector biométrico
- Tablet en recepción

**Métodos de identificación actuales**:
- RUT + Contraseña

**Métodos planificados**:
- Código PIN numérico
- Reconocimiento facial
- Huella digital
- Tarjeta RFID

## 9. Contacto y Soporte Técnico

**Desarrollador**: [Nombre del equipo/empresa]  
**Email**: soporte@ejemplo.cl  
**Teléfono**: +56 9 XXXX XXXX  
**Sitio web**: https://asistencia.ejemplo.cl  

---

**Fecha de elaboración**: 17 de diciembre de 2025  
**Versión del sistema**: 1.0.0  
**Estado**: Listo para certificación DT
