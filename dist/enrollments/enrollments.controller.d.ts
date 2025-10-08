import { EnrollmentsService } from './enrollments.service';
import { EnrollmentDto } from './dto/enrollments.dto';
export declare class EnrollmentsController {
    private readonly enrollmentsService;
    constructor(enrollmentsService: EnrollmentsService);
    create(dto: EnrollmentDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/enrollments.schema").EnrollmentDocument, {}, {}> & import("./schemas/enrollments.schema").Enrollment & import("mongoose").Document<unknown, any, any, Record<string, any>, {}> & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    findAll(): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/enrollments.schema").EnrollmentDocument, {}, {}> & import("./schemas/enrollments.schema").Enrollment & import("mongoose").Document<unknown, any, any, Record<string, any>, {}> & Required<{
        _id: unknown;
    }> & {
        __v: number;
    })[]>;
    findByStudent(studentId: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/enrollments.schema").EnrollmentDocument, {}, {}> & import("./schemas/enrollments.schema").Enrollment & import("mongoose").Document<unknown, any, any, Record<string, any>, {}> & Required<{
        _id: unknown;
    }> & {
        __v: number;
    })[]>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
