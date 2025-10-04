import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
})
export class RegistroPage {
  nombre: string = '';
  email: string = '';
  password: string = '';
  rol: string = 'cliente';

  constructor(private authService: AuthService) {}

  onRegister() {
    this.authService.register({
      nombre: this.nombre,
      email: this.email,
      password: this.password,
      rol: this.rol
    }).subscribe({
      next: (res) => {
        console.log('Registro exitoso:', res);
        alert('Usuario registrado!');
      },
      error: (err) => {
        console.error(err);
        alert('Error en registro');
      }
    });
  }
}
