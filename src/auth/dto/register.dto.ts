import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'student@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'student', minLength: 6 })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ example: 'AnhDTL' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'Student' })
  @IsString()
  role: 'Student' | 'Instructor' | 'Admin';
}
