import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  // Variable TypeScript con interpolación {{ }} en el template
  titulo: string = 'Mi Lista de Productos';
  descripcion: string = 'Aplicación SPA desarrollada con Angular y Bootstrap';
  autor: string = 'Proyecto Angular - Curso Full Stack';
}
