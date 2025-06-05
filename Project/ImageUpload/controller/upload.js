const fs = require('fs');
const Image = require('../models/image');
const upload = require('../services/upload');


function uploadUserImage(req,res){

    try {
        upload(req, res, async (err) => {
            if (err) {
              res.render('index', {
                msg: err
              });
            } else {
              if (req.file == undefined) {
                res.render('index', {
                  msg: 'Error: No File Selected!'
                });
              } else {
                const img = new Image({
                  filename: req.file.filename,
                  contentType: req.file.mimetype,
                  imageBase64: fs.readFileSync(req.file.path).toString('base64')
                });
                await img.save();
                res.render('index', {
                  msg: 'File Uploaded!',
                  file: `/uploads/${req.file.filename}`
                });
              }
            }
          });
    } catch (error){

    }

}

module.exports = {uploadUserImage};
