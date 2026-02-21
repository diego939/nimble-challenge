# Nimble Challenge - Job Application Platform

Aplicación web desarrollada en React + Vite + TypeScript para aplicar a posiciones laborales a través de una API REST.

## 🚀 Tecnologías utilizadas

- **React 19** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Framework de estilos
- **Fetch API** - Consumo de API REST

## 📁 Estructura del proyecto

```
nimble-challenge/
├── src/
│   ├── components/
│   │   └── JobList.tsx          # Componente que lista las posiciones y maneja aplicaciones
│   ├── services/
│   │   └── api.ts               # Servicios para consumir la API REST
│   ├── types/
│   │   └── index.ts             # Definiciones de tipos TypeScript
│   ├── App.tsx                  # Componente principal
│   ├── main.tsx                 # Punto de entrada
│   └── index.css                # Estilos globales (Tailwind)
├── .env                         # Variables de entorno
├── tailwind.config.js           # Configuración de Tailwind CSS
├── postcss.config.js            # Configuración de PostCSS
└── package.json
```

## 🔧 Configuración

### Variables de entorno

El proyecto utiliza un archivo `.env` para almacenar la URL base de la API:

```env
VITE_BASE_URL=https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net
```

**Nota:** Las variables de entorno en Vite deben tener el prefijo `VITE_` para ser accesibles en el cliente.

## 📦 Instalación

1. Clona el repositorio:
```bash
git clone <tu-repo-url>
cd nimble-challenge
```

2. Instala las dependencias:
```bash
npm install
```

3. Crea el archivo `.env` en la raíz del proyecto con la variable `VITE_BASE_URL` (ver sección de Variables de entorno).

4. Inicia el servidor de desarrollo:
```bash
npm run dev
```

## 🏗️ Arquitectura de la aplicación

### Componentes

#### `App.tsx`
Componente principal que:
- Obtiene los datos del candidato usando el email configurado
- Obtiene la lista de posiciones disponibles
- Maneja estados de carga y error
- Renderiza el componente `JobList`

#### `JobList.tsx`
Componente que muestra la lista de posiciones y permite aplicar a cada una:
- Renderiza cada posición con su título
- Proporciona un input para ingresar la URL del repositorio de GitHub
- Valida que la URL sea de GitHub antes de enviar
- Maneja el estado de envío (loading, success, error) por cada posición
- Muestra feedback visual al usuario

### Servicios

#### `api.ts`
Contiene las funciones para interactuar con la API:

- **`getCandidateByEmail(email)`**: Obtiene los datos del candidato
  - Endpoint: `GET /api/candidate/get-by-email?email={email}`
  
- **`getJobs()`**: Obtiene la lista de posiciones disponibles
  - Endpoint: `GET /api/jobs/get-list`
  
- **`applyToJob(body)`**: Envía la aplicación a una posición
  - Endpoint: `POST /api/candidate/apply-to-job`
  - Body: `{ uuid, jobId, candidateId, repoUrl }`

Todas las funciones incluyen manejo de errores detallado.

### Tipos

#### `types/index.ts`
Define las interfaces TypeScript:
- `Candidate`: Datos del candidato
- `Job`: Información de una posición
- `ApplyBody`: Estructura del body para aplicar a un job

## 🎯 Funcionalidades

- ✅ Carga automática de datos del candidato y posiciones
- ✅ Listado de posiciones disponibles
- ✅ Input individual para URL de repositorio por cada posición
- ✅ Validación de URLs de GitHub
- ✅ Envío de aplicaciones mediante POST a la API
- ✅ Manejo de estados de carga
- ✅ Manejo de errores con mensajes descriptivos
- ✅ Feedback visual de éxito/error
- ✅ Prevención de envíos duplicados
- ✅ UI moderna y responsive con Tailwind CSS

## 🎨 Características de UI/UX

- Diseño limpio y profesional
- Animaciones suaves de transición
- Spinner de carga animado
- Validación en tiempo real
- Estados visuales claros (normal, loading, success, error)
- Responsive design
- Accesibilidad (estados disabled, focus states)

## 📝 Scripts disponibles

```bash
npm run dev      # Inicia el servidor de desarrollo
npm run build    # Construye la aplicación para producción
npm run preview  # Previsualiza el build de producción
npm run lint     # Ejecuta el linter
```

## 🔐 Seguridad

- El archivo `.env` está incluido en `.gitignore` para evitar exponer datos sensibles
- Las URLs se validan antes de enviar
- Manejo seguro de errores sin exponer información sensible al usuario

## 📋 Requisitos del Challenge

- [x] Usar React
- [x] Obtener datos del candidato por email
- [x] Obtener lista de posiciones de la API
- [x] Mostrar listado de posiciones
- [x] Input para URL de repositorio por cada posición
- [x] Botón Submit por cada posición
- [x] POST con body correcto (uuid, jobId, candidateId, repoUrl)
- [x] Manejo de estados de carga
- [x] Manejo de errores en la UI

## 👨‍💻 Autor

Diego David Almiron - diegodavidalmiron17@gmail.com
