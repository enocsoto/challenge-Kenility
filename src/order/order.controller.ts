import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Put,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { CreateOrderDto, UpdateOrderDto } from './dto';
import { JwtAuthGuard } from '../auth/guard/auth.guard';
import { OrderService } from './order.service';
import { IsMongoIdPipe } from '../pipes/mongo-id.pipe';

@UseGuards(JwtAuthGuard)
@Controller('orders')
export class OrderController {
  constructor(private readonly ordersService: OrderService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createOrderDto: CreateOrderDto) {
    return this.ordersService.create(createOrderDto);
  }

  @Put(':id')
  async update(
    @Param('id', IsMongoIdPipe) id: string,
    @Body() updateOrderDto: UpdateOrderDto,
  ) {
    return this.ordersService.update(id, updateOrderDto);
  }

  @Get('reports/total-sales-last-month')
  async getTotalSalesLastMonth() {
    return this.ordersService.getTotalSalesLastMonth();
  }

  @Get('reports/highest-total-order')
  async getHighestTotalOrder() {
    return this.ordersService.getHighestTotalOrder();
  }

  @Get(':id')
  async findOne(@Param('id', IsMongoIdPipe) id: string) {
    return this.ordersService.findOne(id);
  }
}
