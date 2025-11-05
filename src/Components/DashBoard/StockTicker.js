import React, { useEffect, useState } from "react";

const StockTicker = () => {
  const [price, setPrice] = useState(1200);

  useEffect(() => {
    const interval = setInterval(() => {
      setPrice((p) => {
        // ensure `p` is treated as a number (it may become a string after toFixed)
        const prev = Number(p);
        const next = prev + (Math.random() - 0.5) * 10;
        // keep state as a Number to avoid .toFixed being called on a string next time
        return Number(next.toFixed(2));
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="stock-ticker">
      <h3>Real-time Stock Price: ₹{price}</h3>
    </div>
  );
};

export default StockTicker;
