import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Todo, TodoDocument } from '../Schemas/todo.schema';

@Injectable()
export class TodoService {
  constructor(@InjectModel(Todo.name) private todoModel: Model<TodoDocument>) {}

  async create(title: string): Promise<Todo> {
    const newTodo = new this.todoModel({ title }); // I create a new Todo document  in memory 
    return newTodo.save(); // Saving to MongoDB
  }

  async findAll(): Promise<Todo[]> {
    return this.todoModel.find().exec();
  }
// .exec() executes the query and returns a promise
  async findOne(id: string): Promise<Todo> {
    const todo = await this.todoModel.findById(id).exec();
    if (!todo) {
      throw new NotFoundException('Todo not found'); // This adds 404 HTTP response
    }
    return todo;
  }

  async update(id: string, completed: boolean): Promise<Todo> {
    const todo = await this.todoModel
      .findByIdAndUpdate(id, { completed }, { new: true })
      .exec();

    if (!todo) {
      throw new NotFoundException('Todo not found');
    }

    return todo;
  }

  async remove(id: string): Promise<{ message: string }> {
    const todo = await this.todoModel.findByIdAndDelete(id).exec();
    if (!todo) {
      throw new NotFoundException('Todo not found');
    }

    return { message: 'Todo deleted successfully' };
  }
}
