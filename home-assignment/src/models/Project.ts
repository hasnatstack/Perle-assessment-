import { Schema, model, Types } from 'mongoose';


export interface IProject {
_id: Types.ObjectId;
title: string;
description?: string;
status: 'active' | 'paused' | 'completed';
createdBy?: Types.ObjectId; // User
createdAt: Date;
}


const projectSchema = new Schema<IProject>({
title: { type: String, required: true },
description: String,
status: { type: String, enum: ['active', 'paused', 'completed'], default: 'active' },
createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } });


export const Project = model<IProject>('Project', projectSchema);