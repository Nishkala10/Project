import React, { useEffect, useState } from "react";

function Home() {
  const [text, setText] = useState("");
  const message = "Bring Flavor to Every Dish";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(message.substring(0, i + 1));
      i++;
      if (i === message.length) clearInterval(interval);
    }, 70);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="home">
      <div className="home-text">
        <h2>{text}</h2>
        <p>Freshly sourced spices from the best farms—delivered straight to your kitchen.</p>
        <button className="explore-btn">Explore Products</button>
      </div>
    </section>
  );
}

export default Home;
