import "../css/product.css";

const Thumbnail = ({ src, alt }: { src: string; alt: string }) => {
  return <img className="img-thumbnail" src={src} alt={alt} />;
};

export default Thumbnail;
