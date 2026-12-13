import { GetObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { Injectable } from '@nestjs/common';

@Injectable()
export class StorgaeService {
  private readonly s3: S3Client;
  private readonly bucket = process.env.S3_BUCKET!;
  private readonly IMAGE_BASE_URL = "exercise_images";
  private readonly THUMBNAIL_BASE_URL = "exercise_thumbnails";
  constructor() {
    this.s3 = new S3Client({
      region: process.env.S3_REGION!,
      endpoint: process.env.S3_ENDPOINT!,
      credentials: {
        accessKeyId: process.env.S3_ACCESS_KEY_ID!,
        secretAccessKey: process.env.S3_SECRET_ACCESS_KEY!,
      },
    });
  }

  async createExerciseImageDownloadUrl(key:string){
    const startCommand = new GetObjectCommand({
        Bucket:this.bucket,
        Key: `${this.IMAGE_BASE_URL}/${key}_start.png`
    })
    const endCommand = new GetObjectCommand({
        Bucket:this.bucket,
        Key: `${this.IMAGE_BASE_URL}/${key}_end.png`
    })

    const [startUrl, endUrl] = await Promise.all([
      getSignedUrl(this.s3, startCommand, { expiresIn: 3600 }),
      getSignedUrl(this.s3, endCommand, { expiresIn: 3600 }),
    ]);

    return {startUrl , endUrl};
  }

  async createExerciseThumbnailUrl(keys:string[]){
    const urlPromises: Promise<string>[] = [];
    keys.forEach(key => {
      const command = new GetObjectCommand({
        Bucket: this.bucket,
        Key: `${this.THUMBNAIL_BASE_URL}/${key}_thumbnail.jpg`
      })
      urlPromises.push(getSignedUrl(this.s3 , command , {expiresIn:3600}))
    })
    
    const urls: string[] = await Promise.all([
      ...urlPromises
    ]);

    return urls;
  }
}
