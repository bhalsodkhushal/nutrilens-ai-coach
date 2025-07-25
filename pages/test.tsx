import { useState } from "react";

export default function Home() {
  const [result, setResult] = useState("");

  const handleClick = async () => {
    const res = await fetch("/api/openai-image");
    const data = await res.json();
    setResult(data.text || "Error");
  };

  return (
    <div>
      <button onClick={handleClick}>Analyze Image</button>
      <p>{result}</p>
    </div>
  );
}
