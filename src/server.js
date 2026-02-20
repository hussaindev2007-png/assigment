import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import { router as authRoutes } from './Routes/authRoutes.js';
import { router as productRoutes} from './Routes/productRoutes.js';
import multer, { diskStorage } from 'multer';


dotenv.config();
connectDB();

const app = express();
app.use(express.json());

const storage = multer.diskStorage( {

  destination : function (req,file,cb) {
    cb(null, `upload`)
  },
  filename : function (req,file,cb) {
    cb(null, file.originalname)
  },
  
}
)


app.use('/api', authRoutes); 
app.use("/api/products", productRoutes)





const upload = multer({storage})


app.get('/', (req, res) => {
  res.send(
  `<form action="/upload" method="POST" enctype="multipart/form-data">
    <label for="fileInput">Choose a file:</label>
    <input type="file" id="fileInput" name="file">
    <br><br>
    <button type="submit">Upload</button>
  </form>`);
});

app.post("/upload", upload.single("file"),(req,res)=> {
    res.send({
        message: "file uploded" ,
        info : req.file

    })

    
})
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});