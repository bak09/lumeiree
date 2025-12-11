import Image from "next/image";

const ProductImage = ({ src, alt = "product image", width, height, className = "", style = {}, ...props }) => {
  // fallback
  const fallback = "/assets/img/product/product-1.jpg";

  let imageSrc = src;

  // приводим путь к lowercase для безопасности
  if (typeof imageSrc === "string" && imageSrc.startsWith("/assets")) {
    imageSrc = imageSrc.toLowerCase();
  }

  // fallback если путь пустой или null
  if (!imageSrc || imageSrc === "null" || imageSrc === "undefined") {
    imageSrc = fallback;
  }

  // логирование
  console.log("Loading image:", imageSrc);

  return (
    <Image
      src={imageSrc}
      alt={alt}
      width={width}
      height={height}
      className={className}
      style={style}
      unoptimized={true} // обязательно для локальных путей
      {...props}
    />
  );
};

export default ProductImage;
