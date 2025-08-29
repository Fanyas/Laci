import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class RequestTimingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const startTime = Date.now();
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();
    const requestUrl = request.url;

    return next.handle().pipe(
      map(data => {
        const endTime = Date.now();
        const elapsedTime = endTime - startTime;
        
        console.log(`[${requestUrl}] Время выполнения: ${elapsedTime}ms`);
        response.header('X-Elapsed-Time', `${elapsedTime}`);
        
        if (data && typeof data === 'object') {
          return { ...data, elapsedTime };
        }
      }),
    );
  }
}