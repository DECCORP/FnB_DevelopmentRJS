import React, { useState, useEffect } from "react";
//import logocmp from '../../Assets/Logo.png';
import { IoMdCloudDownload } from "react-icons/io";
//  import * as Icons from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
import AccessData from "../../../AccessData/AccessData";
import moment from "moment";
import { GrClose } from "react-icons/gr";
import RowFile from "../RowInput/RowFile";
//import { debounce } from "lodash";
//import { useNavigate} from "react-router-dom";
//import FileSaver from 'file-saver';


export default function RowReportWB(props) {
    //const nagative = useNavigate();    
    // const [idsql] = useState(props.data.tb[0].id);
    // const [pwsql] = useState(props.data.tb[0].pw);
    //const [userID] = useState(props.data.tb[0].UserID);
    //const [UserRoles] = useState(props.data.UserRoles);
    //const [userPWD] = useState(props.data.tb[0].MasterTable9);
    // const [FolderUploaded] = useState(props.data.tb[0].FolderUploaded);
    // const [URLDownload] = useState(props.data.tb[0].URLDownload);
    //const [URLUploadFile] = useState(() => { return AccessData.IsDBNULL(props.item.URLUploadFile, "") + "WorkBase/" });
    //const [PathUpload] = useState(()=>{return AccessData.IsDBNULL(props.data.tb[0].UploadFile,"")+"WorkBase/"});
    // const [URLUploadMultiFile] = useState(props.data.tb[0].URLUploadMultiFile);
    // const [ServiceRespCtrFilter] = useState(props.data.tb[0].PathFTPUpload);
    // const [DefaultTicket] = useState(props.data.tb[0].DefaultTicket);
    // const [TicketFileUpload] = useState(props.data.tb[0].TicketFileUpload);
    // const [Employee] = useState(props.data.tb[0].EmployeeNo);
    // const [srcOrder] = useState(props.data.tb[0].SourceCode);
    // const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);
    // const [userRole] = useState(props.data.tb[0].UserID+ "|" + props.data.tb[0].Role);
    // const [Adminstrator] = useState(props.data.tb[0].Adminstrator);
    // const [sessionlog] = useState(props.data.tb[0].sessionlog);
    // const [SRT] = useState(props.data.tb[0].SystemRequestTime);
    // const [SRL] = useState(props.data.tb[0].SystemRequestLogin);
    // const [URLAPI] = useState(AccessData.getURLAPI());
    // const [locationOrder] = useState(props.data.tb[0].LocationCode);
    // const [employeeName] = useState(props.data.tb[0].empName);
    // const [PathCopyFrom] = useState(props.data.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(props.data.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(props.data.tb[0].MobilePathUpload);
    // const [PathExport] = useState(props.data.tb[0].MobilePathExport);
    //URLUploadFile
    const typeimage = ["png", "jpg", "jpeg", "PNG", "JPEG", "JPG", "gif", "GIF"];
    const [params] = useState(props.params);
    const [type] = useState(props.type);
    const [item] = useState(props.item);
    const [ListFile] = useState(props.itemfile);    
    const [fileAct, setFileAct] = useState(null);
    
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
        if(type===222){
            if(ListFile){
                setFileAct(ListFile[0]);
            }
        }
        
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
                    <div className={`headerModal0 ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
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
                        <button className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => CloseModal()}>
                            Close
                        </button>
                        {/* <button className="bg-emerald-500 text-white active:bg-emerald-600 font-bold uppercase text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => setShowModal(false)}>
                            Save Changes
                        </button> */}
                    </div>
                </div>
            );
        }   
        else if(typeModal===222){
            return(
                <div className="flex w-screen h-screen items-center justify-center flex-wrap bg-black">
                    <div className="flex h-8 w-8 items-center justify-center flex-wrap absolute top-2 left-2 cursor-pointer">
                        <GrClose size={26} className={`text-white`} title="Đóng" onClick={() => CloseModal()} />
                    </div>
                    <RowFile {...props} type={2} URLUploadFile={AccessData.IsDBNULL(props.item.URLUploadFile, "")} item={props.itemfile} openView={false} fileAct={fileAct} readOnly={false} HandlerFileAction={HandlerFileAction} params={{ style1: "", style2: "", styleimg: "", styleicon: "" }} />
                </div>
            );
        }  
    }
    const HandlerFileAction = (value,type) => {
    }

    useEffect(() => {
        (async () => {
            
        })();
    }, []);

    return (
        type === 0 ? (
            <div className='flex flex-row flex-wrap w-full p-1 border border-gray-300 rounded-md bg-white shadow-gray-400 shadow-md relative'>
                <div className='flex flex-row w-full min-h-6 items-center'>
                    <label className={`block font-bold text-black text-base max-[500px]:text-[12px]`}>{"[#"+AccessData.IsDBNULL(item.No,"")+"] "+AccessData.IsDBNULL(item.Name,"")}</label>
                </div>
                <div className='flex flex-row w-1/3 max-[900px]:w-full min-h-6 items-center'>
                    <label className={`block font-bold text-black text-sm max-[500px]:text-[10px]`}>{"Loại:"}</label>
                    <label className={`block text-black text-sm px-1 text-wrap max-[500px]:text-[10px]`}>{AccessData.IsDBNULL(item.CategoryName,"")}</label>
                </div>
                <div className='flex flex-row w-1/3 max-[900px]:w-full min-h-6 items-center'>
                    <label className={`block font-bold text-black text-sm max-[500px]:text-[10px]`}>{"Mức độ:"}</label>
                    <label className={`block text-black text-sm px-1 text-wrap max-[500px]:text-[10px]`}>{AccessData.IsDBNULL(item.LevelName,"")}</label>
                </div>
                <div className='flex flex-row w-1/3 max-[900px]:w-full min-h-6 items-center'>
                    <label className={`block font-bold text-black text-sm max-[500px]:text-[10px]`}>{"Leader:"}</label>
                    <label className={`block text-black text-sm px-1 text-wrap max-[500px]:text-[10px]`}>{AccessData.IsDBNULL(item.EmployeeName,"")}</label>
                </div>
                <div className='flex flex-row w-1/3 max-[900px]:w-full min-h-6 items-center'>
                    <label className={`block font-bold text-black text-sm max-[500px]:text-[10px]`}>{"Bắt đầu:"}</label>
                    <label className={`block text-black text-sm px-1 text-wrap max-[500px]:text-[10px]`}>{moment(item.StartingDate).format('DD/MM/yyyy HH:mm')}</label>
                </div>
                <div className='flex flex-row w-1/3 max-[900px]:w-full min-h-6 items-center'>
                    <label className={`block font-bold text-black text-sm max-[500px]:text-[10px]`}>{"Kết thúc:"}</label>
                    <label className={`block text-black text-sm px-1 text-wrap max-[500px]:text-[10px]`}>{moment(item.EndingDate).format('DD/MM/yyyy HH:mm')}</label>
                </div>
                {parseInt(AccessData.IsDBNULL(item.Status, 0)) === 100 ? (
                    <div className='flex flex-row w-1/3 max-[900px]:w-full min-h-6 items-center'>
                        <label className={`block font-bold text-black text-sm max-[500px]:text-[10px]`}>{"Hoàn thành:"}</label>
                        <label className={`block text-black text-sm px-1 text-wrap max-[500px]:text-[10px]`}>{moment(item.CompletedDate).format('DD/MM/yyyy HH:mm')}</label>
                    </div>
                ) : (<></>)}
                {AccessData.IsDBNULL(item.AttFArr, '') !== '' ? (
                    <div className='flex flex-row w-1/3 max-[900px]:w-full min-h-6 items-center'>
                        <label className={`block font-bold text-black text-sm max-[500px]:text-[10px]`}>{"File:"}</label>
                        <div className='flex flex-row px-2' onClick={()=>{OpenModal(222,"","","",ListFile)}}>
                            <IoMdCloudDownload size={26} className={`text-blue-600 cursor-pointer`} title="Nhấn để xem file đính kèm" />
                        </div>
                    </div>
                ) : (<></>)}            
                <div className='flex flex-row w-1/2 max-[900px]:w-full min-h-6 items-center'>
                    <label className={`block font-bold text-black text-sm max-[500px]:text-[10px]`}>{"Dự án:"}</label>
                    <label className={`block text-black text-sm px-1 text-wrap max-[500px]:text-[10px]`}>{AccessData.IsDBNULL(item.ProjectName,"")}</label>
                </div>
                <div className='flex flex-row  w-1/2 max-[900px]:w-full min-h-6 items-center'>
                    <label className={`block font-bold text-black text-sm max-[500px]:text-[10px]`}>{"Nội dung:"}</label>
                    <label className={`block text-black text-sm px-1 text-wrap max-[500px]:text-[10px]`}>{AccessData.IsDBNULL(item.Description,"")}</label>
                </div>
                <div className={`flex flex-row p-1  min-w-24 items-center justify-center rounded absolute min-[501px]:top-1 right-1 max-[500px]:bottom-1 
                    ${parseInt(item.Status) === 404 ? "BoxSt404" :
                    (parseInt(item.Status) === 100 ? "BoxSt100" : ((parseInt(item.Status) === 2 ? "BoxSt2" : ((parseInt(item.Status) === 3 ? "BoxSt3" :
                    ((parseInt(item.Status) === 4 ? "BoxSt4" : (parseInt(item.Status) === 104 ? "BoxSt404" : (parseInt(item.Status) === 105 ? "BoxSt105" : ("text-gray-600 bg-gray-200"))))))))))}`}>
                    <label className={`block text-sm px-1 text-wrap max-[500px]:text-[10px]`}>{AccessData.IsDBNULL(item.StatusName,"")}</label>
                </div>
                {showModal === true ? (
                    <>
                        <div className="modal" id="md1">
                            <div className="modaldiv2">
                                {ReturnModal()}
                            </div>
                        </div>
                        <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                    </>
                ) : (null)}
            </div>
        ) : (<></>)
    );
}
