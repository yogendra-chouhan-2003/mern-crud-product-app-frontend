import { Route,Routes } from "react-router-dom";
import Home from "./component/Home";
import Update from "./component/Update";


function App() {
  return (<>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/Update/:id" element={<Update/>}></Route>
      </Routes>
  </>)

}

export default App;

