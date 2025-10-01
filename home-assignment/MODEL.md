# Data Model


## User
- **_id**: ObjectId
- **name**: string
- **email**: string (unique)
- **role**: enum['annotator','admin']
- **createdAt**: Date


## Project
- **_id**: ObjectId
- **title**: string
- **description**: string?
- **status**: enum['active','paused','completed'] (default: active)
- **createdBy**: ObjectId (User)
- **createdAt**: Date


## Image
- **_id**: ObjectId
- **projectId**: ObjectId (Project)
- **url**: string (location of image)
- **width**: number?
- **height**: number?
- **uploadedAt**: Date


## Annotation
- **_id**: ObjectId
- **imageId**: ObjectId (Image)
- **label**: string (class)
- **mask**: MultiPolygon = array of polygons; each polygon is an array of [x,y] pairs
- **area**: number (cached px² for ranking)
- **annotatorId**: ObjectId (User)
- **createdAt**: Date


### Notes
- Masks are **segmentation masks**, not rectangles. Stored as multipolygons for generality.
- Indexes:
- Annotation: `label`, `annotatorId`, and `{ imageId, area desc }` for ranking.