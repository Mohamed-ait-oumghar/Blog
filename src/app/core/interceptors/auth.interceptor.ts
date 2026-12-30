import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';

import { from, switchMap, catchError, throwError } from 'rxjs';

import { KeycloakService } from '../services/keycloak.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const keycloak = inject(KeycloakService);

  const apiUrl = 'http://localhost:8080/api/';

  // Only attach tokens to our Spring Boot API
  if (!req.url.startsWith(apiUrl)) {
    return next(req);
  }

  if (!keycloak.isAuthenticated()) {
    return next(req);
  }

  return from(keycloak.refreshToken()).pipe(

    catchError(error => {
      return throwError(() => error);
    }),

    switchMap(token => {

      if (!token) {
        return throwError(
          () => new Error('Access token unavailable')
        );
      }

      const authRequest = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });

      return next(authRequest);
    })

  );
};

/*Without an interceptor, you would need to manually 
attach the JWT token to every HTTP request.*/