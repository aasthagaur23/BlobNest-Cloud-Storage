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

app.post("/upload", upload.single("file"), async (req, res) => {
  try {
    console.log("Upload request received");

    if (!req.file) {
      return res.status(400).json({
        error: "No file selected",
      });
    }

    console.log("Uploading file:", req.file.originalname);
    console.log("Container:", containerClient.containerName);

    const blockBlobClient = containerClient.getBlockBlobClient(
      req.file.originalname
    );

    await blockBlobClient.uploadData(req.file.buffer);
console.log("Blob URL:", blockBlobClient.url);
    console.log("Upload completed successfully!");

    res.status(200).json({
      success: true,
      message: "File uploaded successfully",
    });
  } catch (err) {
    console.error("Upload Error:", err);

    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server running on port ${process.env.PORT || 3000}`);
});

