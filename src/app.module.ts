import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { LineModule } from './line/line.module';
import { WatcherModule } from './watcher/watcher.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    PrismaModule,
    LineModule,
    WatcherModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
