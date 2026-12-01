type Props = {
  attems: number
}

const CounterAttems = ({ attems }: Props) => {
  return (
    <p>
      Attems: {attems}
    </p>
  );
};

export default CounterAttems;
