import {
  Controller,
  Post,
  Body,
  UseGuards,
  Get,
  Param,
  Put,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { JwtAuthGuard } from 'src/auth/guard/auth.guard';
import { OrderService } from './order.service';

@UseGuards(JwtAuthGuard)
@Controller('orders')
export class OrderController {
  constructor(private readonly ordersService: OrderService) {}
  
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateOrderDto) {
    return this.ordersService.create(createDto);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.ordersService.findById(id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateDto: UpdateOrderDto) {
    return this.ordersService.update(id, updateDto);
  }

  @Get('stats/total-sales-last-month')
  async getTotalSalesLastMonth() {
    return this.ordersService.getTotalSalesLastMonth();
  }

  @Get('stats/highest-total-order')
  async getHighestTotalOrder() {
    return this.ordersService.getHighestTotalOrder();
  }
}
