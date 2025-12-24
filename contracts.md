# API Contracts & Integration Plan

## Current Mock Data (Frontend)
Located in `/app/frontend/src/mock.js`:
- `heroData` - Static hero section data
- `careerTimeline` - Career milestones
- `achievements` - Awards and honors
- `statsData` - Batting statistics by format
- `galleryData` - Media gallery images
- `socialLinks` - Social media URLs
- `translations` - Multi-language content

## Backend Implementation Plan

### MongoDB Collections

#### 1. `fan_messages`
```json
{
  "_id": ObjectId,
  "name": String,
  "email": String,
  "message": String,
  "created_at": DateTime,
  "is_read": Boolean
}
```

#### 2. `stats` (Optional - for dynamic updates)
```json
{
  "_id": ObjectId,
  "format": String, // "ODI", "Test", "T20I"
  "matches": Number,
  "runs": Number,
  "average": Number,
  "hundreds": Number,
  "fifties": Number,
  "updated_at": DateTime
}
```

#### 3. `gallery_items` (Optional - for dynamic gallery)
```json
{
  "_id": ObjectId,
  "url": String,
  "category": String,
  "year": String,
  "title": String,
  "created_at": DateTime
}
```

## API Endpoints

### Fan Messages

#### POST /api/fan-messages
**Purpose**: Submit a fan message
**Request Body**:
```json
{
  "name": "string",
  "email": "string",
  "message": "string"
}
```
**Response**:
```json
{
  "success": true,
  "message": "Message received successfully",
  "data": {
    "id": "string",
    "created_at": "datetime"
  }
}
```

#### GET /api/fan-messages
**Purpose**: Retrieve all fan messages (for admin)
**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "name": "string",
      "email": "string",
      "message": "string",
      "created_at": "datetime",
      "is_read": boolean
    }
  ]
}
```

#### GET /api/fan-messages/count
**Purpose**: Get total count of fan messages
**Response**:
```json
{
  "success": true,
  "count": number
}
```

### Stats (Optional Dynamic Feature)

#### GET /api/stats
**Purpose**: Retrieve current statistics
**Response**: Returns stats data structure

#### PUT /api/stats/:format
**Purpose**: Update statistics for a format
**Request Body**: Stats object

### Gallery (Optional Dynamic Feature)

#### GET /api/gallery
**Purpose**: Retrieve gallery items
**Query Params**: `?category=action` (optional)
**Response**: Returns gallery items array

## Frontend Integration Changes

### Files to Update:

1. **`/app/frontend/src/components/FanZone.jsx`**
   - Replace mock submission with actual API call to `POST /api/fan-messages`
   - Handle response and error states
   - Update success toast message

2. **Environment Variables**
   - Already configured: `REACT_APP_BACKEND_URL` in frontend/.env

### Integration Steps:

1. Remove mock setTimeout in FanZone handleSubmit
2. Add axios POST request to backend API
3. Handle loading, success, and error states
4. Display appropriate user feedback

## Backend Dependencies
All required dependencies already in requirements.txt:
- FastAPI
- Motor (MongoDB async driver)
- Pydantic (validation)
- python-dotenv

## Testing Checklist
- [ ] Fan message submission works
- [ ] Messages are stored in MongoDB
- [ ] Form validation works
- [ ] Success/error handling displays correctly
- [ ] Multi-language support maintained
- [ ] Dark mode compatibility
