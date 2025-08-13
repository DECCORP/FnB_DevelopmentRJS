//import logo from './logo.svg';
import './App.css';
import React, { useEffect } from "react";
import { Outlet } from 'react-router-dom';
import { Routes, Route } from "react-router-dom";
import Login from "./Components/Views/Login";
import Home from "./Components/Views/Home";
import { AppProvider } from './Context/AppProvider';
import WB6000 from "./Components/Reports/WB6000";
import EM6000 from "./Components/Reports/EM6000";
import EM5000 from "./Components/Reports/EM5000";
import Frames from "./Components/Entities/Frames/Frames";



function App() {

  useEffect(() => {
    const handleGlobalChange = (e) => {
        if(e.target.type !== "file"){
        const value = e.target.value;
        const replacedValue = value.replaceAll(/[']/g, ' Dead ').replaceAll(/[&]/g, ' Dead ').replaceAll(/[<]/g, ' Dead '); // Thay thế ký tự đặc biệt bằng chuỗi rỗng
        e.target.value = replacedValue;
      }else if(e.target.type=== "file"){
        const value = e.target.value;
        //console.log("e.target File ",e.target.files[0].size);
        if(value.toString().indexOf("\'") >=0 || value.toString().indexOf("\&") >=0 || value.toString().indexOf("\<") >=0){
          e.target.value = null;
          alert("File name entered cann't included special texts: ' & < !!!");
        }else {
          // if(e.target.files[0].size > 25600000){
          //   e.target.value = null;
          //   alert("The size file entered more than 25MB !!!");
          // }
        }
      }     
    };

    window.addEventListener('input', handleGlobalChange);

    // Cleanup event listener khi component unmount
    return () => {
        window.removeEventListener('input', handleGlobalChange);
    };
}, []);

  return (
    <AppProvider>
      <div className='w-full h-full bg-center'>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/Login/:timeout?/" element={<Login />} />
          <Route path="/Home" element={<Home />} />
          <Route path="/WB6000/:session1/:session2/" element={<WB6000 />} />
          <Route path="/EM6000/:session1/:session2/" element={<EM6000 />} />
          <Route path="/EM5000/:session1/:session2/" element={<EM5000 />} />
          <Route path="/Frames/:session1/:session2/:session3/:session4/:session5/" element={<Frames />} /> {/*s1: NameLink, s2: userID, s3:userpassword,s4: 1:hide/0:show header, s5: params (option)  */}
        </Routes>
        {/* onClick={() => window.open("/facebook.com", "_blank")} */}
      </div>
    </AppProvider>
  );
}

export default App;