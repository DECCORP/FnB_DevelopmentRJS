import React, { useState, useEffect } from "react";
//import logocmp from '../../Assets/Logo.png';
//  import { TfiMenu } from "react-icons/tfi";
//  import { GrClose } from "react-icons/gr";
import { IoIosTrash } from "react-icons/io";
import { FaEye, FaDownload } from "react-icons/fa";
//import { MdOutlineFileUpload } from "react-icons/md";
//  import { MdKeyboardDoubleArrowUp } from "react-icons/md";
//  import { MdKeyboardDoubleArrowDown } from "react-icons/md";
//  import * as Icons from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsBuildings } from "react-icons/bs";
import AccessData from "../../../AccessData/AccessData";
import { CiFileOn } from "react-icons/ci";
import { debounce } from "lodash";
//import { useNavigate} from "react-router-dom";
import FileSaver from 'file-saver';


export default function RowFile(props) {
    //const nagative = useNavigate();    
    // const [idsql] = useState(props.data.tb[0].id);
    // const [pwsql] = useState(props.data.tb[0].pw);
    //const [userID] = useState(props.data.tb[0].UserID);
    //const [UserRoles] = useState(props.data.UserRoles);
    //const [userPWD] = useState(props.data.tb[0].MasterTable9);
    // const [FolderUploaded] = useState(props.data.tb[0].FolderUploaded);
    // const [URLDownload] = useState(props.data.tb[0].URLDownload);
    const [URLUploadFile] = useState(() => { 
        if(parseInt(props.type) === 1){
            return AccessData.IsDBNULL(props.data.tb[0].URLUploadFile, "") + "WorkBase/"
        }else if(parseInt(props.type) === 2){
            return AccessData.IsDBNULL(props.URLUploadFile, "") + "WorkBase/"
        }else{
            return "";
        }
     });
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
    const [params] = useState(props.params);
    const [type] = useState(props.type);
    const [item] = useState(props.item);
    const typeimage = ["png", "jpg", "jpeg", "PNG", "JPEG", "JPG", "gif", "GIF"];

    const [readOnly] = useState(props.readOnly);
    const [openView] = useState(props.openView);
    const [fileAct, setFileAct] = useState(props.fileAct);
    const [openWhover, setOpenWhover] = useState(false);
    const [ListFile, setListFile] = useState(() => {
        return AccessData.GetListFile(props.item);
    });
    const [fileTypeAct, setFileTypeAct] = useState(()=>{
        if(AccessData.IsDBNULL(props.fileAct, null)!==null){
            return AccessData.IsDBNULL(props.fileAct.FileName, "").split(".").pop().trim();
        }        
    });
    const [fileNameAct, setFileNameAct] = useState(()=> {
        if (AccessData.IsDBNULL(props.fileAct, null) !== null) {
            
            return AccessData.IsDBNULL(props.fileAct.FileName, "");
        }
    });
    const [fileDescriptionAct, setFileDescriptionAct] = useState(()=> {
        if (AccessData.IsDBNULL(props.fileAct, null) !== null) {
            return AccessData.IsDBNULL(props.fileAct.Description, "");
        }
    });
    //const [fileTypeAct, setFileTypeAct] = useState("");
    //const [fileNameAct, setFileNameAct] = useState("");
    //const [fileDescriptionAct, setFileDescriptionAct] = useState("");

    //console.log("fileTypeAct",fileTypeAct);
    const ChangeFile = (it) => {
        if (it !== "" && item) {
            const nd = item.filter((item) => {
                return item.FileName === it;
            })
            if (nd) {
                //props.HandlerRowFileAction(nd,1);
                setFileTypeAct(AccessData.IsDBNULL(nd[0].FileName, "").split(".").pop().trim());
                setFileNameAct(AccessData.IsDBNULL(nd[0].FileName, ""));
                setFileDescriptionAct(AccessData.IsDBNULL(nd[0].Description, ""));
            }
        }

    }
    const DownloadFile = async (url, fn) => {
        FileSaver.saveAs(url,fn);
    };

    // const [w, setW] = useState("w-[54px]");
    // const [h, setH] = useState("h-[54px]");
    // const getImage = async (path) => {
    //     if(AccessData.IsDBNULL(path,"")!==""){
    //         Image.getSize(path, (w, h) => {
    //             let a = "h-[" + h + "px]";
    //             let b = "w-[" + w + "px]";
    //             setH(a);
    //             setW(b);
    //         }, (err) => {
    //             //console.log('err....', err);
    //         })
    //     }
    // }
    const [pos, setPos] = useState({ x: 0, y: 0, scale: 1 });



    useEffect(() => {
        (async () => {
            if (parseInt(props.type) === 1 || parseInt(props.type) === 2) {
                if (props.item) {
                    setListFile(() => {
                        return AccessData.GetListFile(props.item);
                    });
                }
                if (props.fileAct.length >0) {
                    let item = props.fileAct;
                    setFileTypeAct(AccessData.IsDBNULL(item.FileName, "").split(".").pop().trim());
                    setFileNameAct(AccessData.IsDBNULL(item.FileName, ""));
                    setFileDescriptionAct(AccessData.IsDBNULL(item.Description, ""));
                }
            }
        })();
    }, []);

    return (
        type === 0 ? (
            <div className={`flex z-40 relative justify-center items-center`} onMouseOver={() => { setOpenWhover(true) }} onMouseLeave={() => { setOpenWhover(false) }}>
                <div className={`flex flex-wrap absolute z-50 w-32 h-32 justify-around rounded-md pt-2 ${openWhover === true ? "bg-[#00000099] left-auto" : "left-[100%] hidden"}`}>
                    {typeimage.includes(item.type) && openView === true ? (
                        <div className={`flex z-50 w-9 h-9 justify-center items-center bg-[#ffffff90] rounded-full cursor-pointer`}
                            title="Mở file" onClick={() => { props.HandlerFileAction(AccessData.IsDBNULL(item.name, ""), 0) }}>
                            <FaEye size={22} color='#fff' />
                        </div>
                    ) : (<></>)}
                    {readOnly === false ? (
                        <div className={`flex z-50 w-9 h-9 justify-center items-center bg-[#ffffff90] rounded-full cursor-pointer`}
                            title="Xóa file" onClick={() => { props.HandlerFileAction(AccessData.IsDBNULL(item.name, ""), 1) }}>
                            <IoIosTrash size={22} color='#fff' />
                        </div>
                    ) : (<></>)}
                </div>
                {typeimage.includes(item.type) ? (
                    <div className={`${params.style1 !== "" ? params.style1 : "flex p-2"}`}>
                        <img className={`${params.styleimg !== "" ? params.styleimg : `rounded-md w-32 h-32 border border-gray-500`}`} src={`data:image/jpeg;base64,${item.base64URL}`} />
                    </div>
                ) : (
                    <div className={`${params.style1 !== "" ? params.style1 : "flex p-2"}`}>
                        <div className={`${params.style2 !== "" ? params.style2 : "flex flex-col w-32 h-32 rounded-md bg-gray-200 justify-center items-center border border-gray-500"}`}>
                            <CiFileOn size={35} className={`${params.styleicon !== "" ? params.styleicon : "text-gray-400"}`} />
                            <div className={`${params.style2 !== "" ? params.style2 : "flex w-28 p-2 rounded-md justify-center items-center"}`}>
                                <label className={`text-black text-ellipsis text-[11px] block overflow-hidden`}>{AccessData.IsDBNULL(item.name, "")}</label>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        ) : (
            type === 1 || type === 2 ? (
                <div className={`flex flex-row w-full h-full`}>
                    <div className={`flex flex-col w-[calc(100vw-150px)] max-w-[calc(100vw-150px)] max-[850px]:w-[calc(100vw-100px)] max-[850px]:max-w-[calc(100vw-100px)] h-full p-1 border-r border-gray-300`}>
                        <div className={`flex flex-row w-8 h-8 justify-center items-center absolute left-2 top-12`}>
                        <FaDownload size={16} className={`text-white cursor-pointer`} title="Tải về máy" onClick={debounce(()=>{DownloadFile(URLUploadFile+fileNameAct,fileNameAct);},1000)}/>
                        </div>
                        <div className={`flex flex-row w-full h-5/6 max-[400px]:h-4/5 justify-center items-center`}>
                            {fileAct ? (
                                !typeimage.includes(fileTypeAct) ? (
                                    <div className={`flex flex-col w-[200px] h-[200px] justify-center items-center bg-gray-200`}>
                                        <div className={`flex w-28 p-1 rounded-md justify-center items-center`}>
                                            <label className={`text-black font-medium text-ellipsis text-[13px] block overflow-hidden`}>{"." + fileTypeAct}</label>
                                        </div>
                                        <CiFileOn size={35} className={`text-gray-400`} />
                                        <div className={`flex w-28 p-1 rounded-md justify-center items-center`}>
                                            <label className={`text-black text-ellipsis text-[11px] block overflow-hidden`}>{fileNameAct}</label>
                                        </div>
                                    </div>
                                ) : (
                                    <div className={`flex flex-col w-full h-full justify-center items-center overflow-auto`}>
                                        <img src={`${URLUploadFile}${fileNameAct}`} alt={"image1workbase"} className={`w-[100vw] h-[100vh] object-contain`} />
                                    </div>
                                )
                            ) : (<></>)}
                        </div>
                        <div className={`flex flex-row w-full h-1/6 max-[400px]:h-1/5 justify-center items-end`}>
                            <label className={`text-white text-wrap text-[13px] block p-2 bg-gray-500 w-full text-center`}>{fileDescriptionAct}</label>
                        </div>
                    </div>
                    <div className={`flex flex-wrap w-[150px] h-full max-[850px]:w-[100px] content-start justify-center pb-1 pr-2 overflow-auto`}>
                        {ListFile && ListFile.map((item, i) => {
                            let name = AccessData.IsDBNULL(item.filename, "");
                            let type = AccessData.IsDBNULL(item.filetype, "");
                            if (!typeimage.includes(type)) {
                                return (
                                    <div key={i + 1} className={`flex flex-col w-32 h-32 max-[850px]:w-20 max-[850px]:h-20 px-1 pt-1 cursor-pointer z-30`}
                                        onClick={debounce(() => { ChangeFile(name); }, 500)}>
                                                     
                                        {fileNameAct === name ? (
                                            <div className={` w-[120px] h-32 max-[850px]:w-20 max-[850px]:h-20 bg-[#00000080] rounded-md absolute border-4 border-blue-500`}></div>
                                        ) : (<></>)}
                                        <div key={i + 1} className={`flex flex-col w-full h-full justify-center items-center bg-gray-200 rounded-md`}>
                                            <div className={`flex w-28 p-1 rounded-md justify-center items-center`}>
                                                <label className={`text-black font-medium text-ellipsis text-[13px] block overflow-hidden`}>{"." + type}</label>
                                            </div>
                                            <CiFileOn size={35} className={`text-gray-400`} />
                                            <div className={`${params.style2 !== "" ? params.style2 : "flex w-28 p-1 rounded-md justify-center items-center"}`}>
                                                <label className={`text-black text-ellipsis text-[11px] block overflow-hidden`}>{name}</label>
                                            </div>
                                        </div>       
                                    </div>
                                );
                            } else {
                                return (
                                    <div key={i + 1} className={`flex flex-col w-32 h-32 max-[850px]:w-20 max-[850px]:h-20 px-1 pt-1 justify-center items-center cursor-pointer`}
                                        onClick={debounce(() => { ChangeFile(name); }, 500)}>              
                                        {fileNameAct === name ? (
                                            <div className={` w-32 h-32 max-[850px]:w-20 max-[850px]:h-20 bg-[#00000080] rounded-md absolute border-4 border-blue-500`}></div>
                                        ) : (<></>)}
                                        <img src={`${URLUploadFile}${name}`} alt={"imageworkbase" + i} className={`w-32 h-32 max-[850px]:w-20 max-[850px]:h-20 rounded-md `} />
                                    </div>
                                );
                            }
                        })}
                    </div>
                </div>
            ) : (<></>)
        )
    );
}
