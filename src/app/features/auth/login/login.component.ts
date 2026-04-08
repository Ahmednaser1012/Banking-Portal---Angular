import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { AuthService } from '@core/services/auth.service';
import { emailValidator } from '@core/validators/email.validator';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    CardModule,
    InputTextModule,
    PasswordModule,
    ButtonModule,
    MessageModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

   isAuthenticated = this.auth.isAuthenticated;

  loginError = '';

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, emailValidator]),
    password: new FormControl('', [Validators.required])
  });

  get email() { return this.loginForm.get('email'); }
  get password() { return this.loginForm.get('password'); }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { email, password } = this.loginForm.value;
    const success = this.auth.login(email!, password!);

    if (success) {
      this.router.navigate(['/dashboard']);
    } else {
      this.loginError = 'Invalid email or password.';
    }
  }

  demoLogin(): void {
    this.loginForm.patchValue({
      email: 'admin@bank.com',
      password: 'Admin@123'
    });
    
    setTimeout(() => {
      const success = this.auth.login('admin@bank.com', 'Admin@123');
      if (success) {
        this.router.navigate(['/dashboard']);
      } else {
        this.loginError = ' login failed.';
      }
    }, 300);
  }
}
