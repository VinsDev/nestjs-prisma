import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { DatabaseService } from './database/database.service.js';
import { PostService } from './post/post.service.js';
import { UserService } from './user/user.service.js';

@Module({
  imports: [ConfigModule.forRoot()],
  controllers: [AppController],
  providers: [DatabaseService, PostService, UserService],
})
export class AppModule { }
