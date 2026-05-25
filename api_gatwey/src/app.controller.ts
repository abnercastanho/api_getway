import { Controller, Get, HttpException, HttpStatus, Inject } from '@nestjs/common';
import { AppService } from './app.service';
import { ClientProxy } from '@nestjs/microservices/client/client-proxy';
import { Body, Post } from '@nestjs/common/decorators';
import { UserDto } from './user_dto/user_dto';
import { firstValueFrom } from 'rxjs/internal/firstValueFrom';

@Controller()
export class AppController {
  constructor (
  @Inject('USER_SERVICE') private readonly userService: ClientProxy
) {}

  @Post('register')
  async register 
  (
    @Body() data: UserDto
  )
  {
    const result = await firstValueFrom
    (
      this.userService.send({ cmd: 'create_user' }, data)
    );
    if(result.error) 
      {
        throw new HttpException(result.error, HttpStatus.BAD_GATEWAY);
        return result.message;
      }
  }
}
