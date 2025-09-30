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
import { IsMongoIdPipe } from '../common/pipes/mongo-id.pipe';
import { ApiBearerAuth, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Products')
@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard)
@Controller('products')
export class ProductController {
  constructor(private readonly productsService: ProductService) {}

  @Post()
  @ApiResponse({ status: 201, description: 'Product successfully created.' })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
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
  @ApiResponse({ status: 200, description: 'Product successfully retrieved.' })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  async findOne(@Param('id', IsMongoIdPipe) id: string) {
    return this.productsService.findOne(id);
  }

  @Get()
  @ApiResponse({ status: 200, description: 'Products successfully retrieved.' })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  async findFiltered(@Query() query: ProductQueryDto) {
    return this.productsService.findAndFilter(query);
  }
}
