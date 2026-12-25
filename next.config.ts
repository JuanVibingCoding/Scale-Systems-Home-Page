import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // El asistente lee los artículos del blog al responder: hay que incluirlos en su función.
  outputFileTracingIncludes: { '/api/chat': ['./src/content/blog/**'] },
  images: { formats: ['image/avif', 'image/webp'] },
};

export default nextConfig;
