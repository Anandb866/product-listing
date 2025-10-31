import "../../css/button.css";

const Button = ({
  text,
  className,
  onClick,
}: {
  text: string;
  className: string;
  onClick: () => void;
}) => {
  return (
    <button className={"cart-button " + className} onClick={onClick}>
      {text}
    </button>
  );
};

export default Button;
