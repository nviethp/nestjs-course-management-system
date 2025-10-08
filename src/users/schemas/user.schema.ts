import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true })
export class User {
  @ApiProperty({ example: 'user@example.com', description: 'Email of the user' })
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @ApiProperty({ example: 'hashed_password', description: 'Hashed password of the user' })
  @Prop({ required: true })
  password: string;

  @ApiProperty({ example: 'Nguyen van A', description: 'Full name of the user' })
  @Prop({ required: true })
  name: string;

  @ApiProperty({
    example: 'student',
    description: 'Role of the user (student, teacher, or admin)',
    enum: ['student', 'teacher', 'admin'],
  })
  @Prop({ required: true, enum: ['student', 'teacher', 'admin'], default: 'student' })
  role: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
