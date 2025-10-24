import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CoreModule } from './core/core.module';
import { UserModule } from './user/user.module';
import { DatabaseModule } from './database/database.module';
import { EventModule } from './events/event.module';

@Module({
  imports: [CoreModule, DatabaseModule, UserModule, EventModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
