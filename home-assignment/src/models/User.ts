import { Schema, model, Types } from 'mongoose';


export interface IUser {
_id: Types.ObjectId;
name: string;
email: string;
role: 'annotator' | 'admin';
createdAt: Date;
}


const userSchema = new Schema<IUser>({
name: { type: String, required: true },
email: { type: String, required: true, unique: true },
role: { type: String, enum: ['annotator', 'admin'], default: 'annotator' },
}, { timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } });


export const User = model<IUser>('User', userSchema);