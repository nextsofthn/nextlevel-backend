import AWS from 'aws-sdk';
import fs from 'fs';
import path from 'path';

const s3Enabled = !!process.env.AWS_ACCESS_KEY_ID && !!process.env.S3_BUCKET;

let s3 = null;
if (s3Enabled) {
  AWS.config.update({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    region: process.env.S3_REGION || 'us-east-1',
  });
  s3 = new AWS.S3();
}

export const uploadFile = async (file) => {
  if (!s3Enabled) {
    // fallback local
    const uploadsDir = path.join(process.cwd(), 'src', 'uploads');
    if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
    const dest = path.join(uploadsDir, file.originalname);
    fs.renameSync(file.path, dest);
    return `/uploads/${file.originalname}`; // servirás esta ruta estática
  }

  const params = {
    Bucket: process.env.S3_BUCKET,
    Key: `${Date.now()}_${file.originalname}`,
    Body: fs.createReadStream(file.path),
    ACL: 'public-read',
  };
  const data = await s3.upload(params).promise();
  // borra archivo temporal
  fs.unlinkSync(file.path);
  return data.Location;
};
