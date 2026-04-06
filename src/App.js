// import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
import About from './components/About';
import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  const [alert, setAlert] = useState(null);
  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    });
    setTimeout(() => {
      setAlert(null)
    }, 1000);
  }
  return (
    <>
      <BrowserRouter>
        <Navbar title="My react app" about="about Us" />
        <Alert alert={alert} />

        {/* <TextForm showAlerttext={showAlert} titleform="textarea input" />
        <About /> */}

         <Routes>
        <Route path="/" element={<TextForm  showAlerttext={showAlert} titleform="textarea input"/>} />
        <Route path="/about" element={<About />} />
        {/* <Route path="/contact" element={<Contact />} /> */}
      </Routes>

      </BrowserRouter>
    </>
  );
}

export default App;
