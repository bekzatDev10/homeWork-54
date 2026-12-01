type Props = {
  handleReset: () => void,
}

const ButtonReset = ({ handleReset }: Props) => {
  return (
    <button
      onClick={handleReset}>
      Reset
    </button>
  );
};

export default ButtonReset;
