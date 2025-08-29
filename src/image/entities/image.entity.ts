import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Post } from '../../post/entities/post.entity';

@ObjectType()
export class Image {
  id: number;
  
  fileName: string;

  fileKey: string;

  url: string;

  post?: Post;
}