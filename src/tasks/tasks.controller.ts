import { Controller, Get, Post, Body } from '@nestjs/common';
import { TasksService } from './tasks.service';

@Controller('tasks') // ✅ важно
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  findAll() {
    return this.tasksService.findAll();
  }
  
  @Post()
  create(@Body() dto: any) {
    return this.tasksService.create(dto);
  }
}