# Proyecto Angular - SPA con Bootstrap

Aplicación de una sola página (SPA) desarrollada con Angular y Bootstrap para el curso de desarrollo web full-stack.

## Tecnologías utilizadas

- Angular 17
- TypeScript
- Bootstrap 5.3
- angular-cli-ghpages (deploy a GitHub Pages)

## Requisitos cumplidos de la rúbrica

- ✅ Bootstrap instalado como paquete npm (`npm install bootstrap`)
- ✅ Importación de Bootstrap en `src/styles.css` (estilos globales)
- ✅ Componentes con estilos de Bootstrap (navbar, cards, list-group, badges)
- ✅ Sintaxis `{{ }}` para interpolación de variables TypeScript
- ✅ Array de objetos mostrado en pantalla con `*ngFor`
- ✅ Template con `<ul>` y elementos `<li>` con `*ngFor`
- ✅ `@HostBinding` en el componente `ListadoComponent`
- ✅ Formulario con variables de plantilla usando `#`
- ✅ Botón submit que invoca función TypeScript del componente
- ✅ Función `agregarProducto()` que añade al array y actualiza la UI reactivamente

## Instrucciones para correr localmente

```bash
npm install
ng serve
```

Luego abre http://localhost:4200

## Deploy a GitHub Pages

```bash
ng build --base-href /NOMBRE-DE-TU-REPO/
npx angular-cli-ghpages --dir=dist/proyecto-angular
```
