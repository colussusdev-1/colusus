import cloudinary from "../../../config/cloudinary.js";

const uploadBufferToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    if (!buffer) {
      return reject(new Error("No image buffer was provided."));
    }

    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "colossus/blog/covers",
        resource_type: "image",
        type: "upload",
        transformation: [
          {
            quality: "auto",
            fetch_format: "auto",
          },
        ],
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        resolve(result);
      },
    );

    stream.end(buffer);
  });
};

export const uploadBlogCoverImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a cover image to upload.",
      });
    }

    const result = await uploadBufferToCloudinary(req.file.buffer);

    return res.status(201).json({
      success: true,
      message: "Blog cover image uploaded successfully.",
      data: {
        url: result.secure_url,
        publicId: result.public_id,
        width: result.width,
        height: result.height,
        format: result.format,
      },
    });
  } catch (error) {
    next(error);
  }
};