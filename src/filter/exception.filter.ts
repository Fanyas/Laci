import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { Response, Request } from 'express';
import { Prisma } from '@prisma/client';
import { GqlArgumentsHost, GqlContextType } from '@nestjs/graphql';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    if (host.getType<any>() === 'http') {
      const ctx = host.switchToHttp();
      const response = ctx.getResponse<Response>();
      const request = ctx.getRequest<Request>();

      let status = HttpStatus.INTERNAL_SERVER_ERROR;
      let message = 'Internal server error';

      if(exception instanceof HttpException){
        status = exception.getStatus();
        const res = exception.getResponse();
        message = typeof res === 'string' ? res : (res as any).message;
      }

      if(exception instanceof Prisma.PrismaClientKnownRequestError){
        status = HttpStatus.BAD_REQUEST;
        message = `Database error (Prisma): ${exception.code}`;
      }

      response
        .status(status)
        .json({
          statusCode: status,
          timestamp: new Date().toISOString(),
          path: request.url,
          message,
        });
    } else if (host.getType<GqlContextType>() === 'graphql') {
      let message = 'Internal server error';
      let code = 'INTERNAL_SERVER_ERROR';

      if (exception instanceof HttpException) {
        message = exception.message;
        code = `HTTP_${exception.getStatus()}`;
      }

      if (exception instanceof Prisma.PrismaClientKnownRequestError) {
        message = `Database error (Prisma): ${exception.code}`;
        code = 'DATABASE_ERROR';
      }

      return new Error(message);
    }
  }
}