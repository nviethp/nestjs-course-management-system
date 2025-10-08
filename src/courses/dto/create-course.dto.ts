import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsNumber, IsNotEmpty } from 'class-validator';

export class CreateCourseDto {
  @ApiProperty({ example: 'NestJS Fundamentals', description: 'Tên khóa học' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    example: 'Building a backend with NestJS',
    description: 'Detailed description of the course',
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 499000, description: 'Course price (VND)' })
  @IsNumber()
  @IsNotEmpty()
  price: number;

  @ApiProperty({ example: 'Nguyen Van A', description: 'Instructor name' })
  @IsString()
  @IsNotEmpty()
  instructor: string;

}
