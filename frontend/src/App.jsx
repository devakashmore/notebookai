import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Authprovider } from "./context/AuthContext"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Home from "./pages/Home"
import Profile from "./pages/Profile"
import ProtectedRoutes from "./components/ProtectedRoute"

const App = () => {
  return (
    <BrowserRouter>
      <Authprovider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={<ProtectedRoutes />}>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Routes>
      </Authprovider>
    </BrowserRouter>
  )
}

export default App