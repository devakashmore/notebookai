import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Authprovider } from "./context/AuthContext"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Home from "./pages/Home"
import Profile from "./pages/Profile"
import ProtectedRoutes from "./components/ProtectedRoute"
import CreateNote from "./pages/CreateNote"
import EditNote from "./pages/EditNote"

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
            <Route path="/notes/create" element={<CreateNote />} />
            <Route path="/notes/edit/:id" element={<EditNote />} /></Route>
        </Routes>
      </Authprovider>
    </BrowserRouter>
  )
}

export default App