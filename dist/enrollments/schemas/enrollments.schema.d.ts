import { Document, Types } from 'mongoose';
export declare class Enrollment extends Document {
    course: Types.ObjectId;
    student: Types.ObjectId;
    enrolledAt: Date;
}
export declare const EnrollmentSchema: import("mongoose").Schema<Enrollment, import("mongoose").Model<Enrollment, any, any, any, Document<unknown, any, Enrollment, any, {}> & Enrollment & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Enrollment, Document<unknown, {}, import("mongoose").FlatRecord<Enrollment>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Enrollment> & Required<{
    _id: unknown;
}> & {
    __v: number;
}>;
export type EnrollmentDocument = Enrollment & Document;
