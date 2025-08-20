import { INestApplication, Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() { 
    await this.$connect(); 
  }
  
  async onModuleDestroy() {
    await this.$disconnect();
  }
  
  async enableShutdownHooks(app: INestApplication) { 
    // Use process event handlers instead of Prisma events for better compatibility
    process.on('beforeExit', async () => { 
      await app.close(); 
    });
    
    process.on('SIGINT', async () => {
      await app.close();
      process.exit(0);
    });
    
    process.on('SIGTERM', async () => {
      await app.close();
      process.exit(0);
    });
  }
}
