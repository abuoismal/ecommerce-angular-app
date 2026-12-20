import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { ilogin, Iregister } from '../apiroot/Interface/http';
import { storageGet, storageRemove, storageSet } from './browser-storage';

interface DemoUser {
  _id: string;
  name: string;
  email: string;
  // Demo-only obfuscation hash, NOT production password storage.
  passwordHash: string;
}

const USERS_KEY = 'demoUsers';
const DEMO_ACCOUNT = {
  _id: 'demo-user',
  name: 'Demo Shopper',
  email: 'demo@shop.local',
  password: 'demo1234',
};

function demoHash(value: string): string {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash.toString(16);
}

function readUsers(): DemoUser[] {
  try {
    return JSON.parse(storageGet(USERS_KEY) ?? '[]') as DemoUser[];
  } catch {
    return [];
  }
}

function authError(message: string): Observable<never> {
  // Shape matches what the login/register components read: error.error.error
  return throwError(() => ({ error: { error: message } }));
}

/**
 * Local demo authentication so the shop is usable from a clean clone.
 * This is NOT production auth: users live only in this browser's localStorage.
 * Demo account: demo@shop.local / demo1234
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  register(registerData: Iregister): Observable<{ _id: string; name: string }> {
    const email = registerData.email.trim().toLowerCase();
    const users = readUsers();
    if (email === DEMO_ACCOUNT.email || users.some((user) => user.email === email)) {
      return authError('This email is already registered. Please log in.');
    }
    const user: DemoUser = {
      _id: `demo-${Date.now()}`,
      name: registerData.name,
      email,
      passwordHash: demoHash(registerData.password),
    };
    storageSet(USERS_KEY, JSON.stringify([...users, user]));
    return of({ _id: user._id, name: user.name });
  }

  login(loginuser: ilogin): Observable<{ _id: string; name: string }> {
    const email = loginuser.email.trim().toLowerCase();
    if (email === DEMO_ACCOUNT.email && loginuser.password === DEMO_ACCOUNT.password) {
      return of({ _id: DEMO_ACCOUNT._id, name: DEMO_ACCOUNT.name });
    }
    const user = readUsers().find(
      (candidate) =>
        candidate.email === email &&
        candidate.passwordHash === demoHash(loginuser.password)
    );
    return user
      ? of({ _id: user._id, name: user.name })
      : authError('Invalid email or password. Use the demo account from the README or register first.');
  }

  authorized(): boolean {
    return storageGet('token') != null;
  }

  logout(): Observable<{ message: string }> {
    storageRemove('token');
    storageRemove('username');
    return of({ message: 'Logged out' });
  }

  isAuthenticated(): boolean {
    return this.authorized();
  }
}
