type ButtonProps = {
  onClick: () => void;
  label: string;
  disabled?: boolean;
}

export const Button = ({ label, onClick, disabled }: ButtonProps) => {
  return (
    <button onClick={onClick} style={{ width: '50px', height: '30px' }} disabled={disabled}>
      {label}
    </button>
  );
};