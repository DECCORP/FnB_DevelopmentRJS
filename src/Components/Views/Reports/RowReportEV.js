import React, { useState, useEffect } from "react";
//import logocmp from '../../Assets/Logo.png';
// import { IoMdCloudDownload } from "react-icons/io";
//  import * as Icons from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
import AccessData from "../../../AccessData/AccessData";
import { FaUserCircle } from "react-icons/fa";
import _ from "lodash";
// import moment from "moment";
// import { GrClose } from "react-icons/gr";
// import RowFile from "../RowInput/RowFile";
//import { debounce } from "lodash";
//import { useNavigate} from "react-router-dom";
//import FileSaver from 'file-saver';


export default function RowReportEV(props) {
    //const nagative = useNavigate();    
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    //const [userID] = useState(props.data.tb[0].UserID);
    //const [UserRoles] = useState(props.data.UserRoles);
    //const [userPWD] = useState(props.data.tb[0].MasterTable9);
    // const [FolderUploaded] = useState(props.data.tb[0].FolderUploaded);
    // const [URLDownload] = useState(props.data.tb[0].URLDownload);
    const [URLUploadFile] = useState(() => { return AccessData.IsDBNULL(props.data.tb[0].URLUploadFile, "") + "EmployeeInfo/" });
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
    // const typeimage = ["png", "jpg", "jpeg", "PNG", "JPEG", "JPG", "gif", "GIF"];
    //const [params] = useState(props.params);
    //const [type] = useState(props.type);
    //const [item] = useState(props.item);
    //const [ListFile] = useState(props.itemfile);    
    // const [fileAct, setFileAct] = useState(null);
    
    // const [showModal, setShowModal] = useState(false);
    // const [typeModal, setTypeModal] = useState('');
    // const [typeWModal, setTypeWModal] = useState('');
    // const [titleModal, setTitleModal] = useState('');
    // const [contentModal, setContentModal] = useState('');
    // const OpenModal = (type,title,content,typeW,item) =>{
    //     setShowModal(true);
    //     setTypeModal(type);
    //     setTitleModal(title);
    //     setContentModal(content);
    //     setTypeWModal(typeW.toLowerCase());
    //     // if(type===222){
    //     //     if(ListFile){
    //     //         setFileAct(ListFile[0]);
    //     //     }
    //     // }
        
    // }
    // const CloseModal = () =>{
    //     setShowModal(false);
    //     setTypeModal('');
    //     setTitleModal('');
    //     setContentModal('');
    //     setTypeWModal('');
    // }
    // const ReturnModal = () =>{
    //     if(typeModal===0){
    //         return(
    //             <div className="modaldiv3">
    //                 <div className={`headerModal0 ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => CloseModal()}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                 <div className="bodyModal0">
    //                     <p className="leading-relaxed text-wrap">
    //                         {contentModal}
    //                     </p>
    //                 </div>
    //                 <div className="footerModal0">
    //                     <button className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={() => CloseModal()}>
    //                         Close
    //                     </button>
    //                     {/* <button className="bg-emerald-500 text-white active:bg-emerald-600 font-bold uppercase text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={() => setShowModal(false)}>
    //                         Save Changes
    //                     </button> */}
    //                 </div>
    //             </div>
    //         );
    //     }   
    //     // else if(typeModal===222){
    //     //     return(
    //     //         <div className="flex w-screen h-screen items-center justify-center flex-wrap bg-black">
    //     //             <div className="flex h-8 w-8 items-center justify-center flex-wrap absolute top-2 left-2 cursor-pointer">
    //     //                 <GrClose size={26} className={`text-white`} title="Đóng" onClick={() => CloseModal()} />
    //     //             </div>
    //     //             <RowFile {...props} type={2} URLUploadFile={AccessData.IsDBNULL(props.item.URLUploadFile, "")} item={props.itemfile} openView={false} fileAct={fileAct} readOnly={false} HandlerFileAction={HandlerFileAction} params={{ style1: "", style2: "", styleimg: "", styleicon: "" }} />
    //     //         </div>
    //     //     );
    //     // }  
    // }
    // const HandlerFileAction = (value,type) => {
    // }
    
    const [listDef, setListDef] = useState([]);
    //const [PageF, setPageF] = useState(1);
    const [ListRecord, setListRecord] = useState(0);
    const GetListDef = async (vcode) => {
        props.setLoading(true);
        let strSQL = " ";
        strSQL = " SELECT * FROM [ViewDMeetingVoteDetailResult] ";
        strSQL += " WHERE [VoteCode] = N'"+vcode+"' ";
        strSQL += " ORDER BY [DocumentNo],[VoteCode],[OptionCode],[UserID],[UserName],[EmpName]  ";
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            setListDef(list);
            setListRecord(parseInt(list.length));
        }
        props.setLoading(false);
    }


    useEffect(() => {
        (async () => {
           await GetListDef(AccessData.IsDBNULL(props.VoteCode,""));
        })();
    }, []);

    return (
        props.type === 0 ? (
            <div className='flex flex-row flex-wrap w-full content-start'>
                {ListRecord > 0?
                    listDef.map((item, i) => {
                        let checkPr = 0; 
                        let OpCode = AccessData.IsDBNULL(item.OptionCode,""); 
                        let OpName = AccessData.IsDBNULL(item.OptionName,""); 
                        let UName = AccessData.IsDBNULL(item.UserName,"");
                        let UImg = AccessData.IsDBNULL(item.Picture,""); 
                        if(UName===""){
                            UName = AccessData.IsDBNULL(item.EmpName,item.UserID);
                        }
                        if(i > 0){
                            let prCode = AccessData.IsDBNULL(listDef[i-1].OptionCode,""); 
                            if(OpCode!==prCode){
                                checkPr = 1; 
                            }
                        }
                        //console.log(checkPr);
                        if(i === 0 || checkPr===1){//First or Difference
                            let list1 = listDef.filter((e, index) => {return AccessData.IsDBNULL(e.OptionCode,"")===OpCode && AccessData.IsDBNULL(e.UserID,"")!==""});
                            let l1l = parseInt(list1.length);
                            return(
                                <>
                                    <div key={i} className='flex flex-row flex-wrap w-full item-center h-7 px-2 py-2 relative mt-2'>
                                        <label className='colnowrap text-sm font-semibold text-gray-400 bg-white z-40'>{OpName +" (" + l1l +")"}</label>
                                        <div className='flex flex-row flex-wrap w-[98%] item-center h-[1px] bg-gray-200 absolute z-30 top-5'></div>
                                    </div>
                                    {AccessData.IsDBNULL(item.UserID, "") !== "" ?
                                        <div key={"i" + i} className='flex flex-row max-[500px]:w-full w-1/3 h-9 px-2 py-2 relative'>
                                            <div className='flex flex-row z-40'>
                                                {UImg === "" ?
                                                    <FaUserCircle className="text-gray-400" size={36} />
                                                    :
                                                    <img src={`${URLUploadFile}${UImg}`} alt={"image1workbase"} className={`block w-9 h-9 object-contain rounded-full`} />
                                                }
                                            </div>
                                            <div className='flex flex-row h-8 w-full pl-10 pr-1 item-center absolute z-30'>
                                                <label className='block text-wrap text-ellipsis overflow-hidden text-xs font-semibold text-black content-center'>{UName}</label>
                                            </div>
                                        </div>
                                    : <></>}
                                </>
                            )
                        }else{
                            if (AccessData.IsDBNULL(item.UserID, "") !== "") {
                                return (
                                    <div key={i} className='flex flex-row max-[500px]:w-full w-1/3 h-9 px-2 py-2 relative'>
                                        <div className='flex flex-row z-40'>
                                            {UImg === "" ?
                                                <FaUserCircle className="text-gray-400" size={36} />
                                                :
                                                <img src={`${URLUploadFile}${UImg}`} alt={"image1workbase"} className={`block w-9 h-9 object-contain rounded-full`} />
                                            }
                                        </div>
                                        <div className='flex flex-row h-8 w-full pl-10 pr-1 item-center absolute z-30'>
                                            <label className='block text-wrap text-ellipsis overflow-hidden text-xs font-semibold text-black content-center'>{UName}</label>
                                        </div>
                                    </div>
                                )
                            }
                        }
                    })
                :
                <></>}
                <>{/* {showModal === true ? (
                    <>
                        <div className="modal" id="md1">
                            <div className="modaldiv2">
                                {ReturnModal()}
                            </div>
                        </div>
                        <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                    </>
                ) : (null)} */}</>
            </div>
        ) : (<></>)
    );
}
