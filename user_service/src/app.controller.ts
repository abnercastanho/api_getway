import { Controller, Get } from '@nestjs/common';
import { AppService, User } from './app.service';
import { MessagePattern } from '@nestjs/microservices';



@Controller()
export class AppController {

  private users : User[] = 
  [
    {id: 1, name: 'João Santos', password: '123456'},
  ];

  constructor(private readonly appService: AppService) {}

  @MessagePattern({ cmd: 'create_user' })
  createUser(data: Omit<User, 'id'>) 
  {   
    return this.appService.createUser(data);
  }
}