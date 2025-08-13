import React,{  useEffect } from "react";//useState,
import logocmp from '../../Assets/Logo.png';
import { useParams } from "react-router-dom";
import AccessData from "../../../AccessData/AccessData";
//import { useNavigate} from "react-router-dom";


export default function NavbarE(props) {
    //const nagative = useNavigate();
    const params = useParams();
   
    useEffect(() => { 
        (async () => {
        })();   
        
    }, []);
    return(
        <nav className={`bg-[#dbedff] max-md:bg-[#fff]`}>
            <div className="flex items-center font-medium justify-around max-h-[40px]">
                <div className={`mr-auto relative items-center w-screen h-[40px] flex justify-between z-30`}>
                    <img src={logocmp} alt="Logo menu" title="You are using DWAPP" className="cursor-pointer w-[80px] h-[25px] ml-1"/>                   
                </div> 
                {AccessData.IsDBNULL(params.session2, 0) === 0 ?
                    <div className={`flex items-center h-[40px] right-2 absolute z-40`}>
                        <a href="/" className="text-sm text-blue-800 underline hover:text-blue-500" title="Đăng nhập">{"Đăng nhập"}</a>
                    </div>
                    : <></>}
            </div>
        </nav>
    );
}
