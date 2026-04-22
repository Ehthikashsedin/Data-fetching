import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Loading } from '../../services/loading/loading';
import { finalize, catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const loading = inject(Loading);
  
  loading.show();

  return next(req).pipe(
    finalize(() => loading.hide()),
    catchError((error: HttpErrorResponse) => {
      alert(`HTTP Error: ${error.message}`);
      return throwError(() => error);
    })
  );
};
