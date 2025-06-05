// import fs module
const fs = require("fs");


const filePath = './myfile.txt'; // Replace with the actual path to your file

// Remove the file synchronously
fs.unlinkSync(filePath);


// Remove the file asynchronously
fs.unlink(filePath, (err) => {
  if (err) {
    console.error(`Error removing file: ${err}`);
    return;
  }

  console.log(`File ${filePath} has been successfully removed.`);
});