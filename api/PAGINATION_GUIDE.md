# Step-by-Step Guide: Adding Pagination to the Features API

This guide walks you through adding pagination to the `GET /features` endpoint in the Nest.js API.

## Overview

We'll implement pagination using query parameters (`page` and `limit`) and return a paginated response with metadata about the total count, current page, and total pages.

## Step 1: Create Pagination Query DTO

Create a DTO to validate and type the pagination query parameters.

**File**: `api/src/feature/dto/pagination-query.dto.ts`

```typescript
import { IsOptional, IsInt, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';

export class PaginationQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 10;
}
```

**What this does:**
- Validates `page` and `limit` as optional integers
- Sets defaults: `page = 1`, `limit = 10`
- Ensures `page` is at least 1
- Ensures `limit` is between 1 and 100 (to prevent excessive data fetching)

## Step 2: Create Pagination Response Interface

Create an interface for the paginated response structure.

**File**: `api/src/feature/interfaces/paginated-response.interface.ts`

```typescript
export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
```

**What this does:**
- Defines a generic paginated response structure
- Includes the data array and metadata (total count, current page, limit, total pages)

## Step 3: Update FeatureService

Modify the `findAll` method to support pagination using TypeORM's `skip` and `take` methods.

**File**: `api/src/feature/feature.service.ts`

```typescript
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateFeatureDto } from './dto/create-feature.dto';
import { Feature } from './entities/feature.entity';
import { PaginationQueryDto } from './dto/pagination-query.dto';
import { PaginatedResponse } from './interfaces/paginated-response.interface';

@Injectable()
export class FeatureService {
  constructor(
    @InjectRepository(Feature)
    private featureRepository: Repository<Feature>,
  ) {}

  // ... existing create and upvote methods ...

  async findAll(
    paginationQuery: PaginationQueryDto,
  ): Promise<PaginatedResponse<Feature>> {
    const { page = 1, limit = 10 } = paginationQuery;
    const skip = (page - 1) * limit;

    const [data, total] = await this.featureRepository.findAndCount({
      order: { votes: 'DESC', createdAt: 'DESC' },
      skip,
      take: limit,
    });

    const totalPages = Math.ceil(total / limit);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages,
      },
    };
  }

  // ... rest of the methods ...
}
```

**What this does:**
- Accepts `PaginationQueryDto` as parameter
- Calculates `skip` based on page number
- Uses `findAndCount` to get both data and total count in one query
- Calculates total pages
- Returns paginated response with data and metadata

## Step 4: Update FeatureController

Modify the controller to accept query parameters and pass them to the service.

**File**: `api/src/feature/feature.controller.ts`

```typescript
import { Controller, Get, Post, Patch, Body, Param, Query } from '@nestjs/common';
import { FeatureService } from './feature.service';
import { CreateFeatureDto } from './dto/create-feature.dto';
import { PaginationQueryDto } from './dto/pagination-query.dto';
import { PaginatedResponse } from './interfaces/paginated-response.interface';
import { Feature } from './entities/feature.entity';

@Controller('features')
export class FeatureController {
  constructor(private readonly featureService: FeatureService) {}

  // ... existing create and upvote methods ...

  @Get()
  async findAll(
    @Query() paginationQuery: PaginationQueryDto,
  ): Promise<PaginatedResponse<Feature>> {
    return await this.featureService.findAll(paginationQuery);
  }

  // ... rest of the methods ...
}
```

**What this does:**
- Uses `@Query()` decorator to extract query parameters
- Automatically validates query parameters using the DTO
- Returns the paginated response

## Step 5: Test the Implementation

### Manual Testing

1. **Start the API server:**
   ```bash
   cd api
   pnpm start:dev
   ```

2. **Test with default pagination:**
   ```bash
   curl http://localhost:3000/features
   ```
   Should return first 10 features (page 1, limit 10)

3. **Test with custom page:**
   ```bash
   curl http://localhost:3000/features?page=2
   ```
   Should return features 11-20

4. **Test with custom limit:**
   ```bash
   curl http://localhost:3000/features?limit=5
   ```
   Should return first 5 features

5. **Test with both parameters:**
   ```bash
   curl http://localhost:3000/features?page=2&limit=5
   ```
   Should return features 6-10

6. **Test validation:**
   ```bash
   curl http://localhost:3000/features?page=0
   ```
   Should return 400 Bad Request (page must be >= 1)

   ```bash
   curl http://localhost:3000/features?limit=200
   ```
   Should return 400 Bad Request (limit must be <= 100)

### Expected Response Format

```json
{
  "data": [
    {
      "id": "uuid",
      "title": "Feature Title",
      "description": "Description",
      "votes": 10,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "meta": {
    "total": 25,
    "page": 1,
    "limit": 10,
    "totalPages": 3
  }
}
```

## Step 6: Update Client Applications (Optional)

If you want to update the web and mobile apps to use pagination:

### Web App (`web/services/features.ts`)

```typescript
export const getFeatures = (page = 1, limit = 10) =>
  apiClient
    .get<PaginatedResponse<Feature>>('/features', {
      params: { page, limit },
    })
    .then((res) => res.data);
```

### Mobile App (`app/services/features.ts`)

```typescript
export const getFeatures = (page = 1, limit = 10) =>
  apiClient
    .get<PaginatedResponse<Feature>>('/features', {
      params: { page, limit },
    })
    .then((res) => res.data);
```

## Summary

You've successfully added pagination to the Features API:

✅ **Created** `PaginationQueryDto` for query parameter validation  
✅ **Created** `PaginatedResponse` interface for typed responses  
✅ **Updated** `FeatureService.findAll()` to support pagination  
✅ **Updated** `FeatureController.findAll()` to accept query parameters  
✅ **Tested** the implementation with various scenarios  

The API now supports:
- Default pagination (page=1, limit=10)
- Custom page and limit parameters
- Validation of pagination parameters
- Metadata about total count and pages

## Next Steps (Optional Enhancements)

1. **Add cursor-based pagination** for better performance with large datasets
2. **Add sorting options** (sort by votes, date, etc.)
3. **Add filtering** (filter by minimum votes, date range, etc.)
4. **Update frontend** to show pagination controls
5. **Add infinite scroll** in mobile app using React Query's infinite queries

