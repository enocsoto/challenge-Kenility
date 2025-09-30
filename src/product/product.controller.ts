import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
  UploadedFile,
  UseInterceptors,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { CreateProductDto, ProductQueryDto } from './dto';
import { ProductService } from './product.service';
import { JwtAuthGuard } from '../auth/guard/auth.guard';
import { IsMongoIdPipe } from '../pipes/mongo-id.pipe';

@UseGuards(JwtAuthGuard)
@Controller('products')
export class ProductController {
  constructor(private readonly productsService: ProductService) {}

  @Post()
  @UseInterceptors(FileInterceptor('picture'))
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() createProductDto: CreateProductDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const pictureUrl = file
      ? `/uploads/${file?.fieldname}`
      : createProductDto.picture;

    return this.productsService.create({
      ...createProductDto,
      picture: pictureUrl,
    });
  }

  @Get(':id')
  async findOne(@Param('id', IsMongoIdPipe) id: string) {
    return this.productsService.findOne(id);
  }

  @Get()
  async findFiltered(@Query() query: ProductQueryDto) {
    return this.productsService.findAndFilter(query);
  }
}
