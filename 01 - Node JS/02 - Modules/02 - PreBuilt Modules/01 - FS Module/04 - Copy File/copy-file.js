// import fs module
const fs = require("fs");



/*

    Copy file:
    ------------
    Two methods to copy files:

        - copyFileSync()
        - copyFile()
*/

/*

    copyFileSync():
    ----------------
    O It is synchronous copying of the file from source to destination. 
    O In case if destination already exists it will be overwritten. 
    


    Syntax:
    -------
    fs.copyFileSync(src, dest)

    O src: src is source file to copy and be <string>, <URL>, <Buffer>.
    O dest: dest is destination of the copying and can be <string>, <URL>, <Buffer>.

*/

// copy data from one file to another
fs.copyFileSync('../02 - Read File/myfile.txt', './copyFile.txt');

// Check if the data was appended successfully
console.log(fs.readFileSync('./copyFile.txt', "utf-8"));









/* -----------------------------------------------------------------------------------

    copyFile():
    ------------
    O To copy a file acynchronously in Node.js, you can use the fs.copyFile() method.
     


    Syntax:
    -------
    fs.copyFile(src, dest, mode, callback);

    O src: src is the path to the source file.
    O dest: dest is the path to the destination file.
    O mode: mode is an optional parameter that specifies the permissions of the destination file. If omitted, the default permissions will be used.
    O callback: callback is an optional function that is called when the copy operation is complete.

*/

fs.copyFile('source.txt', 'destination.txt', (err) => {
    if (err) throw err;
    console.log('The file was copied successfully!');
});
