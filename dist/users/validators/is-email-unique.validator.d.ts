import { ValidatorConstraintInterface, ValidationArguments, ValidationOptions } from 'class-validator';
import { Model } from 'mongoose';
import { UserDocument } from '../schemas/user.schema';
export declare class IsEmailUniqueConstraint implements ValidatorConstraintInterface {
    private userModel;
    constructor(userModel: Model<UserDocument>);
    validate(email: string, args: ValidationArguments): Promise<boolean>;
    defaultMessage(args: ValidationArguments): string;
}
export declare function IsEmailUnique(validationOptions?: ValidationOptions): (object: Object, propertyName: string) => void;
