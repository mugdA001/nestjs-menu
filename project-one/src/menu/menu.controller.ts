import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { MenuService } from './menu.service.js';

@Controller('menu')
export class MenuController {
  constructor(private readonly menuService: MenuService) {}

  // เข้า http://localhost:3000/menu ดูเมนูทั้งหมด
  @Get()
  findAll() {
    return this.menuService.findAll();
  }

  // เข้า http://localhost:3000/menu/random สุ่มเมนู
  @Get('random')
  getRandom() {
    return this.menuService.getRandomMenu();
  }
}
