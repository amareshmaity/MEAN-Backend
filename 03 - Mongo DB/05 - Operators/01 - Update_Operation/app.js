const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
    },
    age:{
        type:Number,
    },
    status: {
        type:String,
        enum:['active', 'inactive']
    },
    hobbies: {
        type:[String], // array of string
        default: []
    },
    oldField: {
        type:String
    }
},{strict:false});

// create the user model
const User = mongoose.model('User', userSchema);

async function insertSampleData(){
    await mongoose.connect('mongodb://127.0.0.1:27017/Update_Operator');

    // Create Sample data
    const sampleUsers = [
        {
            name: 'Amaresh',
            age: 23,
            status: 'inactive',
            hobbies: ['reading', 'running']
        },
        {
            name: 'John',
            age: 25,
            status: 'inactive',
            hobbies: ['traveling', 'writting'],
            oldField: 'some value'
        }
    ];


    // insert data
    await User.insertMany(sampleUsers);
    console.log('Sample data inserted');
    await mongoose.disconnect();

}

// do some update operation
async function updateData(){
    await mongoose.connect('mongodb://127.0.0.1:27017/Update_Operator');



    //-----------------------------------------------------------
    //$set: Sets the value of a field

    // update the document (update field)
    /*await User.updateOne(
        {name: 'Amaresh'},
        {$set: {age:30}} // update age field with new value
    );

    // replace : replace existing document with new document
    await User.replaceOne(
        {name: 'Amaresh'}, //old user 
        {name:'Amaresh', age:31, status:'active'} // new user
    )


    //-----------------------------------------------------------
    //$inc: Increments the field value
    await User.updateOne(
    {name:"Amaresh"},
    {$inc: {age: 1}} // increment by 1
    );
    // positive means increment and negative number means decrement

    


    // ----------------------------------------------------------
    // $push: Adds an element to an array
    await User.updateOne(
        {name: 'Amaresh'},
        {$push: {hobbies: 'Playing football'}}
    )


    // -----------------------------------------------------------
    //$pull: Removes all elements from an array that match the query
    await User.updateOne(
        {name: 'Amaresh'},
        {$pull: {hobbies: 'Playing football'}}
    )


    // -----------------------------------------------------------
    //$addToSet: Adds distinct elements to an array i.e., add only the value that is not inside the array (if the value is already exist it does not add the value)
    await User.updateOne(
        {name: 'Amaresh'},
        {$addToSet: {hobbies: 'Playing football'}}
    )



    // -----------------------------------------------------------
    //$rename: Renames the field
    await User.updateOne(
        {name: 'John'},
        {$rename: {"oldField": 'newField'}}
    )*/



    // -----------------------------------------------------------
    //$min: minimum value will be updated (if spcified value is less than the current value it will update the current value)
    await User.updateOne(
        {name: 'Amaresh'},
        {$min: {age:18}}
    )

    //$max: Same as minimum value, maximum value will be updated (if spcified value is greater than the current value it will update the current value)




    // -----------------------------------------------------------
    //upsert option
    // this option inserts a document if no match is there otherwise update

    const result = await User.updateOne(
        {name: 'Ravi'},
        {
            $set: {age:12, status:'active'},
            $addToSet: {hobbies: 'Playing football'},
            $currentDate: {lastModified:true} // to set the last modified date
        },
        {upsert: true} // this is the option for updating or inserting data
    )

    // disconnect
    await mongoose.disconnect();
}

// insert data
//insertSampleData();

// update data
updateData()