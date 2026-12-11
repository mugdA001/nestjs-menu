import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'ว้อดส์';
  }
  
  getProfile(){
    return{
      name: 'Ben',
      role: 'Backend Developer',
      framework: 'NestJS',
      startus: 'โสด',
    };
  }
}
