"use client";

interface QRCodeProps {
  url: string;
  size?: number;
  alt?: string;
  className?: string;
}

/** Código QR generado via api.qrserver.com (gratuito, sin dependencias) */
export function QRCode({ url, size = 180, alt = "QR Code", className = "" }: QRCodeProps) {
  const encodedUrl = encodeURIComponent(url);
  const src = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodedUrl}`;

  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={`rounded-xl border-2 border-slate-600 bg-white p-2 shadow-lg ${className}`}
      loading="lazy"
    />
  );
}
