import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TodoController } from './todo.controller';
import { TodoService } from './todo.service';
import {Todo, TodoSchema} from '../Schemas/todo.schema'

@Module({
   imports: [
    MongooseModule.forFeature([{ name: Todo.name, schema: TodoSchema}]) // Register a MongoDB model called Todo using TodoSchema and make it available only inside this module.
   ],
  controllers: [TodoController],
  providers: [TodoService] // This tells NestJS the service it is allowed to create and inject
})
export class TodoModule {}

//.forFeature is a nest.js helper. It is maily used to register one or more Mongoose models