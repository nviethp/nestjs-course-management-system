import { Controller, Get, Post, Delete, Param, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { EnrollmentsService } from './enrollments.service';
import { EnrollmentDto } from './dto/enrollments.dto';

@ApiTags('Enrollments')
@Controller('enrollments')
export class EnrollmentsController {
  constructor(private readonly enrollmentsService: EnrollmentsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new enrollment (student joins a course)' })
  @ApiResponse({ status: 201, description: 'Enrollment created successfully' })
  @ApiResponse({ status: 400, description: 'Student already enrolled in this course' })
  create(@Body() dto: EnrollmentDto) {
    return this.enrollmentsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all enrollments (admin view)' })
  findAll() {
    return this.enrollmentsService.findAll();
  }

  @Get('student/:studentId')
  @ApiOperation({ summary: 'Get all courses a student has enrolled in' })
  @ApiResponse({ status: 200, description: 'List of enrolled courses' })
  @ApiResponse({ status: 404, description: 'No enrollments found for this student' })
  findByStudent(@Param('studentId') studentId: string) {
    return this.enrollmentsService.findByStudent(studentId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove enrollment (unenroll student from course)' })
  remove(@Param('id') id: string) {
    return this.enrollmentsService.remove(id);
  }
}
