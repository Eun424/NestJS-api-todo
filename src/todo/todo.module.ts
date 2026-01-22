import { Module } from '@nestjs/common';
import { TodoController } from './todo.controller';
import { TodoService } from './todo.service';

@Module({
  controllers: [TodoController],
  providers: [TodoService] // This tells NestJS the service it is allowed to create and inject
})
export class TodoModule {}
