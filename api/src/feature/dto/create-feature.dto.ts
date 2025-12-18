import { IsNotEmpty, IsString, IsOptional, MinLength } from 'class-validator';

export class CreateFeatureDto {
  @IsNotEmpty({ message: 'Title is required' })
  @IsString({ message: 'Title must be a string' })
  @MinLength(1, { message: 'Title cannot be empty' })
  title: string;

  @IsOptional()
  @IsString({ message: 'Description must be a string' })
  description?: string;
}
