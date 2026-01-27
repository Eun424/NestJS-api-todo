import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config'; // This will allow me to read values in the MONGO_URI
import { MongooseModule } from '@nestjs/mongoose';
import { TodoModule } from './todo/todo.module'; // your todo module

@Module({
  imports: [
    // So this line is responsible for loading the  .env variables globally
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Connect to MongoDB Atlas using the URI from .env
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => { // This runs before the app starts
        const uri = configService.get<string>('MONGO_URI'); // I used it to read my connection string
        console.log('Connecting to MongoDB with URI:', uri); // optional debug
        return {
          uri,
        };
      },
    }),

    // Import your app modules
    TodoModule, // If i do not bring this line my API will fale because this contains the our controller and services. 
  ],
})
export class AppModule {}
