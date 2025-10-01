import { Router } from 'express';
import { Annotation } from '../models/Annotation.js';


const router = Router();


// List annotations for an image; if rank=true, include rank by area (desc)
router.get('/:imageId/annotations', async (req, res, next) => {
try {
const { imageId } = req.params;
const { rank } = req.query as Record<string, string>;


const annotations = await Annotation.find({ imageId }).sort({ area: -1, _id: 1 });


if (rank === 'true') {
// Assign 1-based ranks; ties share the same rank (dense ranking)
let lastArea = Number.POSITIVE_INFINITY;
let currentRank = 0;
const ranked = annotations.map((a, idx) => {
if (a.area < lastArea) {
currentRank = idx + 1;
lastArea = a.area;
}
return {
_id: a._id,
imageId: a.imageId,
label: a.label,
area: a.area,
annotatorId: a.annotatorId,
rank: currentRank,
createdAt: a.createdAt,
};
});
return res.json(ranked);
}


res.json(annotations);
} catch (err) { next(err); }
});


export default router;