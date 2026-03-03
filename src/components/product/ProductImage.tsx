interface Props {
  src: string;
  alt: string;
}

export default function ProductImage({ src, alt }: Props) {
  return (
    <div className="sticky top-[90px] self-start">
      <div
        className="w-full overflow-hidden"
        style={{ aspectRatio: '3/4', backgroundColor: '#E6E6E6' }}
      >
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          style={{ transition: 'opacity 0.3s ease' }}
        />
      </div>
    </div>
  );
}
