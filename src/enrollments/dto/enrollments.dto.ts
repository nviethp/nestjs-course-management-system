import { ApiProperty } from '@nestjs/swagger';
import { IsMongoId, IsNotEmpty } from 'class-validator';

export class EnrollmentDto {
  @ApiProperty({
    description: 'The ID of the course that the user wants to enroll in',
    example: '652fc0f0f1b2a2233b3f1e2d',
    })
    @IsNotEmpty({ message: 'courseId cannot be empty' })
    @IsMongoId({ message: 'courseId must be a valid ObjectId' })
    courseId: string;

    @ApiProperty({
        description: 'The ID of the user (student) enrolling in the course',
        example: '652fc112f1b2a2233b3f1e30',
    })
    @IsNotEmpty({ message: 'studentId cannot be empty' })
    @IsMongoId({ message: 'studentId must be a valid ObjectId' })
    studentId: string;

}
