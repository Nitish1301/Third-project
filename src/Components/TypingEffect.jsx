import React, { useEffect, useState } from "react";

const TypingEffect = () => {
  const text = "Typing Master Pro";
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayedText((prev) => prev + text[index]);
      index++;
      if (index === text.length) clearInterval(interval);
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return <h2>{displayedText}</h2>;
};

export default TypingEffect;
