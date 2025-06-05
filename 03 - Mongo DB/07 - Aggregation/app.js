const mongoose = require('mongoose');
const url = "mongodb://127.0.0.1:27017/Aggregation";

async function aggregate(){

    await mongoose.connect(url);

    // define user schema
    const userSchema = new mongoose.Schema({
        name: {type: String, required: true},
        email: {type: String, required: true},
    }, {strict:"throw"});


    // create model
    const User = mongoose.model("Customer", userSchema);


    // define order schema
    const orderSchema = new mongoose.Schema({    
        userId: {type: mongoose.Schema.Types.ObjectId, ref:"User"},
        product:String,
        price: Number,
        quantity: Number
    });

    // create order model
    const Order = mongoose.model("Order", orderSchema);

    // customer collection - this is the main source of collection
    const result = await User.aggregate([

        {
            // since we have used refereced instead of embedded, we use lookup. We use lookup when the two collection are havind a reference data model and you want to data from both the collection

            $lookup: {
                from: 'orders', //name of the collection (order collection in mongodb (Aggregation) database)
                localField: "_id", // local field means that field in the user collection
                foreignField: "userId", // this is the field (id) of "order" collection in database
                as: "orders" // data would be stores as array in this "orders" where orders is an array name
            }
        },

        //Output of one stage is act as input of next stage
        {
            $unwind: "$orders"
        },

        {
            $group:{
                _id:"$_id",
                customer:{$first:"$name"},
                totalOrderValue:{ $sum: {$multiply: ["$orders.price", "$orders.quantity"]}}
            }
        },
        {
            $sort: {totalOrderValue: -1} // sorting all documents in descending order with respect ot totalOrderValue field
        },

        {
            // show data to user
            $project:{
                _id: 0,
                userId: "$_id",
                customer: 1,
                totalOrderValue: 1
            }
        }
    ]);

    // print the result
    console.log(result);
}


//Note:
// $lookup stage is used to perform left outer join between customers and orders
// It matched the documents from customer collection with the documents from the order collection based on _id from customer and userId from order

// call the aggregate function
aggregate();
