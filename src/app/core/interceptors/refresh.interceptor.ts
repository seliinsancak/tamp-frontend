import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { catchError, switchMap, throwError } from 'rxjs';

export const refreshInterceptor: HttpInterceptorFn = (req, next) => {

  const auth = inject(AuthService);

  return next(req).pipe(
    catchError(err => {

      if (err.status === 401) {
        return auth.refresh().pipe(
          switchMap((res: any) => {
            auth.saveTokens(res);
            return next(req);
          })
        );
      }

      return throwError(() => err);
    })
  );
};