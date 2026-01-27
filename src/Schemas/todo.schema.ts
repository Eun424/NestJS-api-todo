import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

//  This includes both TypeScript class and Mongoose Document
export type TodoDocument = Todo & Document; // Here it defines the properties or fields every Todo will have

@Schema()  // This decorator comes from the @nestjs/mongoose. Telling it that the class is a Schema a blueprint for the collection
export class Todo {
  @Prop({ required: true }) // A property class
  title: string;

  @Prop({ default: false })
  completed: boolean;
}

// This line converts my TypeScript class into a Mongoose schema object that NestJS can use
export const TodoSchema = SchemaFactory.createForClass(Todo); // It converts the class into Mongoose friendly

// Here we are seeing the SchemaFactory which comes from nestJS 
//createForClass() is a method that turns a TypeScript class into a Mongoose schema 