import Text from "./components/Text";
import Button from "./components/Button";
import ListGroup from "./components/ListGroup";
import { useState } from "react";

function App() {
  const [items, setItems] = useState<string[]>([]);
  const [text, setText] = useState("");

  return (
    <div>
      <h1>To-Do List</h1>
      <Text text={text} setText={setText} />
      <Button
        onClick={() => {
          setItems([...items, text]);
          setText("");
        }}
      >
        Add
      </Button>
      <ListGroup
        items={items}
        onDelete={(item) => setItems(items.filter((i) => i !== item))}
      />
    </div>
  );
}

export default App;
