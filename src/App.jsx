import React, { useEffect, useMemo, useState } from "react";
import ResultPage from "./pages/ResultPage";
import PaymentPage from "./pages/PaymentPage";
import TransferPage from "./pages/TransferPage";
import Dashboard from "./pages/Dashboard";
import UpdateNisabRate from "./pages/UpdateNisabRate";
import "./styles/App.css";

export default function App() {
  const defaultResult = {
    zakatAmount: 500,
    nisabStatus: "Eligible",
    method: "Working Capital",
  };

  const [page, setPage] = useState("dashboard");

  const [result, setResult] = useState(defaultResult);

  const [payment, setPayment] = useState({
    paymentId: "PAY-2026-001",
    amount: 500,
    gateway: "FPX / Online Banking",
    status: "Pending",
  });

  const [transfer, setTransfer] = useState({
    transferId: "TRF-2026-001",
    bankName: "Maybank",
    zakatOrganization: "Kelantan Zakat Organization",
    status: "Pending",
  });

  const [nisabData, setNisabData] = useState({
    year: 2026,
    value: 29370.05,
    prevValue: 28050.0,
    goldPrice: 345.53,
  });

  const [nisabHistory, setNisabHistory] = useState([
    {
      id: "NSB-2024",
      effectiveDate: "01/01/2024",
      goldPrice: 320.0,
      nisabValue: 27200.0,
      status: "Expired",
      updatedBy: "Admin",
      active: false,
    },
    {
      id: "NSB-2025",
      effectiveDate: "01/01/2025",
      goldPrice: 330.0,
      nisabValue: 28050.0,
      status: "Expired",
      updatedBy: "Admin",
      active: false,
    },
    {
      id: "NSB-2026",
      effectiveDate: "01/01/2026",
      goldPrice: 345.53,
      nisabValue: 29370.05,
      status: "Active",
      updatedBy: "Admin",
      active: true,
    },
  ]);

  useEffect(() => {
    const savedResult = localStorage.getItem("zakat-result");
    if (savedResult) {
      const parsedResult = JSON.parse(savedResult);
      setResult(parsedResult);
      setPayment((prev) => ({
        ...prev,
        amount: parsedResult.zakatAmount,
      }));
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem("zakat-result", JSON.stringify(result));
    alert("Calculation result saved successfully.");
  };

  const handleReset = () => {
    localStorage.removeItem("zakat-result");

    setResult({
      zakatAmount: 0,
      nisabStatus: "Not calculated",
      method: "Working Capital",
    });

    setPayment({
      paymentId: "PAY-2026-001",
      amount: 0,
      gateway: "FPX / Online Banking",
      status: "Pending",
    });

    setTransfer({
      transferId: "TRF-2026-001",
      bankName: "Maybank",
      zakatOrganization: "Kelantan Zakat Organization",
      status: "Pending",
    });

    setPage("result");
    alert("Calculation has been reset.");
  };

  const handleProceedToPayment = () => {
    setPayment((prev) => ({
      ...prev,
      amount: result.zakatAmount,
    }));
    setPage("payment");
  };

  const handlePaymentSuccess = () => {
    setPayment((prev) => ({
      ...prev,
      status: "Success",
    }));

    setTransfer((prev) => ({
      ...prev,
      status: "Success",
    }));

    setPage("transfer");
  };

  const handleBackToResult = () => {
    setPage("result");
  };

  const handleUpdateNisab = (payload) => {
    setNisabHistory((prev) => {
      const updatedPrev = prev.map((item) => ({
        ...item,
        active: false,
        status: item.status === "Active" ? "Expired" : item.status,
      }));

      const newItem = {
        id: `NSB-${payload.year}`,
        effectiveDate: `01/01/${payload.year}`,
        goldPrice: Number(payload.goldPrice),
        nisabValue: Number(payload.value),
        status: "Active",
        updatedBy: "Admin",
        active: true,
      };

      return [...updatedPrev, newItem];
    });

    setNisabData((prev) => ({
      year: Number(payload.year),
      value: Number(payload.value),
      prevValue: prev.value,
      goldPrice: Number(payload.goldPrice),
    }));

    alert("Nisab updated successfully.");
  };

  const handleDeleteNisab = (id) => {
    setNisabHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const users = [
    {
      id: "U001",
      name: "Ali",
      email: "ali@example.com",
      status: "Active",
      registeredAt: "2026-01-15",
    },
    {
      id: "U002",
      name: "Sara",
      email: "sara@example.com",
      status: "Active",
      registeredAt: "2026-02-11",
    },
    {
      id: "U003",
      name: "John",
      email: "john@example.com",
      status: "Inactive",
      registeredAt: "2026-02-19",
    },
  ];

  const calculations = [
    {
      id: "C001",
      name: "Ali",
      method: result.method,
      amount: result.zakatAmount,
      status: "Completed",
      createdAt: "2026-04-10",
    },
    {
      id: "C002",
      name: "Sara",
      method: "Income",
      amount: 300,
      status: "Completed",
      createdAt: "2026-04-12",
    },
  ];

  const payments = [
    {
      id: payment.paymentId,
      name: "Ali",
      gateway: payment.gateway,
      amount: payment.amount,
      status: payment.status,
      paidAt: "2026-04-19",
    },
    {
      id: "PAY-2026-002",
      name: "Sara",
      gateway: "FPX",
      amount: 300,
      status: "Success",
      paidAt: "2026-04-15",
    },
  ];

  const activities = [
    {
      id: 1,
      type: "success",
      title: "Payment completed",
      subtitle: "Ali completed zakat payment successfully.",
    },
    {
      id: 2,
      type: "calc",
      title: "New calculation created",
      subtitle: "A zakat calculation record was added.",
    },
    {
      id: 3,
      type: "nisab",
      title: "Nisab updated",
      subtitle: "Admin updated the current nisab rate.",
    },
  ];

  const successfulPayments = payments.filter(
    (p) => p.status === "Success"
  ).length;
  const pendingPayments = payments.filter((p) => p.status === "Pending").length;
  const totalUsers = users.length;

  const zakatThisYear = useMemo(() => {
    return payments
      .filter((p) => p.status === "Success")
      .reduce((sum, p) => sum + Number(p.amount), 0);
  }, [payments]);

  return (
    <>
      {page === "dashboard" && (
        <Dashboard
          currentNisab={nisabData}
          currentNisabUpdatedAt={`01/01/${nisabData.year}`}
          totalUsers={totalUsers}
          zakatThisYear={zakatThisYear}
          successfulPayments={successfulPayments}
          pendingPayments={pendingPayments}
          users={users}
          calculations={calculations}
          payments={payments}
          activities={activities}
          onGoNisab={() => setPage("nisab")}
          onGoResult={() => setPage("result")}
        />
      )}

      {page === "nisab" && (
        <UpdateNisabRate
          data={nisabData}
          history={nisabHistory}
          onUpdate={handleUpdateNisab}
          onDelete={handleDeleteNisab}
          onGoDashboard={() => setPage("dashboard")}
          onGoNisab={() => setPage("nisab")}
        />
      )}

      {page === "result" && (
        <div className="app-shell">
          <ResultPage
            result={result}
            onSave={handleSave}
            onReset={handleReset}
            onProceed={handleProceedToPayment}
          />
        </div>
      )}

      {page === "payment" && (
        <div className="app-shell">
          <PaymentPage
            payment={payment}
            onPay={handlePaymentSuccess}
            onBack={handleBackToResult}
          />
        </div>
      )}

      {page === "transfer" && (
        <div className="app-shell">
          <TransferPage
            transfer={transfer}
            onBack={() => setPage("dashboard")}
          />
        </div>
      )}
    </>
  );
}