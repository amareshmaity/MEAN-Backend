// import User
const User = require("../Models/user");


// create controllers for incoming request

// for getting all users data
async function handleGetAllUsers(req, res){

        // find users from database via User model
        const allDBUsers = await User.find({});

        // Return user json data if http status code is 200 (success)
        return res.status(200).json(allDBUsers); 
}


// for particular id
// for get request
async function handleGetUserById(req, res){
    // find user from database based upon id
    const user = await User.findById(req.params.id);

    // Status 404: if particular user is not found
    if(!user) return res.status(404).json({error: "User not found"});

    // Return the found user to client as response
    return res.json(user);
}


// for patch
async function handleUpdateUserById(req, res){
    
    // update lastname of particular id
    //await User.findByIdAndUpdate(req.params.id, {lastName: "Changed"});
    await User.findByIdAndUpdate(req.params.id, {lastName: req.body.last_name});
    return res.json({status: "Success"});
}

// for delete
async function handleDeleteUserById(req, res){
    
    // TODO: Delete the user with id
    await User.findByIdAndDelete(req.params.id)
    return res.json({ Status: "Success"});
}

// for create new user
async function handleCreateNewUser(req, res){
    
    
    const body = req.body;

    // Starus 400: bad request
    // if there is missing content inside req.body
    if(!body || !body.first_name || !body.last_name || !body.email || !body.gender || !body.job_title){
        return res.status(400).json({'Msg': "All fields are required..."});
    }

    
    // create object of incoming user data
    const userData = await User.create({
        firstName: body.first_name,
        lastName: body.last_name,
        email: body.email,
        gender: body.gender,
        jobTitle: body.job_title

    });

    console.log("Inserted data : ", userData);

    // Succes status 201
    return res.status(201).json({msg: "Success", id: userData._id});
}

// exports
module.exports = {
    handleGetAllUsers,
    handleGetUserById, 
    handleUpdateUserById,
    handleDeleteUserById,
    handleCreateNewUser,
}