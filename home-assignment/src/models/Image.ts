import { Schema, model, Types } from 'mongoose';


export interface IImage {
_id: Types.ObjectId;
projectId: Types.ObjectId; // Project
url: string; // could be CDN/S3/Blob URL
width?: number;
height?: number;
uploadedAt: Date;
}


const imageSchema = new Schema<IImage>({
projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true, index: true },
url: { type: String, required: true },
width: Number,
height: Number,
uploadedAt: { type: Date, default: Date.now },
}, { timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } });


export const ImageModel = model<IImage>('Image', imageSchema);