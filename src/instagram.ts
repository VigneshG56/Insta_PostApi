import axios from "axios";
import * as dotenv from "dotenv";
dotenv.config();

const INSTAGRAM_ACCOUNT_ID = process.env.INSTAGRAM_ACCOUNT_ID;
const INSTAGRAM_ACCESS_TOKEN = process.env.INSTAGRAM_ACCESS_TOKEN;

export async function postImageToInstagram(caption: string, imageUrl: string) {
  try {
    // Step 1: Create media container
    const createRes = await axios.post(
      `https://graph.facebook.com/v18.0/${INSTAGRAM_ACCOUNT_ID}/media`,
      null,
      {
        params: {
          image_url: imageUrl,
          caption,
          access_token: INSTAGRAM_ACCESS_TOKEN,
        },
      }
    );

    const creationId = createRes.data.id;

    // Step 2: Publish the media
    const publishRes = await axios.post(
      `https://graph.facebook.com/v18.0/${INSTAGRAM_ACCOUNT_ID}/media_publish`,
      null,
      {
        params: {
          creation_id: creationId,
          access_token: INSTAGRAM_ACCESS_TOKEN,
        },
      }
    );

    return publishRes.data;
  } catch (err: any) {
    console.error(
      "Instagram Image Post Error:",
      err.response?.data || err.message
    );
    throw err;
  }
}

export async function postVideoToInstagram(caption: string, videoUrl: string) {
  try {
    // Step 1: Create media container for video
    const createRes = await axios.post(
      `https://graph.facebook.com/v18.0/${INSTAGRAM_ACCOUNT_ID}/media`,
      null,
      {
        params: {
          media_type: "REELS",
          video_url: videoUrl,
          caption,
          access_token: INSTAGRAM_ACCESS_TOKEN,
        },
      }
    );

    const creationId = createRes.data.id;

    // Step 2: Poll for media status until it's ready
    const maxRetries = 10;
    const delay = 5000; // 5 seconds
    let attempt = 0;
    let status = "IN_PROGRESS";

    while (attempt < maxRetries) {
      const statusRes = await axios.get(
        `https://graph.facebook.com/v18.0/${creationId}`,
        {
          params: {
            fields: "status_code",
            access_token: INSTAGRAM_ACCESS_TOKEN,
          },
        }
      );

      status = statusRes.data.status_code;

      if (status === "FINISHED") {
        break;
      } else if (status === "ERROR") {
        throw new Error("Video processing failed.");
      }

      attempt++;
      await new Promise((resolve) => setTimeout(resolve, delay));
    }

    if (status !== "FINISHED") {
      throw new Error("Video processing timed out.");
    }

    // Step 3: Publish the video
    const publishRes = await axios.post(
      `https://graph.facebook.com/v18.0/${INSTAGRAM_ACCOUNT_ID}/media_publish`,
      null,
      {
        params: {
          creation_id: creationId,
          access_token: INSTAGRAM_ACCESS_TOKEN,
        },
      }
    );

    return publishRes.data;
  } catch (err: any) {
    console.error(
      "Instagram Video Post Error:",
      err.response?.data || err.message
    );
    throw err;
  }
}
