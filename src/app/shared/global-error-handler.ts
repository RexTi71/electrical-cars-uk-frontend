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
        toastService.error(error.error.reason);
      }
      return throwError(() => error);
    }),
  );
}
