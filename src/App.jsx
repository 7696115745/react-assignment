import { BrowserRouter as Router, Route, Routes } from "react-router"
import SignupForm from "./auth/SignupForm"
export default function App() {
  return (
    <div className="">
      <Router>
        <Routes>
          <Route path="/" element={<SignupForm />} />
        </Routes>
      </Router>
    </div>

  )
}
