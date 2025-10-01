import { Router } from 'express';
import { z } from 'zod';
import { Annotation } from '../models/Annotation.js';
import { maskArea } from '../utils/area.js';


const router = Router();


const MaskSchema = z.array(z.array(z.tuple([z.number(), z.number()]))); // [[ [x,y], ... ], [ ... ]]


const CreateAnnotationSchema = z.object({
imageId: z.string(),
label: z.string().min(1),
mask: MaskSchema,
annotatorId: z.string().optional(),
});


// Save an annotation
router.post('/', async (req, res, next) => {
try {
const parsed = CreateAnnotationSchema.parse(req.body);
const area = maskArea(parsed.mask as any);
const doc = await Annotation.create({
imageId: parsed.imageId,
label: parsed.label,
mask: parsed.mask,
area,
annotatorId: parsed.annotatorId,
});
res.status(201).json(doc);
} catch (err) { next(err); }
});


// Retrieve by ID
router.get('/:id', async (req, res, next) => {
try {
const doc = await Annotation.findById(req.params.id);
if (!doc) return res.status(404).json({ error: 'Not found' });
res.json(doc);
} catch (err) { next(err); }
});


// Retrieve by label or annotator
router.get('/', async (req, res, next) => {
try {
const { label, annotatorId, imageId, limit = '50', skip = '0' } = req.query as Record<string, string>;
const q: any = {};
if (label) q.label = label;
if (annotatorId) q.annotatorId = annotatorId;
if (imageId) q.imageId = imageId;


const docs = await Annotation.find(q)
.skip(parseInt(skip))
.limit(Math.min(parseInt(limit), 200))
.sort({ createdAt: -1 });
res.json(docs);
} catch (err) { next(err); }
});


export default router;