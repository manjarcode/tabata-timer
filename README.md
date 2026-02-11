# Tabata Timer ⏱️

Una aplicación web sencilla para entrenamientos Tabata con intervalos de alta intensidad.

## 🚀 Características

- ⏱️ Timer configurable para entrenamientos Tabata
- 🎨 Interfaz intuitiva con indicadores visuales
- 💾 Configuración guardada automáticamente en localStorage
- 🔔 Sonidos de notificación para cambios de fase
- 📱 Diseño responsive (móvil y escritorio)
- 🌙 Soporte para modo oscuro

## 🛠️ Stack Tecnológico

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React Hooks**

## 🏃 Desarrollo Local

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build

# Iniciar servidor de producción
npm start
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📦 Deploy en Vercel

La forma más fácil de desplegar esta aplicación es usar [Vercel](https://vercel.com):

1. Haz push de tu código a GitHub
2. Importa tu repositorio en Vercel
3. ¡Listo! Vercel detectará automáticamente Next.js y lo desplegará

## ⚙️ Configuración del Timer

- **Tiempo de preparación**: Cuenta regresiva inicial antes de empezar
- **Tiempo de trabajo**: Duración de cada intervalo de trabajo
- **Tiempo de descanso**: Duración de cada intervalo de descanso
- **Número de rondas**: Cuántas veces repetir trabajo + descanso
- **Número de ciclos**: Cuántas veces repetir todas las rondas

## 📝 Licencia

MIT
