import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

  create(data: {
    title: string;
    description?: string;
    status: 'todo' | 'in_progress' | 'done';
    boardId: number;
    userId: number;
  }) {
    return this.prisma.task.create({ data });
  }

  findAll() {
    return this.prisma.task.findMany({
      include: {
        board: true,
        user: true,
      },
    });
  }
}