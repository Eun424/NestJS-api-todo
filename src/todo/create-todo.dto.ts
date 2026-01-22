import { IsNotEmpty } from 'class-validator';

export class CreateTodoDto {
  @IsNotEmpty({ message: 'Title is required' }) // This makes sure that  the title is not empty
  title: string;
}
