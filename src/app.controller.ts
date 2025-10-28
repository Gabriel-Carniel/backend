import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller("users")
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello() {
    return [{
      "id": 1,
      "name": "Gabriel",
      "email": "Gab@gmail"
    },
    {
      "id": 2,
      "name": "Leozin",
      "email": "leofandra66@hotmail.com"
    }];
  }
}
