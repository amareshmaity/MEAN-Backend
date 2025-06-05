// auth service map (it is basically a hash map)
const sessionIdToUserMap = new Map();

// function 
// to set user and session id
function setUser(id, user){
    sessionIdToUserMap.set(id, user)
}

// to get user
function getUser(id){
    return sessionIdToUserMap.get(id);
}

module.exports = {
    setUser,
    getUser
}