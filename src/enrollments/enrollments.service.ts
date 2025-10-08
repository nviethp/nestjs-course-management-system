import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Enrollment, EnrollmentDocument } from './schemas/enrollments.schema';
import { EnrollmentDto } from './dto/enrollments.dto';

@Injectable()
export class EnrollmentsService {
  constructor(
    @InjectModel(Enrollment.name)
    private readonly enrollmentModel: Model<EnrollmentDocument>,
  ) {}

  async create(dto: EnrollmentDto) {
    const existing = await this.enrollmentModel.findOne({
      course: dto.courseId,
      student: dto.studentId,
    });

    if (existing) {
      throw new BadRequestException('Student already enrolled in this course');
    }

    const enrollment = new this.enrollmentModel({
      course: dto.courseId,
      student: dto.studentId,
    });
    return enrollment.save();
  }

  async findAll() {
    return this.enrollmentModel
      .find()
      .populate('student', 'name email role')
      .populate('course', 'title description teacher')
      .exec();
  }

  async findByStudent(studentId: string) {
    const enrollments = await this.enrollmentModel
      .find({ student: studentId })
      .populate('course', 'title description teacher')
      .exec();

    if (!enrollments || enrollments.length === 0) {
      throw new NotFoundException('No enrollments found for this student');
    }

    return enrollments;
  }

  async remove(id: string) {
    const result = await this.enrollmentModel.findByIdAndDelete(id);
    if (!result) {
      throw new NotFoundException('Enrollment not found');
    }
    return { message: 'Enrollment deleted successfully' };
  }
}
