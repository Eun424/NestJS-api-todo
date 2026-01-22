import { Injectable, NotFoundException } from '@nestjs/common';
import {Todo} from './todo.interface';

@Injectable() // Allows it to be injected into controllers
export class TodoService {
    private todos: Todo[] = [];
    private idCounter = 1;

    create(title: string) : Todo {
        const newTodo: Todo = {
        id: this.idCounter++,
        title,
        completed: false
        };
        this.todos.push(newTodo);
        return newTodo;
    }

     findAll() : Todo[] {
        return this.todos;
     }
     findOne(id: number): Todo {
        const todo = this.todos.find(todo => todo.id === id);

        if(!todo) {
            throw new NotFoundException('Todo not found'); // NestJS   provides built-in HTTP requests so this is 404
        }
        return todo;
     }


     update(id: number, completed: boolean) {
        const todo = this.todos.find(todo => todo.id === id);
        if(!todo) {
            throw new NotFoundException('Todo not found');
        }
        todo.completed = completed;
        return todo;
     }


     delete(id: number) {
        const index = this.todos.findIndex(todo => todo.id === id) ;
        if(index === -1) {
            throw new NotFoundException('Todo not found');
        }

        this.todos.splice(index, 1);
        return {message: 'Todo deleted sucessfully'};
     }
}


// So here private is an access modifier that controls who can access the property//
// I used the private modifier because i do not want the othe r parts of the app to modify todo array directly. They should go through the methods like create(), findAll(), update()
// findIndex is a JavaScript array method that finds the index of an element that matches a condition.
