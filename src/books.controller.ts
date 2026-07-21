import { Controller, Body, Get, Post } from '@nestjs/common';
import { BooksService } from './books.service';
import { Book } from './interfaces/interface';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Post()
  create(@Body() createBookDto: Book) {
    this.booksService.create(createBookDto);
  }

  @Get()
  async findAll(): Promise<Book[]> {
    return this.booksService.findAll();
  }
}
