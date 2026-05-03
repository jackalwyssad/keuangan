import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import PrivateRoute from "./components/PrivateRoute";

import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Reset from "./pages/Reset";
import Dashboard from "./pages/Dashboard";
import AddExpense from "./pages/AddExpense";
import AddIncome from "./pages/AddIncome";
import TargetTabungan from "./pages/TargetTabungan";
import JadwalKeuangan from "./pages/JadwalKeuangan";
import Analisis from "./pages/Analisis";
import Lainnya from "./pages/Lainnya";
import Riwayat from "./pages/Riwayat";
import Pengaturan from "./pages/Pengaturan";

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Routes>
          {/* Public */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/reset" element={<Reset />} />

          {/* Protected */}
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/add-transaction" element={<PrivateRoute><AddExpense /></PrivateRoute>} />
          <Route path="/add-expense" element={<PrivateRoute><AddExpense /></PrivateRoute>} />
          <Route path="/add-income" element={<PrivateRoute><AddIncome /></PrivateRoute>} />
          <Route path="/target-tabungan" element={<PrivateRoute><TargetTabungan /></PrivateRoute>} />
          <Route path="/jadwal-keuangan" element={<PrivateRoute><JadwalKeuangan /></PrivateRoute>} />
          <Route path="/analisis" element={<PrivateRoute><Analisis /></PrivateRoute>} />
          <Route path="/lainnya" element={<PrivateRoute><Lainnya /></PrivateRoute>} />
          <Route path="/riwayat" element={<PrivateRoute><Riwayat /></PrivateRoute>} />
          <Route path="/pengaturan" element={<PrivateRoute><Pengaturan /></PrivateRoute>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;