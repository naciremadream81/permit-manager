import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';
import { ValidationPipe } from '@nestjs/common';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { Request, Response, NextFunction } from 'express';

// Extend Express Request interface to include io property
declare global {
  namespace Express {
    interface Request {
      io: Server;
    }
  }
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.use(cookieParser());
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  const httpServer = createServer(app.getHttpAdapter().getInstance());
  const io = new Server(httpServer, { path: '/socket.io', cors: { origin: true, credentials: true }});
  
  // Add io to request object with proper typing
  app.use((req: Request, _res: Response, next: NextFunction) => { 
    req.io = io; 
    next(); 
  });

  const port = Number(process.env.PORT || 8080);
  await app.init();
  httpServer.listen(port, () => console.log(`API listening on :${port}`));
}
bootstrap();
