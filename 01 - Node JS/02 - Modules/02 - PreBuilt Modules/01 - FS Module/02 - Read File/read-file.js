// import fs module
const fs = require("fs");



/*

    Read file:
    ------------
    Two methods to read files:

        - readFileSync()
        - readFile()
*/

/*

    readFileSync():
    ----------------
    O The fs.readFileSync() method is used to read the file and return its content. 
    O In the fs.readFileSync() method, we can synchronously read files, i.e. we are telling node.js to block other parallel processes and do the current file reading process. That is, when the fs.readFileSync() method is called the original node program stops executing


    Syntax:
    -------
    fs.readFileSync( path, options )

    O path: It takes the relative path of the text file. The path can be of URL type
    O options: It is an optional parameter that contains the encoding and flag, the encoding contains data specification

*/

// Calling the readFileSync() method to read 'myfile.txt' file
const data = fs.readFileSync('./myfile.txt', { encoding: 'utf8', flag: 'r' });
 
// Display the file data
console.log(data);

/*

    What is UTF-8 Encoding:
    -----------------------
    UTF-8 (Unicode Transformation Format – 8-bit) is a variable-length character encoding standard that converts Unicode characters into a sequence of 8-bit bytes. It can represent up to 2,097,152 code points, which is more than enough to cover the current 1,112,064 Unicode code points. UTF-8 is used for electronic communication and has been the most common encoding for the World Wide Web since 2008


    Unicode Characters:
    -------------------
    Unicode characters are characters that are represented using a standard encoding system that assigns a unique numeric value to each character. This allows computers to represent and manipulate text from different writing systems, such as alphabets, ideographs, and symbols. Unicode characters can include punctuation marks, mathematical symbols, technical symbols, arrows, and characters from non-Latin alphabets like Thai, Chinese, or Arabic script.

*/






/* -----------------------------------------------------------------------------------

    readFile():
    ------------
    O The readFile() method in Node.js is used to read the contents of a file. 
    O It is an asynchronous method, which means that it does not block the execution of the code. Instead, it takes a callback function as an argument, which will be called once the file has been read.


    The readFile() method takes two arguments:
    
        O The path to the file you want to read.
        O A callback function that will be called once the file has been read.

    
    The callback function takes two arguments:
    
        O An error object, if there was an error reading the file.
        O The contents of the file, if there was no error.

*/

fs.readFile('myfile.txt', "utf-8", (err, data) => {
    if (err) {
      console.log(err);
      return;
    }
  
    console.log(data);
  });


// Async: does not return any value