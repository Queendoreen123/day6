import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Signup from "./signup";
import Signin from "./signin";
import PrivateRoute from "./PrivateRoute";
import OrdersAdminAll from "./orders";

function App() {
  return (
    <Router>
      <Routes>
        {/* Redirect root to signup */}
        <Route path="/" element={<Navigate to="/signup" />} />

        {/* Protected route */}
        <Route element={<PrivateRoute />}>
          <Route path="/order-admin" element={<OrdersAdminAll />} />
        </Route>

        {/* Public routes */}
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/orders" element={<OrdersAdminAll/>}/>
      </Routes>
    </Router>
  );
}

export default App;