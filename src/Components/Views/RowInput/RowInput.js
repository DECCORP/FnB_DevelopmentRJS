import { useState, useEffect } from "react";
//import logocmp from '../../Assets/Logo.png';
//  import { TfiMenu } from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
//  import { FaSignOutAlt } from "react-icons/fa";
import { MdOutlineCheckBoxOutlineBlank, MdOutlineFileUpload } from "react-icons/md";
import { IoMdCheckbox } from "react-icons/io";
//  import { MdKeyboardDoubleArrowUp } from "react-icons/md";
//  import { MdKeyboardDoubleArrowDown } from "react-icons/md";
//  import * as Icons from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsBuildings } from "react-icons/bs";
import AccessData from "../../../AccessData/AccessData"; 
//import { useNavigate} from "react-router-dom";
// import { debounce } from "lodash";
import { Select } from "antd";
import { useRef } from "react";
//import {MdOutlineCheckBoxOutlineBlank} from "react-icons/md";
import CurrencyInput from "react-currency-input-field";
// import { CiFileOn } from "react-icons/ci";
//import RowFile from "./RowFile";

export default function RowInput(props) {
    //const nagative = useNavigate();    
    // const [idsql] = useState(props.data.tb[0].id);
    // const [pwsql] = useState(props.data.tb[0].pw);
    //const [userID] = useState(props.data.tb[0].UserID);
    //const [UserRoles] = useState(props.data.UserRoles);
    //const [userPWD] = useState(props.data.tb[0].MasterTable9);
    // const [FolderUploaded] = useState(props.data.tb[0].FolderUploaded);
    // const [URLDownload] = useState(props.data.tb[0].URLDownload);
    // const [URLUploadFile] = useState(props.data.tb[0].PathFTPUpload);
    // const [PathFTPUpload] = useState(props.data.tb[0].PathFTPUpload);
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
    const [valueinput,setValueinput] = useState();
    const inputRef = useRef(null);
    const [Filetype] = useState(AccessData.IsDBNULL(props.Filetype,null));   //array

    const handleChangeFile = (e) => {
        //props.HandlerChange(null, params.type);
        if (params.multiple === true) {
            const files = Array.from(e.target.files);
            if (files.length > 0) {
                let checkEntendFile = false;
                for (const file of files) {
                    if (file.size > 26214400) {
                        OpenNotic(0, "Lỗi", "Tệp tin không được vượt quá 25Mb\r\n", 'e', null);
                        checkEntendFile = true;
                        break;
                    }
                    if (parseInt(Filetype.length) > 0 && !Filetype.includes(file.name.split(".").pop())) {
                        let a = "";
                        for (let i = 0; i < Filetype.length; i++) {
                            if (i > 0) {
                                a += ", " + Filetype[i];
                            } else {
                                a = Filetype[i];
                            }
                        }
                        a = "[" + a + "]";
                        OpenNotic(0, "Lỗi", "Tệp tin không không đúng định dạng.\r\n" + a, 'e', null);
                        checkEntendFile = true;
                        break;
                    }
                    if (checkEntendFile) return;
                    Promise.all(
                        files.map((file) => {
                            return AccessData.convertToBase64(file);
                        })
                    ).then((result) => {
                        //let re = ({ base64URL: [], name: [], file: [] });
                        const fileObjs = result.map((base64, index) => ({
                          base64URL: base64,
                          name: files[index].name,
                          type: files[index].name.split(".").pop(),
                          file:files[index]                        
                        }));
                        //let e = Object.keys(fileObjs).map((key) => [key, fileObjs[key]]);
                        setValueinput(fileObjs);
                        props.HandlerChange(fileObjs, params.type);
                    })
                    .catch((err) => {
                        // console.log(err);
                        OpenNotic(0, "Lỗi", "Tệp tin không xác định\r\n", 'e', null);
                    });
                }
            }
        } else {
            const file = e.target.files[0];
            if (!file) return null;
            if (file.size > 26214400) {
                OpenNotic(0, "Lỗi", "Tệp tin không được vượt quá 25Mb\r\n", 'e', null);
                return null;
            }
            //console.log("Filetype   ",Filetype);
            if (parseInt(Filetype.length) > 0 && !Filetype.includes(file.name.split(".").pop())) {
                let a = "";
                for (let i = 0; i < Filetype.length; i++) {
                    if (i > 0) {
                        a += ", " + Filetype[i];
                    } else {
                        a = Filetype[i];
                    }
                }
                a = "[" + a + "]";
                OpenNotic(0, "Lỗi", "Tệp tin không không đúng định dạng.\r\n" + a, 'e', null);
                return;
            }
            AccessData.convertToBase64(file)
                .then((result) => {
                    let re = ([{ base64URL:result, name:file.name,type:file.name.split(".").pop(), file: file }]); 
                    setValueinput(re);
                    props.HandlerChange(re, params.type);
                    inputRef.current.value = null;
                })
                .catch((err) => {
                    OpenNotic(0, "Lỗi", "Không xác định.\r\n" + err, 'e', null);
                    //console.log(err);
                });
        }
    };
    //const typeimage = ["png", "jpg", "jpeg", "PNG", "JPEG", "JPG", "gif", "GIF"];
    // const ReturnLayoutFile = () => {
    //     if(valueinput){
    //         for(let i=0;i<valueinput.length;i++){
    //             let item = valueinput[i];
    //             let type = AccessData.IsDBNULL(item.type,""); 
    //             let name = AccessData.IsDBNULL(item.name,"");
    //             return (
    //                 <div key={i + 1} className={`flex`}>
    //                     <RowFile {...props} type={0} item={item} params={{style1:"",style2:"",styleimg:"",styleicon:""}}/>
    //                 </div>
    //             );                        
               
    //         }            
    //     }
    // }

    const [showNotic, setShowNotic] = useState(false);
    const [typeNotic, setTypeNotic] = useState(0);
    const [typeWNotic, setTypeWNotic] = useState('');
    const [titleNotic, setTitleNotic] = useState('');
    const [contentNotic, setContentNotic] = useState('');
    const OpenNotic = (type,title,content,typeW,item) =>{
        setShowNotic(true);
        setTypeNotic(type);
        setTitleNotic(title);
        setContentNotic(content);
        setTypeWNotic(typeW.toLowerCase());
    }
    const CloseNotic = () =>{
        setShowNotic(false);
        setTypeNotic(0);
        setTitleNotic('');
        setContentNotic('');
        setTypeWNotic('');
    }
    const ReturnNotic = () => {
        if (typeNotic === 0 || typeNotic === 1) {
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWNotic === 'e' ? ("bg-[#ff0000]") : (typeWNotic === 'w' ? ("bg-[#fab237]") : (typeWNotic === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWNotic !== '' ? ("text-[#fff]") : (null)}`}>{titleNotic}</h3>
                        {typeNotic === 1 ? (
                            <button className="btnCloseModal"
                                onClick={() => { CloseNotic(); props.HandlerWorkingLine(0); }}> <GrClose size={18} color={typeNotic !== '' ? ("#fff") : ("#787878")} />
                            </button>
                        ) : (
                            <button className="btnCloseModal"
                                onClick={() => CloseNotic()}> <GrClose size={18} color={typeNotic !== '' ? ("#fff") : ("#787878")} />
                            </button>
                        )}
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentNotic}
                        </p>
                    </div>
                    <div className="footerModal">
                        {typeNotic === 1 ? (
                            <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={() => { CloseNotic(); props.HandlerWorkingLine(0); }}>
                                Close
                            </button>
                        ) : (
                            <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={() => CloseNotic()}>
                                Close
                            </button>
                        )}

                    </div>
                </div>
            );
        }
    }

    useEffect(() => { 
        (async () => {
            
        })();
    }, []);

    return(
        <>
            {type === 0 ? (//1 Row 1 Column ${params.require !== "" ? params.require : "block md:text-left mb-1 md:mb-0 pr-4 text-[13px] text-red-600"} 
                <div className={`${params.bgstyle1 && params.bgstyle1 !== "" ? params.bgstyle1 : "flex md:items-end mb-2 w-1/3 py-1 max-md:w-full z-40"}`}>
                    <div className={`${params.bgstyle2 && params.bgstyle2 !== "" ? params.bgstyle2 : "w-1/4 pl-2 self-end"}`}>
                        {params.require && params.require !== "" ? (
                            <div className={`${params.stylerequire && params.stylerequire !== "" ? params.stylerequire :"flex flex-row pr-4 mb-1 md:mb-0"}`}>
                                <label className={`${params.titlestyle && params.titlestyle !== "" ? params.titlestyle : "block text-[13px]"}`}>{params.title}</label>
                                <label className={`block text-[13px] text-red-600`}>{params.require}</label>
                            </div>
                        ) : (
                            <label className={`${params.titlestyle && params.titlestyle && params.titlestyle !== "" ? params.titlestyle : "block md:text-left mb-1 md:mb-0 pr-4 text-[13px] text-wrap"}`}>{params.title}</label>
                        )} 
                    </div>
                    <div className={`${params.bgstyle3 && params.bgstyle3 !== "" ? params.bgstyle3 : `w-3/4 px-1 min-h-9 ${params.readOnly === true && params.kind !== "select" ? "bg-gray-200" : "bg-white"}`}`}>
                        {params.kind === "lable" ? (
                            <label className={`${params.inputstyle && params.inputstyle !== "" ? params.inputstyle : "block md:text-left mb-1 md:mb-0 pr-3 font-medium text-black py-1 pl-1"}`}>{props.valueinput}</label>
                        ) : (<></>)}
                        {params.kind === "input" ? (
                            <input spellCheck="false" readOnly={params.readOnly?params.readOnly:false} className={`${params.inputstyle && params.inputstyle !== "" ? params.inputstyle : "inputnoborder border-[#d6d6d6] border-b focus:border-[#8ad3fb] focus:border-[2px]"} ${params.borderfull!==""? params.borderfull :""}`} id={`${params.id !== "" ? params.id : "inline00" +params.type}`}
                                type="text" value={props.valueinput} onChange={(e) => { props.HandlerChange(e.target.value, params.type); }} />
                        ) : (<></>)}
                        {params.kind === "decimal" ? (
                            // <input readOnly={params.readOnly?params.readOnly:false} className={`${params.inputstyle && params.inputstyle !== "" ? params.inputstyle : "inputnoborder border-[#d6d6d6] border-b focus:border-[#8ad3fb] focus:border-[2px] text-right"} ${params.borderfull!==""? params.borderfull:""}`} id={`${params.id !== "" ? params.id : "inline00" +params.type}`}
                            //     type="number" value={parseFloat(props.valueinput)} onChange={(e) => { props.HandlerChange(e.target.value, params.type); }} />
                            <CurrencyInput readOnly={params.readOnly?params.readOnly:false} className={`${params.inputstyle && params.inputstyle !== "" ? params.inputstyle : "inputnoborder border-[#d6d6d6] border-b focus:border-[#8ad3fb] focus:border-[2px] text-right"} ${params.borderfull!==""? params.borderfull:""}`} id={`${params.id !== "" ? params.id : "inline00" +params.type}`}
                                value={parseInt(props.valueinput)} decimalsLimit={params.toFixed?params.toFixed:2}
                                onValueChange={(value, name, values) => { props.HandlerChange(value, params.type); }}/>
                        ) : (<></>)}
                        {params.kind === "int" ? (
                            // <input readOnly={params.readOnly?params.readOnly:false} className={`${params.inputstyle && params.inputstyle !== "" ? params.inputstyle : "inputnoborder border-[#d6d6d6] border-b focus:border-[#8ad3fb] focus:border-[2px] text-right"} ${params.borderfull!==""? params.borderfull:""}`} id={`${params.id !== "" ? params.id : "inline00" +params.type}`}
                            //     type="number" value={parseInt(props.valueinput)} onChange={(e) => { props.HandlerChange(e.target.value, params.type); }} />
                            <CurrencyInput readOnly={params.readOnly?params.readOnly:false} className={`${params.inputstyle && params.inputstyle !== "" ? params.inputstyle : "inputnoborder border-[#d6d6d6] border-b focus:border-[#8ad3fb] focus:border-[2px] text-right"} ${params.borderfull!==""? params.borderfull:""}`} id={`${params.id !== "" ? params.id : "inline00" +params.type}`}
                                value={parseInt(props.valueinput)} decimalsLimit={0}
                                onValueChange={(value, name, values) => { props.HandlerChange(value, params.type); }}/>
                        ) : (<></>)}
                        {params.kind === "date" ? (
                            <input readOnly={params.readOnly?params.readOnly:false} className={`${params.inputstyle && params.inputstyle !== "" ? params.inputstyle : "inputnoborder border-[#d6d6d6] border-b focus:border-[#8ad3fb] focus:border-[2px]"} ${params.borderfull!==""? params.borderfull:""}`} id={`${params.id !== "" ? params.id : "inline00" +params.type}`}
                                type="date" onKeyDown={(e) => e.preventDefault()} value={props.valueinput} onChange={(e) => { props.HandlerChange(e.target.value, params.type); }} />
                        ) : (<></>)}
                        {params.kind === "datetime" ? (
                            <input readOnly={params.readOnly?params.readOnly:false} className={`${params.inputstyle && params.inputstyle !== "" ? params.inputstyle : "inputnoborder border-[#d6d6d6] border-b focus:border-[#8ad3fb] focus:border-[2px]"} ${params.borderfull!==""? params.borderfull:""}`} id={`${params.id !== "" ? params.id : "inline00" +params.type}`}
                                type="datetime-local" onKeyDown={(e) => e.preventDefault()} value={props.valueinput} onChange={(e) => { props.HandlerChange(e.target.value, params.type); }} />
                        ) : (<></>)}
                        {params.kind === "textarea" ? (
                            <textarea rows={1} spellCheck="false" readOnly={params.readOnly?params.readOnly:false} className={`${params.inputstyle && params.inputstyle !== "" ? params.inputstyle : "inputnoborder border-[#d6d6d6] border-b focus:border-[#8ad3fb] focus:border-[2px] content-start"} ${params.borderfull!==""? params.borderfull:""}`} id={`${params.id !== "" ? params.id : "inline00" +params.type}`}
                                type="textarea" value={props.valueinput} onChange={(e) => { props.HandlerChange(e.target.value, params.type); }} />
                        ) : (<></>)}
                        {params.kind === "file" ? (
                            <>
                                <label htmlFor={`${params.id !== "" ? params.id : "filename"}`} className="flex items-center cursor-pointer w-32">
                                    <MdOutlineFileUpload className="w-5 h-5 text-blue-600" />
                                    <span className="ml-1 text-blue-600 text-[13px]">{"Tải file lên"}</span>
                                </label>
                                <input id={`${params.id !== "" ? params.id : "filename"}`} name={`${params.id !== "" ? params.id : "filename"}`} 
                                    readOnly={params.readOnly?params.readOnly:false} className={`${params.inputstyle && params.inputstyle !== "" ? params.inputstyle : "inputnoborder border-[#d6d6d6] border-b focus:border-[#8ad3fb] focus:border-[2px] content-end"} ${params.borderfull !== "" ? params.borderfull : ""}`} 
                                    type="file" value={props.valueinput} ref={inputRef} multiple={params.multiple} 
                                    onChange={(e) => { handleChangeFile(e); }} />
                            </>
                        ) : (<></>)}
                        {params.kind === "select" ? (
                            <div className={`relative mt-auto w-full`} >
                                <Select disabled={params.readOnly} allowClear={params.allowClear?params.allowClear:false} mode={params.mode} showSearch={params.showSearch?params.showSearch:false} optionFilterProp="children"
                                    className={`${params.inputstyle && params.inputstyle !== "" ? params.inputstyle : "w-full flex-wrap"} 
                                    ${params.borderfull !== "" ? params.borderfull : ""}`} maxTagCount={params.mode==="multiple" ?0:1}
                                    id={params.id} value={params.mode==="multiple" ? (props.valueinput ? props.valueinput.toString().toString().replace(/,/g, "|").split('|') : []):props.valueinput} onChange={(value) => { props.HandlerChange(params.mode==="multiple" ? (value.toString().replace(/,/g, "|")):value,  params.type); }} >
                                    {props.List && props.List.map(({ label, value }) => (
                                        <Select.Option value={value} key={value}>{label}</Select.Option>
                                    ))}
                                </Select >                                
                            </div>
                        ) : (<></>)}
                        {params.kind === "selectwitem" ? (
                            <div className="relative mt-auto w-full" >
                                <Select disabled={params.readOnly} allowClear={params.allowClear?params.allowClear:false} mode={params.mode} showSearch={params.showSearch?params.showSearch:false} optionFilterProp="children"
                                    className={`${params.inputstyle && params.inputstyle !== "" ? params.inputstyle : "w-full flex-wrap"} ${params.borderfull !== "" ? params.borderfull : ""}`} maxTagCount={params.mode==="multiple" ?0:1}
                                    id={params.id} value={params.mode==="multiple" ? (props.valueinput ? props.valueinput.toString().toString().replace(/,/g, "|").split('|') : []):props.valueinput} onChange={(value,item) => { props.HandlerChange(params.mode==="multiple" ? (value.toString().replace(/,/g, "|")):value,  params.type,item); }} >
                                    {props.List && props.List.map(({ label, value, item }) => (
                                        <Select.Option value={value} item={item} key={value}>{label}</Select.Option>
                                    ))}
                                </Select >                                
                            </div>
                        ) : (<></>)}
                        {params.kind === "selectwitemrow" ? (
                            <div className="relative mt-auto w-full" >
                                <Select disabled={params.readOnly} allowClear={params.allowClear?params.allowClear:false} mode={params.mode} showSearch={params.showSearch?params.showSearch:false} optionFilterProp="children"
                                    className={`${params.inputstyle && params.inputstyle !== "" ? params.inputstyle : "w-full flex-wrap"} ${params.borderfull !== "" ? params.borderfull : ""}`} maxTagCount={params.mode==="multiple" ?0:1}
                                    id={params.id} value={params.mode==="multiple" ? (props.valueinput ? props.valueinput.toString().toString().replace(/,/g, "|").split('|') : []):props.valueinput} onChange={(value,item) => { props.HandlerChange(params.mode==="multiple" ? (value.toString().replace(/,/g, "|")):value,  params.type,params.itemparams,item); }} >
                                    {props.List && props.List.map(({ label, value, item }) => (
                                        <Select.Option value={value} item={item} key={value}>{label}</Select.Option>
                                    ))}
                                </Select >                                
                            </div>
                        ) : (<></>)}
                        {params.kind === "checkboxed" ? (
                            <div className={`${params.inputstyle && params.inputstyle !== "" ? params.inputstyle : "relative mt-auto flex flex-row w-full border-[#d6d6d6] border-b pt-2 md:mb-0 pr-3 content-end text-[#1c00d4]"} ${params.borderfull !== "" ? params.borderfull : ""}`}>
                                <IoMdCheckbox size={params.cbsize && params.cbsize > 0 ? params.cbsize : 16}
                                        onClick={() => { props.HandlerChange(props.valueinput, params.type); }} />
                            </div>
                        ) : (<></>)}
                        {params.kind === "nocheckboxed" ? (
                            <div className={`${params.inputstyle && params.inputstyle !== "" ? params.inputstyle : "relative mt-auto flex flex-row w-full border-[#d6d6d6] border-b mb-1 py-1 md:mb-0 pr-3 content-end"} ${params.borderfull !== "" ? params.borderfull : ""}`}>
                            </div>
                        ) : (<></>)}
                        {params.kind === "checkbox" && params.checked === true ? (
                            <div className={`${params.inputstyle && params.inputstyle !== "" ? params.inputstyle : "relative mt-auto flex flex-row w-full border-[#d6d6d6] border-b py-1 md:mb-0 px-1 item-center text-[#1c00d4]"} ${params.borderfull !== "" ? params.borderfull : ""}`}>
                                <IoMdCheckbox size={params.cbsize && params.cbsize > 0 ? params.cbsize : 16} className="cursor-pointer text-[#1c00d4]"
                                        onClick={() => { props.HandlerChange(props.valueinput, params.type); }} />
                                    
                            </div>
                        ) : (<></>)}
                        {params.kind === "checkbox" && params.checked === false ? (
                            <div className={`${params.inputstyle && params.inputstyle !== "" ? params.inputstyle : "relative mt-auto flex flex-row w-full border-[#d6d6d6] border-b py-1 md:mb-0 px-1 item-center text-[#1c00d4]"} ${params.borderfull !== "" ? params.borderfull : ""}`}>
                                {params.hideIcon && params.hideIcon === true ?
                                    <div className="h-8"></div>
                                :
                                    <MdOutlineCheckBoxOutlineBlank size={params.cbsize && params.cbsize > 0 ? params.cbsize : 16} className="cursor-pointer text-[#1c00d4]"
                                        onClick={() => { props.HandlerChange(props.valueinput, params.type); }} />
                                }
                            </div>
                        ) : (<></>)}
                    </div>                    
                </div>
            ) : (<></>)}
            {type === 1 ? (//2 Row 1 Column to Label
                <div className={`${params.bgstyle1 && params.bgstyle1 !== "" ? params.bgstyle1 : "flex md:items-end mb-2 w-1/3 py-1 max-md:w-full z-40"}`}>
                    <div className={`${params.bgstyle2 && params.bgstyle2!== "" ? params.bgstyle2 : "w-full pl-2"}`}>
                        <p className={`${params.titlestyle && params.titlestyle !== "" ? params.titlestyle : "block md:text-left mb-1 md:mb-0 pr-0 leading-3"}`}>{params.title}</p>
                        <p className={`${params.inputstyle && params.inputstyle !== "" ? params.inputstyle : "md:text-left mb-1 md:mb-0 pl-2 font-bold text-black text-wrap leading-3 line-clamp-2"}`}>{valueinput}</p>
                    </div>
                </div>
            ) : (<></>)}
            {showNotic === true ? (
                <>
                    <div className="modal" id="md2">
                        <div className="modaldiv2">
                            {ReturnNotic()}
                        </div>
                    </div>
                    <div className="classnotic opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)}
        </>
    );
}
