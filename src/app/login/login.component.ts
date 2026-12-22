import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  phone = '';
  password = '';
  error = signal('');

  submit() {
    this.auth.login(this.phone, this.password).subscribe({
      next: u => this.router.navigate([u.role === 'ADMIN' ? '/admin' : '/me']),
      error: () => this.error.set('Invalid mobile number or password'),
    });
  }
}