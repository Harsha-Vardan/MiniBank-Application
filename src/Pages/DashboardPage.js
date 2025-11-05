import React from "react";
import Balance from "../Components/DashBoard/Balance";
import Transfer from "../Components/DashBoard/Transfer";
import StockTicker from "../Components/DashBoard/StockTicker";

const DashboardPage = () => {
  return (
    <div className="dashboard">
      <h2>Welcome, User!</h2>
      <Balance />
      <Transfer />
      <StockTicker />
    </div>
  );
};

export default DashboardPage;
