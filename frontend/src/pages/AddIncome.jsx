import { useState } from "react";
import { useNavigate } from "react-router-dom";
import TransactionForm from "../components/TransactionForm";
import { addTransaction } from "../utils/transactionStorage";

const getTodayDate = () => {
  return new Date().toISOString().split("T")[0];
};

function AddIncome() {
  const navigate = useNavigate();

  const [date, setDate] = useState(getTodayDate());
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [notes, setNotes] = useState("");

  const categoryOptions = [
    "Gaji",
    "Bonus",
    "Freelance",
    "Hadiah",
    "Saldo Awal",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!amount || !category || !description) {
      alert("Mohon lengkapi data transaksi terlebih dahulu");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      type: "pemasukan",
      date,
      amount: Number(amount),
      category,
      description,
      notes,
    };

    addTransaction(newTransaction);
    alert("Pemasukan berhasil disimpan");
    navigate("/"); // balik ke dashboard
  };

  return (
    <TransactionForm
      activeType="pemasukan"
      date={date}
      setDate={setDate}
      amount={amount}
      setAmount={setAmount}
      category={category}
      setCategory={setCategory}
      description={description}
      setDescription={setDescription}
      notes={notes}
      setNotes={setNotes}
      categoryOptions={categoryOptions}
      handleSubmit={handleSubmit}
    />
  );
}

export default AddIncome;