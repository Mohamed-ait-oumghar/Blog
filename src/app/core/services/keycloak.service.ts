import { Injectable } from '@angular/core';
import Keycloak from 'keycloak-js';

@Injectable({
  providedIn: 'root',
})
export class KeycloakService {

  private readonly keycloak = new Keycloak({

    url: 'http://localhost:8180',
    realm: 'spring-boot-realm',
    clientId: 'angular-client',
    
  });

  //Initialize the Keycloak adapter
  async init(): Promise<boolean> {
    return this.keycloak.init({
      onLoad: 'check-sso', //check-sso vs login-required
      pkceMethod: 'S256',
      checkLoginIframe: false,
    });
  }

  //Redirect to Keycloak login page
  login(): Promise<void> {
    return this.keycloak.login();
  }

  //Terminate the Keycloak session
  logout(): Promise<void> {
    return this.keycloak.logout({
      redirectUri: window.location.origin,
    });
  }

  //Redirect to registration page
  register(): Promise<void> {
    return this.keycloak.register();
  }

  //Check authentication status
  isAuthenticated(): boolean {
    return this.keycloak.authenticated ?? false;
  }

  //Retrieve the access token
  getToken(): string | undefined {
    return this.keycloak.token;
  }

  //Retrieve the username
  getUsername(): string {
    return this.keycloak.tokenParsed?.['preferred_username'] ?? '';
  }

  //Retrieve the unique user ID
  getUserId(): string {
    return this.keycloak.subject ?? '';
  }

  //Retrieve realm roles
  getRoles(): string[] {
    return this.keycloak.realmAccess?.roles ?? [];
  }

  //Check a specific role
  hasRole(role: string): boolean {
    return this.keycloak.hasRealmRole(role);
  }

  //	Refresh a token when necessary
  async refreshToken(): Promise<string | undefined> {
    await this.keycloak.updateToken(30);
    return this.keycloak.token;
  }
  
}

/*Security best practice: Keycloak JS keeps tokens in memory.
 Avoid manually storing access tokens or refresh tokens in localStorage. */
