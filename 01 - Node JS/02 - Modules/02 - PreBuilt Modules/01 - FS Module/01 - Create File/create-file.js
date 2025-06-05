// Import fs module
const fs = require("fs");

// Note: if you use only module name like "fs" at the time of importing, instead of "./fs", it searches the module in node directory where all node packages are installed.



/*

    Create file:
    ------------
    Two methods to create files:

        - writeFileSync()
        - writeFile()
*/

/*

    writeFileSync():
    ----------------
    O The writeFileSync() method in Node.js is a synchronous function that creates and writes files.
    O It will block the execution of the program until the file has been written.

*/

fs.writeFileSync('./myFile-sync.txt', 'Hello World!, I am a text file created with node js fs module');




/* -----------------------------------------------------------------------------------

    writeFile():
    ------------
    > The writeFile() method allows you to write data to a file asynchronously. 
    
    > It takes three arguments:

        O The path to the file you want to write to.
        O The data you want to write to the file.
        O A callback function that will be called once the data has been written to the file.

    > The data argument can be a string, a buffer, or an object. If you are writing a string, you can specify the encoding of the string in the options argument.
    
    > The writeFile() method will create the file if it does not exist. If the file already exists, it will be overwritten.

*/

const data = 'Hello, world! I am a text file created with node js fs module';

fs.writeFile('myfile-async.txt', data, (err) => {
  if (err) {
    console.error(err);
    return;
  }

  console.log('The file has been written!');
});





/*

    Differences between the writeFile() and writeFileSync() methods:
    ----------------------------------------------------------------

    O writeFile(): is asynchronous, while writeFileSync() is synchronous.
    
    O writeFile(): will return immediately, before the file has been written, while writeFileSync() will block until the file has been written.

    O writeFile(): allows your script to handle other tasks while the computer is busy writing the file, but writeFileSync() can be easier to use if you need to be sure that the file has been written, especially when bootstrapping your process.

*/





// Note:
// In general, it is recommended to use the writeFile() method instead of the writeFileSync() method, unless you have a specific need to block the execution of the program until the file has been written.