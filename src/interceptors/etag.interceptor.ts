import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Response } from 'express';
import * as crypto from 'crypto';

@Injectable()
export class EtagInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map(data => {
        const response = context.switchToHttp().getResponse<Response>();
        const etag = this.generateEtag(data);
        
        response.setHeader('ETag', etag);
        
        const requestEtag = context.switchToHttp().getRequest().headers['if-none-match'];
        if (requestEtag === etag) {
          response.status(304);
          return null;
        }
        
        return data;
      }),
    );
  }

  private generateEtag(data: any): string {
    const hash = crypto
      .createHash('sha256')
      .update(JSON.stringify(data))
      .digest('hex');
    return `"${hash}"`;
  }
}