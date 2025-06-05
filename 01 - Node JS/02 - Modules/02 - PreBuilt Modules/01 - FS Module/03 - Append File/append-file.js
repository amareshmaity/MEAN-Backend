// import fs module
const fs = require("fs");



/*

    Append file:
    ------------
    Two methods to append files:

        - appendFileSync()
        - appendFile()
*/

/*

    appendFileSync():
    ----------------
    O The appendFileSync() method in Node.js is used to append data to a file synchronously. This means that the code will wait for the data to be appended to the file before continuing. 
    

    O The appendFileSync() method is useful for appending data to a file that is not being used by any other process. If the file does not exist, the appendFileSync() method will create it.


    Syntax:
    -------
    fs.appendFileSync( path, data )

    O path: the path to the file 
    O data: the data to be appended.

*/

// Append data to a file
fs.appendFileSync('myfile.txt', 'This is some data to append.');

// Check if the data was appended successfully
console.log(fs.readFileSync('myfile.txt', "utf-8"));








/* -----------------------------------------------------------------------------------

    appendFile():
    ------------
    O The appendFile() method in Node.js is used to append the contents to a file. 
    O This method is asynchronous, meaning that it will return immediately and the data will be appended to the file at a later time. 


    Syntax:
    -------
    fs.appendFile(file, data, [options], callback)

    O File: The file parameter is the path to the file that you want to append data to. 
    O Data: The data parameter is the data that you want to append to the file. 
    O Option: The options parameter is an optional object that can be used to specify additional options for the operation. 
    O Callback: The callback parameter is an optional function that will be called when the operation is complete.

*/

fs.appendFile('my-file.txt', 'Hello world!', (err) => {
    if (err) {
      console.log(err);
    } else {
      console.log('The data was appended to the file successfully.');
    }
});



//Note: This is very useful to create logs