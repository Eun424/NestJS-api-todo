import { CreateTodoDto } from './create-todo.dto';
import { Controller, Get, Post, Patch, Delete, Param, Body, ValidationPipe } from '@nestjs/common';
import { TodoService } from './todo.service';

@Controller('todos') // Base route: /todos
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  // Create a new Todo
  @Post()
  async createTodo(
    @Body(new ValidationPipe()) createTodoDto: CreateTodoDto
  ) {
    return await this.todoService.create(createTodoDto.title);
  }

  // Get all Todos
  @Get()
  async getAllTodos() {
    return await this.todoService.findAll();
  }

  // Get a single Todo by MongoDB _id
  @Get(':id')
  async getTodoById(@Param('id') id: string) {
    return await this.todoService.findOne(id);
  }

  // Update a Todo's completed status
  @Patch(':id')
  async updateTodo(
    @Param('id') id: string,
    @Body('completed') completed: boolean
  ) {
    return await this.todoService.update(id, completed);
  }

  // Delete a Todo
  @Delete(':id')
  async deleteTodo(@Param('id') id: string) {
    return await this.todoService.remove(id);
  }
}
