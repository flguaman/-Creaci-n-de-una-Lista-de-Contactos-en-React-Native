
# Mis Panas - Mis Contactos

## Tarea: Creación de una Lista de Contactos

Objetivo

Desarrollar una pequeña aplicación/funcionalidad en React Native llamada "Mis Panas - Mis Contactos" que muestre y gestione una lista de contactos usando props y estado (simulación de base de datos).

Resultados de aprendizaje

- Programar una pantalla que maneje estado con `useState`.
- Usar componentes y props para separar responsabilidades.
- Mostrar listas eficientes con `FlatList`.
- Simular la adición de datos (como si vinieran de una base de datos).

Descripción breve

La app "Mis Panas - Mis Contactos" se centra en gestionar contactos: la pantalla principal muestra la lista de contactos (componente `ContactList`) y cada fila es un `ContactItem`. Hay un botón "Agregar" que inserta un contacto estático en la lista.

Funciones adicionales implementadas:

## Mis Panas - Mis Contactos

Pequeña app de ejemplo (Expo + React Native) para gestionar una lista de contactos. Ideal para prácticas y para aprender a usar `useState`, `FlatList`, y componentes reutilizables.

Características principales

- Lista de contactos (componente `ContactList`).
- Item de contacto con acciones: llamar (simulado), editar, marcar favorito y borrar con confirmación (`ContactItem`).
- Búsqueda por nombre y filtrado por favoritos.
- Añadir y editar contactos mediante un modal.

Instalación y ejecución

1. Instala dependencias:

```powershell
npm install
```

2. Inicia la app con Expo:

```powershell
npm start
# o
expo start
```

3. Abre en un emulador o en tu dispositivo usando la app Expo Go.

Estructura relevante

- `App.js` — punto de entrada; renderiza la pantalla principal.
- `src/components/ContactList.js` — contiene la lista en estado y la lógica (buscar, agregar, editar, eliminar, filtrar).
- `src/components/ContactItem.js` — fila de contacto (presentación y acciones).

Galería de capturas

Las imágenes a continuación están en la carpeta `capturas/` del repositorio. Se muestran con sus rutas relativas para que se vean directamente en GitHub/README.

<!-- Gallery start -->

![IMG-20251007-WA0002](capturas/IMG-20251007-WA0002.jpg)

![IMG-20251007-WA0003](capturas/IMG-20251007-WA0003.jpg)

![IMG-20251007-WA0004](capturas/IMG-20251007-WA0004.jpg)

![IMG-20251007-WA0005](capturas/IMG-20251007-WA0005.jpg)

![IMG-20251007-WA0006](capturas/IMG-20251007-WA0006.jpg)

![IMG-20251007-WA0007](capturas/IMG-20251007-WA0007.jpg)

![ooo](capturas/ooo.jpg)

![oooo](capturas/oooo.jpg)

![Screenshot_1](capturas/Screenshot_1.png)

![Screenshot_2](capturas/Screenshot_2.png)

![Screenshot_3](capturas/Screenshot_3.png)

![Screenshot_4](capturas/Screenshot_4.png)

![Screenshot_5](capturas/Screenshot_5.png)

![Screenshot_6](capturas/Screenshot_6.png)

![Screenshot_7](capturas/Screenshot_7.png)

![Screenshot_8](capturas/Screenshot_8.png)

![Screenshot_9](capturas/Screenshot_9.png)

<!-- Gallery end -->

Notas de uso

- Para añadir un contacto pulsa "Agregar" y completa el modal. Si dejas campos vacíos se usarán valores por defecto.
- Mantén pulsado un item para simular una llamada.
- Usa el botón de estrella para marcar favorito y el filtro "Solo Favoritos" para ver solo favoritos.
- Edita un contacto con el icono de lápiz.
- Al eliminar se pide confirmación.

Mejoras posibles

- Persistencia con AsyncStorage para que los contactos se mantengan entre sesiones.
- Validación del teléfono y mejora del formulario (más campos, fotos de avatar).
- Integración con servicios de contactos del sistema (p. ej. mediante permisos nativos).







