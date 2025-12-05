# Descripción del Proyecto
Mi proyecto es una aplicación sencilla desarrollada con React que permite gestionar la asistencia de un grupo de estudiantes.
Cada estudiante puede marcarse como Presente, Ausente o Tarde, y la interfaz muestra estadísticas en tiempo real.

Este proyecto forma parte de una práctica de clase y demuestra el uso de componentes, props, estado con useState, renderizado dinámico y estilos con Tailwind CSS.


## Cómo ejecutar la aplicación

1. Clonar el repositorio
    git clone <URL-DE-TU-REPOSITORIO>
    cd nombre-del-proyecto

2. Instalar dependencias
    Asegúrate de tener Node.js instalado.
    Luego ejecuta:
    npm install

 3. Iniciar la aplicación
        npm run dev



## Dependencias principales

- **React**: Librería principal para construir la interfaz  
- **React DOM**: Renderizado en el navegador  
- **Vite**: Herramienta de desarrollo rápida  
- **Tailwind CSS**: Framework de utilidades CSS para estilos  


## Características implementadas

### Listado de estudiantes
Los datos se cargan desde un archivo local y se renderiza una tarjeta por cada estudiante.

### Gestión de asistencia
Cada estudiante puede marcarse como:

- **Present**
- **Absent**
- **Late**

Los botones cambian de color según el estado seleccionado.

### Estadísticas en tiempo real

Se muestran 4 tarjetas que indican:

- Total de estudiantes
- Presentes
- Ausentes
- Tarde

Estas estadísticas se actualizan automáticamente cuando cambia el estado de algún estudiante.

 ### Barra de búsqueda (UI)
Un componente visual de búsqueda preparado para futuras mejoras.

### Componentes reutilizables
- StudentCard  
- AssistanceCard  
- SearchBar  
- Header