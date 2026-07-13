require("dotenv").config();

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const { BlobServiceClient } = require("@azure/storage-blob");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));
const upload = multer({ storage: multer.memoryStorage() });

const blobServiceClient = BlobServiceClient.fromConnectionString(
  process.env.AZURE_STORAGE_CONNECTION_STRING
);

const containerClient = blobServiceClient.getContainerClient(
  process.env.CONTAINER_NAME
);

app.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const blockBlobClient = containerClient.getBlockBlobClient(
      req.file.originalname
    );

    await blockBlobClient.uploadData(req.file.buffer);

    res.json({
      message: "File uploaded successfully"
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      error: err.message
    });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server running on port 3000");
});