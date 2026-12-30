import { CanActivateFn } from '@angular/router';
import { KeycloakService } from '../services/keycloak.service';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = async (route, state) => {

  const keycloak = inject(KeycloakService);

  if (keycloak.isAuthenticated()) {
    return true;
  }

  await keycloak.login();

  return false;
};
/* If the user is authenticated, the guard returns true.
 Otherwise, the browser redirects to the Keycloak login page.*/