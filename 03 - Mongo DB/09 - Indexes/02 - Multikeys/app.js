const { MongoClient } = require('mongodb');
const url = "mongodb://127.0.0.1:27017/Indexes";
const client = new MongoClient(url);

// create function for connection
async function connect(){
    await client.connect();
}


// call to connect function
connect();



// Create courses (data to store)
const courses = [
    {
      name: 'MongoDB for Beginners',
      coursedetails: {
        description: 'An introduction to MongoDB for beginners',
        duration: 10,
        topics: ['MongoDB basics', 'Indexes']
      },
      instructor: {
        name: 'John Doe',
        email: 'johndoe@example.com'
      }
    },
    {
      name: 'MongoDB for Developers',
      coursedetails: {
        description: 'A course on MongoDB for developers',
        duration: 20,
        topics: ['Replication', 'Sharding']
      },
      instructor: {
        name: 'Jane Smith',
        email: 'janesmith@example.com'
      }
    },
    {
      name: 'MongoDB for Administrators',
      coursedetails: {
        description: 'A course on MongoDB for administrators',
        duration: 15,
        topics: ['MongoDB drive', 'Mongoose']
      },
      instructor: {
        name: 'Bob Johnson',
        email: 'bobjohnson@example.com'
      }
    }
  ];


  // Fetch database(Indexes)
  const db = client.db('Indexes');

  // Create collection of courses
  const courseCollection = db.collection('course');


  // function to insert data
  function insertData(){
    courseCollection.insertMany(courses)
    .then(() => {console.log('Data inserted successfully')})
    .catch(err => console.error(err));
  }


  // function to create index (for compound indexing)
  function createIndex() {
    courseCollection.createIndex({"courseDetails.topics" : 1}) // 1 is for sorting data in ascending order(-1 is for descending order)
    .then(()=> {
        console.log('index created')
    })
    .catch(err => console.error(err));
  }


  // function to find data
  function findData(){
    courseCollection.find({name:/^MongoDB/, 'courseDetails.duration':{$lt:15}})
    .explain("executionStats").then(res => console.log(res));
  }


  // funciton call one by one
//   insertData();
//   createIndex();
  findData();