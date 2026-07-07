interface Props {
  text?: string;
  setText: (text: string) => void;
}

const Text = ({ text, setText }: Props) => {
  return (
    <input
      className="form-control border border-subtle"
      style={{ backgroundColor: "var(--bs-info-bg-subtle)" }}
      value={text}
      onChange={(e) => setText(e.target.value)}
    />
  );
};

export default Text;
