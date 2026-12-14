# Express CRUD: PUT, PATCH and DELETE

## 1. PUT

**What:** Replace a resource representation at a specified URL.

**Why:** Submit a complete replacement of editable fields.

**Syntax:** `server.put('/stationery/:id', handler);`

**Example:**
```javascript
// In-memory example with JSON middleware and validated input
const item = { id: 1, name: 'Notebook', price: 100 };
const replacement = { id: item.id, name: 'Sketchbook', price: 150 };
```
Return 200 on successful replacement, 400 for invalid fields and 404 for an unknown ID in this API.

**My mistakes:**
- Used 400 for a missing item and later 404 for invalid input; use 404 for a missing resource and 400 for invalid fields.
- Initially allowed zero price and decimal stock, then incorrectly required integer prices. Price must be a finite positive number; stock must be a nonnegative integer.

## 2. PATCH

**What:** Apply partial modifications to a resource.

**Why:** Change selected fields while preserving others.

**Syntax:** `server.patch('/stationery/:id', handler);`

**Example:**
```javascript
const item = { id: 1, name: 'Notebook', price: 100 };
const updated = { ...item, price: 150 };
```
Validate supplied fields and do not allow changes to the ID.

**My mistakes:**
- Required all fields rather than validating only supplied fields.
- Forgot to check whether `find()` returned undefined.
- Modified fields before validating the entire request; a later failure could leave partially modified data. Validate all fields before modifying any.

## 3. DELETE

**What:** Request removal of a resource at a URL.

**Why:** Remove an unwanted resource from an application collection.

**Syntax:** `server.delete('/stationery/:id', handler);`

**Example:**
```javascript
const stationery = [{ id: 1, name: 'Notebook' }, { id: 2, name: 'Pen' }];
const remaining = stationery.filter(item => item.id !== 2);
```
Return 200 with a confirmation or 204 without a body; use 404 for an unknown ID in this practice API.

**My mistakes:**
- Filtered into a new variable without updating the original array.
- Used `const stationery = stationery.filter(...)`, causing a temporal dead zone error due to variable shadowing.
- Forgot to handle missing IDs and initially used status 400 for successful deletion.
- In Postman, left DELETE selected while trying to retrieve all items; the method and path must both match the route.
