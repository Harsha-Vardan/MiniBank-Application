import React, { useState } from "react";

const Transfer = () => {
  const [receiver, setReceiver] = useState("");
  const [amount, setAmount] = useState("");

  const handleTransfer = (e) => {
    e.preventDefault();
    console.log("Transfer to:", receiver, "Amount:", amount);
    alert("Transfer successful (dummy)!");
  };

  return (
    <div className="transfer">
      <h3>Transfer Money</h3>
      <form onSubmit={handleTransfer}>
        <input
          type="text"
          placeholder="Receiver Mobile"
          value={receiver}
          onChange={(e) => setReceiver(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default Transfer;
