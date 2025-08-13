import React, {useState,useEffect} from 'react';
import img32 from '../Assets/32.png';
import logocmp from '../Assets/Logo.png';
import { useNavigate, useParams} from "react-router-dom";
import '../../App.css';
import AccessData from '../../AccessData/AccessData';
import { GrClose } from "react-icons/gr";
// import axios from 'axios';
// import { debounce } from "lodash";
import moment from 'moment';
//import Loading2 from '../Assets/Loading2.gif';
import { Loading } from '../Common';
//import Home from "./Home";
//import { useAppContext } from '../../Context/AppProvider';

export default function Login(props) {    
    //const [windowWidth] = useState(window.innerWidth);
    const [windowHeight] = useState(window.innerHeight);
    const nagative = useNavigate();
    const params = useParams();
    const [username, setUsername] = useState('');
    const [userpassword,setUserpassword] = useState('');    
    //const { setPar } = useAppContext();
   
    const SIGNIN = async () =>{
        setLoading(true);
        let check = 0 ;
        let error = '';
        if(AccessData.IsDBNULL(username,'')===''){
            check = 1;
            error += 'Bạn chưa nhập tài khoản???\r\n';
        }
        if(AccessData.IsDBNULL(userpassword,'')===''){
            check = 1;
            error += 'Bạn chưa nhập mật khẩu???\r\n';
        }
        if (check > 0) {
            OpenModal(0, "Login fail", error, "e", null);
        }else{
            let h = await AccessData.GetAuthentication(username,userpassword);
            if (h) {                
                let list = h.value[0];
                // sql.AppendLine(" SELECT TOP 1 u.[RowID],u.[User ID] [UserID],u.[MasterTable9] [MasterTable9],isnull(u.[MasterTable8],'') [Role],u.[Employee No_] [EmployeeNo],s.[id],s.[pw],u.[GroupTable11] [bgcolor],");
                // sql.AppendLine(" u.[Source Code] [SourceCode],u.[Name],u.[Responsibility Center] [ResponsibilityCenter],u.[Location Code] [LocationCode],isnull(s.[SystemRequestLogin],0) [SystemRequestLogin],");
                // sql.AppendLine(" ISNULL(e.[Name],'') as [EmployeeName],s.[Mobile Path Copy From] [MobilePathCopyFrom],s.[PageRecord] [PageRecord],s.[Ticket File Upload] [TicketFileUpload],");
                // sql.AppendLine(" u.[Source Code Manager] [SourceCodeManager],u.[Responsibility Center Manager] [ResponsibilityCenterManager],u.[Location] [Location],isnull(u.[Adminstrator] ,0) [Adminstrator], ");
                // sql.AppendLine(" s.[Mobile Path Export] [MobilePathExport],s.[Mobile Path Upload] [MobilePathUpload],s.[Mobile Path Copy To] [MobilePathCopyTo],isnull(s.[SystemRequestTime],0) [SystemRequestTime],");
                // sql.AppendLine(" ISNULL((SELECT TOP 1 [User ID] FROM [User Setup] WHERE [MasterTable7] = N'1'),'') as [DefaultTicket],e.[Department],u.[Active],s.[URLQRCode],s.[PhysicalPathQRCode],u.[QRCodeFile],");
                // sql.AppendLine(" s.[URLUploadFile],s.[Path] [UploadFile],s.[PathFTPUpload],s.[FolderUploaded],s.[URLDownload],s.[URLUploadMultiFile],u.[Service Resp_ Ctr_ Filter] [ServiceRespCtrFilter]");
                // sql.AppendLine(" FROM [User Setup] u WITH(NOLOCK) RIGHT JOIN [System Setup] s WITH(NOLOCK) ON 1=1 LEFT JOIN [Employee] e WITH(NOLOCK) ON u.[Employee No_]=e.[No_]");
                // sql.AppendLine(" WHERE u.[User ID] = N'" + rsid + "' AND u.[MasterTable9] = N'" + rspw + "' ");
                if(list === "F01"){
                    OpenModal(0,"Error","Vui lòng kiểm tra lại user name đã sai????","e",null);
                }else if(list === "F02"){  
                    OpenModal(0,"Error","Vui lòng kiểm tra lại password đã sai????","e",null);
                }else if(list === "F03"){
                    OpenModal(0,"Error","Sai tài khoản hoặc mật khẩu, vui lòng kiểm tra lại????","e",null);
                }else if(list === "F04"){
                    OpenModal(0,"Error","Vui lòng liên hệ quản trị kiểm tra lại người dùng","e",null);
                }else{
                    if(list && list.length > 0){
                        let sessionlog = moment(new Date()).format('yyyy/MM/DD HH:mm:ss');
                        let act = parseInt(list[0].Active);
                        if (act === 104) {
                            OpenModal(0, "Login fail", "104. Your id " + username + " isn't active???. You need contact administrator.\r\n", "e", null);
                        } else {
                            (async () => {
                                // let h2 = await AccessData.CreateLogin(list[0].SystemRequestLogin, AccessData.ReturnFileNameNotSpecialChar(username) + ".txt", 0, sessionlog);                               
                                // if (h2) {
                                //     let p = parseInt(h2.value[0]);
                                    let h3 = await AccessData.GetMenuUser(list[0].id,list[0].pw,list[0].UserID);
                                    let rol = h3.value[0];
                                    //if (p === 100) {
                                        let par = ({ text: 'Home page', tb: list, sessionlog: sessionlog, UserRoles: rol, syscolor: null });
                                        //setPar(par); 
                                        //props.handlePostParamsAgain(par);
                                    nagative("/Home", { state: { params: par } });
                                    // } else {
                                    //     OpenModal(0, "Login fail", "1. Error create Login.???\r\n", "e", null);
                                    // }
                                // } else {
                                //     OpenModal(0, "Login fail", "2. Error create Login.???\r\n", "e", null);
                                // }
                            })();
                        }
                    }
                }
            }            
        } 
        setLoading(false);     
    }
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [typeModal, setTypeModal] = useState('');
    const [typeWModal, setTypeWModal] = useState('');
    const [titleModal, setTitleModal] = useState('');
    const [contentModal, setContentModal] = useState('');
    const OpenModal = (type,title,content,typeW,item) =>{
        setShowModal(true);
        setTypeModal(type);
        setTitleModal(title);
        setContentModal(content);
        setTypeWModal(typeW.toLowerCase());
    }
    const CloseModal = () =>{
        setShowModal(false);
        setTypeModal('');
        setTitleModal('');
        setContentModal('');
        setTypeWModal('');
    }
    const ReturnModal = () =>{
        if(typeModal===0){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal0 ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#00bd26]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseModal()}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal0">
                        <p className="leading-relaxed text-wrap">
                            {contentModal}
                        </p>
                    </div>
                    <div className="footerModal0">
                        <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => CloseModal()}>
                            Close
                        </button>
                    </div>
                </div>
            );
        } else if(typeModal===404){//Logout
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();nagative("/");}}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentModal}
                        </p>
                    </div>
                    <div className="footerModal">
                        <button className="text-[#0013ba] background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {CloseModal();nagative("/");}}>
                            Ok
                        </button>
                    </div>
                </div>
            );
        } 
    }
    useEffect(() => {        
        //window.location.reload(true);
        //console.log("2",AccessData.FormatCurrency(200000,1,"VN"));
        if(params){
            if(parseInt(params.timeout)===404){
                OpenModal(404,"Session timeout","You have not used the system for a long time, you need to log in again.!!!","w",null);
            }else if(parseInt(params.timeout)===414 || parseInt(params.timeout)===424 || parseInt(params.timeout)===434 || parseInt(params.timeout)===444){
                OpenModal(404,"Session Exprided","Your account have logged in other device, you need to log in again.!!!","w",null);
            }
        }
    }, []);

    return (
        <div className="flex h-auto" >                       
            <div className="h-screen w-screen" >
                <img className='h-screen w-screen' src={img32} alt='' />
            </div>       
            <div className="h-screen w-screen absolute inset-0 justify-center self-center items-center grid grid-rows-11" >
                <div className="flex h-full w-screen row-span-2 justify-center">
                    {windowHeight<400?(
                        <img className='h-[40px] w-[120px] mt-1' src={logocmp} alt=''/>
                    ):(
                        <img className='h-[60px] w-[180px] mt-5' src={logocmp} alt=''/>
                    )}                   
                </div>
                <div className="flex h-full w-screen row-span-8 justify-center">
                    <div className="h-[300px] w-[350px] bg-[#00000040] rounded-[10px] drop-shadow-2xl grid grid-rows-4">
                        <div className="flex w-full self-center items-center justify-center">
                            <p className="text-[#fff] font-bold text-[24px]">SIGN INTO YOUR ACCOUNT</p>
                        </div>
                        <div className="w-full row-span-2 grid grid-rows-2 self-center items-center">
                            <div className="flex w-full h-[65px] justify-center self-center contents-center">
                                <div className="flex h-[42px] w-[300px]">
                                    <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border rounded-e-0 border-gray-300 rounded-s-md dark:bg-gray-600 dark:text-gray-400 dark:border-gray-600">
                                        <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M10 0a10 10 0 1 0 10 10A10.011 10.011 0 0 0 10 0Zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 13a8.949 8.949 0 0 1-4.951-1.488A3.987 3.987 0 0 1 9 13h2a3.987 3.987 0 0 1 3.951 3.512A8.949 8.949 0 0 1 10 18Z" />
                                        </svg>
                                    </span>
                                    <input type="text" id="username" className="rounded-none rounded-e-lg bg-gray-50 border text-gray-900 focus:ring-blue-500 focus:border-blue-500 block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 outline-blue-600" placeholder="username"
                                    onChange={(e)=>{setUsername(e.target.value)}}/>
                                </div>
                            </div>
                            <div className="flex w-full h-[65px] justify-center self-center contents-center">
                                <div className="flex h-[42px] w-[300px]">
                                    <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border rounded-e-0 border-gray-300 rounded-s-md dark:bg-gray-600 dark:text-gray-400 dark:border-gray-600">
                                        <svg className="w-4 h-4 text-gray-500 dark:text-white" aria-hidden="true" fill="currentColor" viewBox="0 0 16 20">
                                            <path d="M14 7h-1.5V4.5a4.5 4.5 0 1 0-9 0V7H2a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2Zm-5 8a1 1 0 1 1-2 0v-3a1 1 0 1 1 2 0v3Zm1.5-8h-5V4.5a2.5 2.5 0 1 1 5 0V7Z" />
                                        </svg>
                                    </span>
                                    <input type="password" id="password" className="rounded-none rounded-e-lg bg-gray-50 border text-gray-900 focus:ring-blue-500 focus:border-blue-500 block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 outline-blue-600" placeholder="password"
                                    onChange={(e)=>{setUserpassword(e.target.value)}}/>
                                </div>
                            </div>
                        </div>
                        <div className="w-full h-full flex">
                            <div className="flex w-full h-full justify-center">
                                <button type="button" className="h-[42px] w-[300px] text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-bold rounded-lg text-[22px] dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
                                    onClick={()=>{SIGNIN();}}>SIGN IN</button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="h-full w-screen"></div>
            </div> 
            {showModal === true ? (
                <>
                    <div className="modal">
                        <div className="modaldiv2">
                            {ReturnModal()}
                        </div>
                    </div>
                    <div className="opacity-20 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)}   
            {loading === true && showModal === false ? (
               <Loading />
            ) : (null)}  
        </div>
    );
}
