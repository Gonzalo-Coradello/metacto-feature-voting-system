import { Controller, Get, Post, Patch, Body, Param, Query } from '@nestjs/common';
import { FeatureService } from './feature.service';
import { CreateFeatureDto } from './dto/create-feature.dto';
import { PaginationQueryDto } from './dto/pagination-query.dto';
import { PaginatedResponse } from './interfaces/paginated-response.interface';
import { Feature } from './entities/feature.entity';

@Controller('features')
export class FeatureController {
  constructor(private readonly featureService: FeatureService) {}

  @Post()
  async create(@Body() createFeatureDto: CreateFeatureDto): Promise<Feature> {
    return await this.featureService.create(createFeatureDto);
  }

  @Get()
  async findAll(
    @Query() paginationQuery: PaginationQueryDto,
  ): Promise<PaginatedResponse<Feature>> {
    return await this.featureService.findAll(paginationQuery);
  }

  @Patch(':id/vote')
  async upvote(@Param('id') id: string): Promise<Feature> {
    return await this.featureService.upvote(id);
  }
}
