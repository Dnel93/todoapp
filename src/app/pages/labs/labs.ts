import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-labs',
  imports: [CommonModule],
  templateUrl: './labs.html',
  styleUrl: './labs.css',
})
export class Labs {
  welcome = 'Bienvenido a mi primera aplicación con Angular';

  tasks = [
    'Instalar el Angular CLI',
    'Crear proyecto',
    'Crear componentes',
    'Crear servicios'
  ];

  name = 'Daniel';
  edad = 25;
  disabled = true;
  img = 'https://www.w3schools.com/howto/img_avatar.png';

  person = {
    name: 'Daniel',
    age: 25,
    avatar: 'https://www.w3schools.com/howto/img_avatar.png'
  }
}
