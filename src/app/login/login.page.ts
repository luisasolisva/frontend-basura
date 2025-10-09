import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage {
  email: string = '';
  password: string = '';

  constructor(private authService: AuthService) {}

  onLogin() {
    const credentials = {
      email: this.email,
      password: this.password
    };

    this.authService.login(credentials).subscribe({
      next: (res) => {
        console.log('✅ Login exitoso:', res);
        alert('Bienvenido!');
        localStorage.setItem('token', res.token); // guardamos el token
      },
      error: (err) => {
        console.error('❌ Error en login:', err);
        alert('Credenciales incorrectas');
      }
    });
  }
}
