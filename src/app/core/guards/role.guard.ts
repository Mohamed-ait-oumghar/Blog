import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { KeycloakService } from '../services/keycloak.service';

export const roleGuard: CanActivateFn = async (route, state) => {

  const keycloak = inject(KeycloakService);
  const router = inject(Router);

  if (!keycloak.isAuthenticated()) {
    await keycloak.login();
    return false;
  }

  const requiredRoles: string[] = route.data['roles'] ?? [];

  const hasRequiredRole = requiredRoles.some(
    role => keycloak.hasRole(role)
  );

  if (hasRequiredRole) {
    return true;
  }

  return router.createUrlTree(['/access-denied']);
};

/*The role guard checks whether an authenticated user has the required role. 
This implementation allows access when the user has at least one of the required roles.*/