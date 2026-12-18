# MongoDB Data Models

This folder compares two ways to represent related data in MongoDB with Mongoose: **embedded documents** and **referenced documents**. The examples model courses, course details, and instructors.

## Folder structure

```text
03 - Data Models/
├── 01 - Embedded/
│   ├── app.js
│   └── package.json
└── 02 - Referenced/
    ├── app.js
    └── package.json
```

Each example is a small, separate Node.js/Mongoose project. Both connect to a local MongoDB server, but use different databases: `Embedded_Schema` and `Referenced_Schema`.

## What is a data model?

A data model is **the way an application organizes information into documents and collections**, and **how it represents relationships between that information**. In MongoDB, the main design choice for related data is often whether to keep it together in one document or split it into documents connected by identifiers.

Mongoose **schemas** describe document shape and validation rules. Mongoose **models** provide the interface for creating, reading, updating, and deleting documents in a collection.

## 1. Embedded documents

In `01 - Embedded/app.js`, `CourseDetailSchema` and `InstructorSchema` are nested inside `CourseSchema`. Saving a course writes its details and instructor subdocuments as part of the same course document.

Conceptually, one course document looks like this:

```js
{
  _id: ObjectId("..."),
  title: "Introduction to MongoDB",
  courseCode: "M101",
  details: {
    description: "Basic of MongoDB",
    level: "Beginner",
    preRequisites: "None"
  },
  instructor: [
    { name: "John Doe", email: "john@gmail.com" },
    { name: "Amaresh Maity", email: "amaresh@gmail.com" }
  ]
}
```

The application can fetch the course and its nested data with one document read. Embedded subdocuments can also have their own Mongoose schema behavior, while remaining stored within the parent document.

### Good fit

- Related information is usually read with its parent.
- The child data is owned by the parent and has a bounded size.
- Child data is not commonly queried or updated independently.
- A single-document atomic update is useful.

### Trade-offs

- Repeating shared child information across many parents can create duplication.
- Independently changing duplicated data requires updating each copy.
- Unbounded arrays can make documents grow excessively; MongoDB documents have a 16 MiB maximum size.

## 2. Referenced documents

In `02 - Referenced/app.js`, `CourseDetail`, `Instructor`, and `Course` are separate models. `Course.details` and `Course.instructor` contain ObjectIds that point to documents in the respective collections.

Conceptually, the collections look like this:

```js
// courses
{
  _id: ObjectId("course1"),
  title: "MongoDB",
  courseCode: "M102",
  details: [ObjectId("detail1"), ObjectId("detail2")],
  instructor: [ObjectId("instructor1"), ObjectId("instructor2")]
}

// courseDetails
{ _id: ObjectId("detail1"), description: "Basic of MongoDB", level: "Beginner" }

// instructors
{ _id: ObjectId("instructor1"), name: "John Doe", email: "john@gmail.com" }
```

The example uses Mongoose `.populate('details').populate('instructor')` to resolve those IDs into the associated documents when reading a course. `populate()` is a Mongoose convenience that performs additional database queries; it is not a MongoDB foreign-key constraint. The application must manage missing references and deletion behavior.

### Good fit

- Related entities are large, independently managed, or shared by many parents.
- The child collection needs its own queries, indexes, or lifecycle.
- Duplicating child data across parent documents would be costly or inconsistent.

### Trade-offs

- Loading related data can require extra queries and add latency.
- Writes spanning multiple documents need additional coordination if they must be atomic.
- References do not automatically guarantee that the target document exists.

## Choosing a pattern

| Question | Embed when… | Reference when… |
| --- | --- | --- |
| Is child data usually read with the parent? | Yes | No, it is often read separately |
| Is child data bounded and owned by one parent? | Yes | No, it can grow without bound or is shared |
| Does the child have an independent lifecycle? | Rarely | Often |
| Is a single-document atomic write valuable? | Yes | A multi-document operation may be needed |

Many applications use a **hybrid model**: embed small, stable snapshots needed for common reads and reference large or shared entities. Choose based on access patterns and consistency needs, rather than treating either pattern as universally better.

## Read-path system design

The diagram shows how a course detail request differs. With embedding, the course document already contains its related data. With references, the service resolves IDs, for example with Mongoose `populate()`.

```mermaid
flowchart LR
    C[Client] --> API[Course API]
    API --> Q{Data model}
    Q -->|Embedded| EC[(Courses collection\ncourse + details + instructors)]
    EC --> API
    Q -->|Referenced| RC[(Courses collection\ncourse + ObjectIds)]
    RC -->|Resolve detail IDs| DC[(CourseDetails collection)]
    RC -->|Resolve instructor IDs| IC[(Instructors collection)]
    DC --> API
    IC --> API
    API --> C
```

At scale, model selection also affects query count, indexes, document growth, caching, and write consistency. For a frequently used course page, embedding bounded read-mostly data can reduce database round trips. If instructors are reused across many courses and their profile must remain current everywhere, references avoid maintaining many copies. A denormalized snapshot can be combined with a reference when fast reads and canonical identity both matter.

## Example: the code in this folder

### Embedded example

The embedded app builds a `Course` with a `details` object and an `instructor` array, then calls `course.save()`. The course and nested values are stored together. The example's instructor array shows that one parent may contain multiple embedded subdocuments.

### Referenced example

The referenced app first saves two `CourseDetail` documents and two `Instructor` documents. It then creates a `Course` whose arrays contain their `_id` values. A query such as:

```js
const course = await Course.findOne({ title: "MongoDB" })
  .populate("details")
  .populate("instructor");
```

returns a course with the referenced documents resolved for application use. Without `populate()`, those fields contain ObjectIds.

## Practical notes

- Decide which queries the application must serve before choosing the schema shape.
- Add indexes for fields used to find or sort documents; references alone do not create useful query indexes automatically.
- Keep embedded arrays bounded and consider pagination or references for histories, events, and other growing collections.
- Use transactions when a multi-document change must succeed or fail as one unit, subject to deployment support and transaction cost.
- The sample apps connect to `127.0.0.1:27017`; start MongoDB locally before running them. The referenced app currently calls `getData()` and has its `insertData()` call commented out, so it expects sample data to exist already.

## Further reading

- [MongoDB: Model One-to-One Relationships with Embedded Documents](https://www.mongodb.com/docs/manual/tutorial/model-embedded-one-to-one-relationships-between-documents/)
- [MongoDB: Model One-to-Many Relationships with Embedded Documents](https://www.mongodb.com/docs/manual/tutorial/model-embedded-one-to-many-relationships-between-documents/)
- [MongoDB: Model One-to-Many Relationships with References](https://www.mongodb.com/docs/manual/tutorial/model-referenced-one-to-many-relationships-between-documents/)
- [Mongoose: Populate](https://mongoosejs.com/docs/populate.html)
