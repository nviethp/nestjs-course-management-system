import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { User } from '../../users/schemas/user.schema';
import { Course } from '../../courses/schemas/course.schema';

@Schema({ timestamps: true })
export class Enrollment extends Document {
  @ApiProperty({ description: 'The course that the user is enrolling in' })
    @Prop({ type: Types.ObjectId, ref: Course.name, required: true })
    course: Types.ObjectId;

    @ApiProperty({ description: 'The user who is enrolling in the course' })
    @Prop({ type: Types.ObjectId, ref: User.name, required: true })
    student: Types.ObjectId;

    @ApiProperty({ description: 'The enrollment date' })
    @Prop({ default: Date.now })
    enrolledAt: Date;

}

export const EnrollmentSchema = SchemaFactory.createForClass(Enrollment);
export type EnrollmentDocument = Enrollment & Document;
