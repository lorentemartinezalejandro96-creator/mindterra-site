# 🧠 MindTerra - Interfaz Web Ficticia

Interfaz profesional para **MindTerra**, una empresa de servicios online de psicología, coaching personal, nutrición y mindfulness.

## 📁 Estructura del Proyecto

```
mindterra-site/
├── index.html              # Página de inicio
├── services.html           # Servicios
├── pricing.html            # Tarifas
├── about.html              # Sobre nosotros
├── contact.html            # Contacto
├── assets/
│   ├── css/
│   │   └── styles.css      # Estilos responsivos (verde, marrón, neutro)
│   ├── js/
│   │   └── script.js       # Interactividad (menú móvil, validación)
│   └── img/
│       └── mindterra-logo.png  # Logo de la empresa
└── README.md               # Este archivo
```

## 🎨 Diseño

- **Paleta de colores**: Verdes, marrones y neutros que transmiten calma
- **Tipografía**: Limpia y moderna (Segoe UI, Roboto)
- **Responsivo**: Totalmente adaptado a móviles, tablets y desktop
- **Accesibilidad**: Navegación clara y controles accesibles

## 🚀 Cómo usar

### Opción 1: Abrir directamente (sin servidor)
1. Navega a `C:\Users\AlexAccount\Desktop\mindterra-site`
2. Haz doble clic en `index.html` para abrirlo en tu navegador

### Opción 2: Con servidor local (Python 3)

```powershell
cd "C:\Users\AlexAccount\Desktop\mindterra-site"
python -m http.server 8000
```

Luego abre en tu navegador: **http://localhost:8000**

### Opción 3: Con Node.js (http-server)

```powershell
# Instalar globalmente (si no lo tienes)
npm install -g http-server

# Ejecutar desde la carpeta del proyecto
cd "C:\Users\AlexAccount\Desktop\mindterra-site"
http-server
```

## 📄 Páginas disponibles

| Página | Descripción |
|--------|-------------|
| **Inicio** | Hero section, servicios destacados, modo híbrido y CTA |
| **Servicios** | Descripción detallada de todos los servicios |
| **Precios** | Tabla de precios con planes y preguntas frecuentes |
| **Nosotros** | Misión, visión, valores y equipo de MindTerra |
| **Contacto** | Formulario de contacto y información de ubicación |

## ⚙️ Características Interactivas

✅ **Menú responsivo** - Se adapta a dispositivos móviles  
✅ **Validación de formulario** - Validación básica sin servidor  
✅ **Smooth scroll** - Navegación suave  
✅ **Animaciones al scroll** - Efecto de aparición en cards  
✅ **Hover effects** - Interactividad visual en botones y cards  

## 📋 Contenido de la Empresa

### Servicios
- Psicología online y presencial
- Coaching personal y profesional
- Asesoramiento nutricional
- Mindfulness y talleres de bienestar
- Programas para empresas

### Ubicación
- **Sede**: Valencia, España
- **Modalidades**: Online (videollamada) y Presencial

### Planes de Precios
- **Gratuito**: 0€ - Contenidos básicos
- **Premium**: 30€/mes - 2-3 sesiones/mes
- **Sesión online**: 25€/30 min
- **Sesión presencial**: 40€/hora
- **Planes empresariales**: Desde 100€/mes

## 🔐 Datos de Contacto (Ficticios)

- **Email**: info@mindterra.com
- **Teléfono**: +34 600 000 000
- **Horario**: Lunes-Viernes 9:00-20:00 | Sábado 10:00-14:00

## 📝 Notas

- ✏️ Todo el contenido es **100% ficticio** y puede ser editado fácilmente
- 🔒 El formulario de contacto es una simulación (no envía datos reales)
- 🎨 Los colores y estilos se pueden personalizar en `assets/css/styles.css`
- 📱 Prueba la responsividad redimensionando el navegador o en DevTools

## 🛠️ Personalización

### Cambiar colores principales
Edita las variables CSS en `assets/css/styles.css`:

```css
:root {
  --primary-green: #2d5016;      /* Verde principal */
  --accent-green: #6b9e3e;       /* Verde acento */
  --brown: #8b7355;              /* Marrón */
  /* ... más variables */
}
```

### Cambiar logo
Reemplaza `assets/img/mindterra-logo.png` con tu propia imagen PNG.

### Modificar contenido
Todos los archivos HTML están bien estructurados y son fáciles de editar.

## 📚 Tecnologías usadas

- HTML5
- CSS3 (Grid, Flexbox, Variables CSS)
- JavaScript vanilla (ES6+)
- Responsive Design
- Accesibilidad WCAG

---

**Proyecto de simulación de empresa | 2025**
