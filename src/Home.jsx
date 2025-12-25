import React, { useEffect, useState } from "react";
import Nav from "./Nav";
import Category from "./category";
import Menu from "./Menu";
import { CartProvider } from "./CartContext";
import CartPanel from "./CartPanel";
function HomeWrapper() {
  return (
    <CartProvider>
      <Home />
    </CartProvider>
  );
}

function Home() {
  // const [searchTerm, setSearchTerm] = useState("");
  // const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const t = setTimeout(() => setSearchTerm(query), 400);
    return () => clearTimeout(t);
  }, [query]);
  return (
    <>
      <Nav searchQuery={query} setSearchQuery={setQuery} />
      <Category setCategory={setCategory} />
      <Menu category={category} searchTerm={searchTerm} />
      <CartPanel />
      {/* <Nav searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <Category setCategory={setCategory} />
      <Menu category={category} searchTerm={searchTerm} /> */}
    </>
  );
}

export default HomeWrapper;
