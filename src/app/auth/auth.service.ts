import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private loggedIn = false;

  private users = [
    { username: 'faizal', password: 'faizal123' },
    { username: 'admin', password: 'admin098' },
    { username: 'devops', password: 'devops123' }
  ];

  login(username: string, password: string): boolean {
    const userExists = this.users.some(
      user => user.username === username && user.password === password
    );

    this.loggedIn = userExists;
    return userExists;
  }

  logout(): void {
    this.loggedIn = false;
  }

  isAuthenticated(): boolean {
    return this.loggedIn;
  }
}
