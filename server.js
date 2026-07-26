require("dotenv").config();

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const { BlobServiceClient } = require("@azure/storage-blob");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const upload = multer({
  storage: multer.memoryStorage(),
});

const blobServiceClient = BlobServiceClient.fromConnectionString(
  process.env.AZURE_STORAGE_CONNECTION_STRING
);

const containerClient = blobServiceClient.getContainerClient(
  process.env.CONTAINER_NAME
);


// Upload File Route
app.post("/upload", upload.single("file"), async (req, res) => {

  try {

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file selected"
      });
    }


    const blobName = Date.now() + "-" + req.file.originalname;

    const blockBlobClient = containerClient.getBlockBlobClient(blobName);


    await blockBlobClient.uploadData(req.file.buffer, {
      blobHTTPHeaders: {
        blobContentType: req.file.mimetype
      }
    });


    console.log("File uploaded:", blobName);


    res.status(200).json({
      success: true,
      message: "File uploaded successfully",
      url: blockBlobClient.url
    });


  } catch (error) {

    console.log("UPLOAD ERROR:", error.message);

    res.status(500).json({
      success: false,
      message: "Upload failed",
      error: error.message
    });

  }

});


// Test Route
app.get("/", (req,res)=>{
  res.send("BlobNest Server Running");
});


const PORT = process.env.PORT || 3000;

app.listen(PORT, ()=>{
  console.log(`Server running on port ${PORT}`);
});


