/**
 * Maps supported MIME types to internal content block categories.
 */
export const FILE_TYPE_MAP = {
  "image/png": "image",
  "image/jpeg": "image",
  "image/jpg": "image",
  "image/gif": "image",
  "video/mp4": "video",
  "video/mov": "video",
  "video/avi": "video",
  "application/pdf": "file",
  "application/msword": "file",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "file",
  "application/vnd.ms-excel": "file",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "file",
  "text/csv": "file",
  "text/plain": "file",
};

export const ALLOWED_MIME_TYPES = Object.keys(FILE_TYPE_MAP);

/**
 * Converts Multer file objects into blog content block entries.
 * @param {Express.Multer.File[]} [files=[]]
 * @returns {Array<{ type: string, value: string, name: string }>}
 */
export function mapUploadedFiles(files = []) {
  return files.map((file) => ({
    type: FILE_TYPE_MAP[file.mimetype] || "file",
    value: `/uploads/${file.filename}`,
    name: file.originalname,
  }));
}
