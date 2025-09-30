import {
  Controller,
  Post,
  Body,
  UseGuards,
  Get,
  Param,
  HttpCode,
  HttpStatus,
  Patch,
} from '@nestjs/common';
import { CreateOrderDto, UpdateOrderDto } from './dto';
import { JwtAuthGuard } from 'src/auth/guard/auth.guard';
import { OrderService } from './order.service';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { UserPayload } from '../auth/dto';

@UseGuards(JwtAuthGuard)
@ApiTags('Orders')
@ApiBearerAuth('access-token')
@Controller('orders')
export class OrderController {
  constructor(private readonly ordersService: OrderService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() createDto: CreateOrderDto,
    @CurrentUser() user: UserPayload,
  ) {
    return this.ordersService.create(createDto, user);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.ordersService.findById(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string, 
    @Body() updateDto: UpdateOrderDto,
    @CurrentUser() user: UserPayload,
  ) {
    return this.ordersService.update(id, updateDto, user);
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
