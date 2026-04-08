import { Injectable, signal } from '@angular/core';
import { environment } from '@env/environment';

const AUTH_KEY = 'bp_auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _isAuthenticated = signal(localStorage.getItem(AUTH_KEY) === 'true');
  readonly isAuthenticated = this._isAuthenticated.asReadonly();

  login(email: string, password: string): boolean {
    const isValid =
      email === environment.mockUser.email &&
      password === environment.mockUser.password;

    if (isValid) localStorage.setItem(AUTH_KEY, 'true');
    this._isAuthenticated.set(isValid);
    return isValid;
  }

  logout(): void {
    localStorage.removeItem(AUTH_KEY);
    this._isAuthenticated.set(false);
  }
}
