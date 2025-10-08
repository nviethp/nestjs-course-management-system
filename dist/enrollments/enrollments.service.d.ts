import { Model } from 'mongoose';
import { Enrollment, EnrollmentDocument } from './schemas/enrollments.schema';
import { EnrollmentDto } from './dto/enrollments.dto';
export declare class EnrollmentsService {
    private readonly enrollmentModel;
    constructor(enrollmentModel: Model<EnrollmentDocument>);
    create(dto: EnrollmentDto): Promise<import("mongoose").Document<unknown, {}, EnrollmentDocument, {}, {}> & Enrollment & import("mongoose").Document<unknown, any, any, Record<string, any>, {}> & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    findAll(): Promise<(import("mongoose").Document<unknown, {}, EnrollmentDocument, {}, {}> & Enrollment & import("mongoose").Document<unknown, any, any, Record<string, any>, {}> & Required<{
        _id: unknown;
    }> & {
        __v: number;
    })[]>;
    findByStudent(studentId: string): Promise<(import("mongoose").Document<unknown, {}, EnrollmentDocument, {}, {}> & Enrollment & import("mongoose").Document<unknown, any, any, Record<string, any>, {}> & Required<{
        _id: unknown;
    }> & {
        __v: number;
    })[]>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
