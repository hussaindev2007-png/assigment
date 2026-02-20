import express from 'express';
import multer from 'multer';


const app = express();
const upload = multer({desti: `upload`})


app.get('/', (req, res) => {
  res.send(
  `<form action="/upload" method="POST" enctype="multipart/form-data">
    <label for="fileInput">Choose a file:</label>
    <input type="file" id="fileInput" name="file">
    <br><br>
    <button type="submit">Upload</button>
  </form>`);
});

app.post("/uplode", upload.single("file"),(req,res)=> {
    res.send({
        message: "file uploded" ,
        info : req.file

    })

    console.log(req.file);
})



const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});