import Link from 'next/link';
import Image from 'next/image';
import { fecha, type BlogPost } from '@/lib/blog';

export default function BlogCard({ post, nivel = 2, pronto }: { post: BlogPost; nivel?: 2 | 3; pronto?: boolean }) {
  const H = `h${nivel}` as 'h2' | 'h3';
  return (
    <Link href={`/blog/${post.slug}`} className="nota">
      <div className="im">
        {post.thumbnail && <Image src={post.thumbnail} alt="" fill priority={pronto} style={{ objectFit: 'cover' }} sizes="(max-width: 900px) 100vw, 400px" />}
      </div>
      <H>{post.title}</H>
      <p className="t2">{post.description}</p>
      <small>{fecha(post.date)}{post.readingTime && `. ${post.readingTime}`}</small>
    </Link>
  );
}
