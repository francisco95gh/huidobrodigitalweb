import Image, { type ImageProps } from "next/image";

type ContainedImageProps = Omit<ImageProps, "fill" | "style"> & {
  className?: string;
};

export function ContainedImage({
  className = "",
  alt,
  ...props
}: ContainedImageProps) {
  return (
    <Image
      {...props}
      alt={alt}
      unoptimized
      className={`block h-auto max-w-full object-contain ${className}`}
      style={{
        width: "86%",
        height: "auto",
        marginInline: "auto",
        objectFit: "contain",
      }}
    />
  );
}
