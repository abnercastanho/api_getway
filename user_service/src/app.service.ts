import { Injectable } from '@nestjs/common';

export interface User
{
  id: number;
  name: string;
  password: string;
}



@Injectable()
export class AppService {

private users : User[] = 
  [
    {id: 1, name: 'João Santos', password: '123456'},
  ];

  createUser(data: Omit<User, 'id'>){
    if(this.users.find(u => u.name == data.name)) 
      { 
        return {error: 'Usuário já existe'};
      }


      const user = { id: this.users.length + 1, ...data};
      this.users.push(user);
      return {message: 'Usuário criado com sucesso'};
  }
}