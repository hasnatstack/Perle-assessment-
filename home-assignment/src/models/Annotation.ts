import { Schema, model, Types } from 'mongoose';


/** Mask stored as multi-polygon: array of polygons, each polygon = array of [x,y] pairs */
export type MultiPolygon = [number, number][][];


export interface IAnnotation {
_id: Types.ObjectId;
imageId: Types.ObjectId; // Image
label: string; // class name
mask: MultiPolygon; // segmentation mask
area: number; // cached area for quick rank
annotatorId?: Types.ObjectId; // User
createdAt: Date;
}


const annotationSchema = new Schema<IAnnotation>({
imageId: { type: Schema.Types.ObjectId, ref: 'Image', required: true, index: true },
label: { type: String, required: true, index: true },
mask: { type: [[Number]], required: true }, // stored as nested arrays
area: { type: Number, required: true, index: true },
annotatorId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
}, { timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } });


annotationSchema.index({ imageId: 1, area: -1 });


export const Annotation = model<IAnnotation>('Annotation', annotationSchema);