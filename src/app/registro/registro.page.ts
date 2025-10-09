import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
})
export class RegistroPage {
  nombre: string = '';
  email: string = '';
  password: string = '';
  rol: string = 'cliente'; // valor por defecto

  constructor(private authService: AuthService) {}

  onRegister() {
    const userData = {
      nombre: this.nombre,
      email: this.email,
      password: this.password,
      rol: this.rol
    };

    this.authService.register(userData).subscribe({
      next: (res) => {
        console.log('✅ Registro exitoso:', res);
        alert('Registro exitoso');
      },
      error: (err) => {
        console.error('❌ Error en registro:', err);
        alert('Error de registro');
      }
    });
  }
}
