import {HttpErrorResponse, HttpEvent, HttpHandlerFn, HttpRequest} from '@angular/common/http';
import {catchError, Observable, throwError} from 'rxjs';
import {inject} from '@angular/core';
import {ToastService} from './toast/toast-service';

export function globalErrorHandler(
  req: HttpRequest<any>,
  next: HttpHandlerFn,
): Observable<HttpEvent<any>>{
  const toastService = inject(ToastService);
  return next(req).pipe(
    catchError((error) => {
      if(error instanceof HttpErrorResponse){
        const message =
          error.status === 0
            ? 'Cannot reach the server. Check your connection.'
            : error.error?.reason ?? 'Unexpected server error.';
        toastService.error(message);
      }
      return throwError(() => error);
    }),
  );
}
