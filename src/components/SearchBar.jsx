import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchBar() {
  const [text, setText] = useState("");
  const navigate = useNavigate();

  const handleEnter = (e) => {
    if (e.key === "Enter" && text.trim().length > 0) {
      navigate(`/resultados?search=${text}`);
    }
  };

  return (
    <input
      className="search"
      placeholder="Buscar apuntes, título, autor…"
      value={text}
      onChange={(e) => setText(e.target.value)}
      onKeyDown={handleEnter}
    />
  );
}

export default SearchBar;
