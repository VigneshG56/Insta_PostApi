import express, { Request, Response } from "express";
import multer from "multer";
import { postImageToInstagram, postVideoToInstagram } from "./instagram";

const app = express();
const upload = multer(); // Using memory storage

// Middleware for parsing JSON and URL-encoded form bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Route to handle image post request
app.post("/post-image", upload.none(), async (req: Request, res: Response) => {
  try {
    const { caption, imageUrl } = req.body;

    if (!caption || !imageUrl) {
      return res.status(400).json({ error: "Missing caption or imageUrl" });
    }

    const result = await postImageToInstagram(caption, imageUrl);
    res.json({ message: "Image posted successfully", result });
  } catch (error) {
    console.error("Image Post Error:", error);
    res.status(500).json({ error: "Image post failed" });
  }
});

// Route to handle video post request
app.post("/post-video", upload.none(), async (req: Request, res: Response) => {
  try {
    const { caption, videoUrl } = req.body;

    if (!caption || !videoUrl) {
      return res.status(400).json({ error: "Missing caption or videoUrl" });
    }

    const result = await postVideoToInstagram(caption, videoUrl);
    res.json({ message: "Video posted successfully", result });
  } catch (error) {
    console.error("Video Post Error:", error);
    res.status(500).json({ error: "Video post failed" });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
