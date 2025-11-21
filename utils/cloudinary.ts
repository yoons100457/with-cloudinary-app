import cloudinary from "cloudinary";

let configuredCloudinary = null;
if (process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME) {
  cloudinary.v2.config({
    cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
  configuredCloudinary = cloudinary;
} else {
  console.warn("Cloudinary is not configured. Please set NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME in your .env.local file. Functionality relying on Cloudinary will not work.");
}

export default configuredCloudinary;
