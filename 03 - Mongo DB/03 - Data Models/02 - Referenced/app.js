// import mongoose
const mongoose = require('mongoose');

// url
const url = 'mongodb://127.0.0.1:27017/Referenced_Schema';

// Define schema (separate schema)
const CourseDetailSchema = new mongoose.Schema({
    description: String,
    level: String,
    preRequisites: String
});

// course instructor schema (separate schema)
const InstructorSchema = new mongoose.Schema({
    name: String,
    email: String
});

// course schema (Single schema - embedded)
const CourseSchema = new mongoose.Schema({
    title: String,
    courseCode: String,
    details:[{
        type: mongoose.Schema.Types.ObjectId, // this is referencing the object id of CourseDetailSchema
        ref: 'CourseDetail'  // this is referencing CourseDetailSchema (This tells Mongoose which collection the ID belongs to)
    }],
    instructor: [{
        type: mongoose.Schema.Types.ObjectId, // this is referencing the object id of InstructorSchema
        ref: 'Instructor' // this is referencing InstructorSchema
    }]
});

// this referenced schema is very important for the scenario where data is complex and you want all the document exist individually


// Creating 3 models (here each models are independent to each other)
const CourseDetail = mongoose.model('CourseDetail', CourseDetailSchema);
const Instructor = mongoose.model('Instructor', InstructorSchema);
const Course = mongoose.model("Course", CourseSchema);

// create function
async function insertData(){

    // course details (object)
    const courseDetail1 = new CourseDetail({
        description: "Basic of MongoDB",
        level: "Beginner",
        preRequisites: "None"
    });

    try{
        // get the connection
        await mongoose.connect(url);

        await courseDetail1.save();

        // object 2
        const courseDetail2 = new CourseDetail({
            description: "Advance topic of MongoDB",
            level: "Intermediate",
            preRequisites: "Introduction to MongoDB"
        });

       await courseDetail2.save();


       // Insert Instructor document
       const instructor1 = new Instructor({
        name : 'John Doe',
        email: "john@gmail.com"
       })
       await instructor1.save();

       // Instructor 2
       const instructor2 = new Instructor({
        name : 'Amaresh Maity',
        email: "amaresh@gmail.com"
       })
       await instructor2.save();


       // Insert the course document (Referencing)
       const course = new Course({
        title: "MongoDB",
        courseCode: "M102",
        details:[courseDetail1._id, courseDetail2._id], // _id because we have referenced of type id in schema
        instructor: [instructor1._id, instructor2._id]
       });

       // Print the course data
       // This will print the referenced id only not all the details as text
       const result = await course.save();
       console.log(result);

    }
    catch(error){
        console.log(error);
    }
    finally{
        await mongoose.disconnect();
    }
}



// If you want to print all details (all the document with complete description) not the referenced id use .populate()
// .populate() is like as join
// result will be like embedded data
async function getData(){

    try{
        // get the connection
        await mongoose.connect(url);

        await Course.findOne({title:"MongoDB"})
        .populate('details')  // populate details
        .populate('instructor') // populate instructor
        .then(course=>console.log(course)).catch(err=>console.log(err));


    }
    catch(error){
        console.log(error);
    }
    finally{
        await mongoose.disconnect();
    }
}


// call the function to insert data
//insertData();


//getdata
getData();

// Note:
// In case of embedded document you have all the data inside a single document but in case of referenced schema you have data in individual document and you can reference any document based on id key