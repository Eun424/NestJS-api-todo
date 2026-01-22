import { CreateTodoDto } from './create-todo.dto';
import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { TodoService } from './todo.service';
import { ValidationPipe } from '@nestjs/common';

@Controller('todo') // This means all routes in this controller start with /todos
export class TodoController {
    constructor(private readonly todoService: TodoService) {}
// @ - This is a decorator to alert NestJS that we are dealing with a class
   @Post()
createTodo(@Body(new ValidationPipe()) createTodoDto: CreateTodoDto) {
  return this.todoService.create(createTodoDto.title); // Strict provisiion of a title. Installed the Validation package first before using it in my controller
}
   

    @Get()
    getAllTodos() {
        return this.todoService.findAll();
    }

    @Get(':id')
    getTodoById(@Param('id') id: string) {
        return this.todoService.findOne(Number(id));
    }

    @Patch(':id')
    updateTodo(
        @Param('id') id: string, 
        @Body('completed') completed: boolean,
    ) {
        return this.todoService.update(Number(id) , completed);
    }


    @Delete(':id')
    deleteTodo(@Param('id') id: string) {
        return this.todoService.delete(Number(id));
    }
}
