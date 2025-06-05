// import mongoose
const mongoose = require('mongoose');

// url
const url = 'mongodb://127.0.0.1:27017/Embedded_Schema';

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
    details: CourseDetailSchema,
    instructor: [InstructorSchema] // this is for array
})

// Course model
const Course = mongoose.model('Course', CourseSchema);

// function
async function insertData(){

    console.log('inserting data');

    // course obj (Document)
    const course = new Course({
        title: "Introduction to MongoDB",
        courseCode: "M101",
        details:{
            description: "Basic of MongoDB",
            level: "Beginner",
            preRequisites: "None"
        },
        instructor: [
            {
                name:'John Doe',
                email: 'john@gmail.com'
            },
            {
                name:'Amaresh Maity',
                email: 'amaresh@gmail.com'
            },
            {
                name:'Kelvin',
                email: 'Kelvin@gmail.com'
            }
        ]
    });

    try{
        await mongoose.connect(url);
        let res = await course.save();
        console.log(res);
    }
    catch(error){
        console.log(error);
    }
    finally{
        await mongoose.disconnect();
        console.log('disconnected');
    }
};

// call the function
insertData();


// Note:
// In case of embedded document you have all the data inside a single document but in case of referenced schema you have data in individual document and you can reference any document based on id key
