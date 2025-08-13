import React, { useState, useEffect } from "react";
import AccessData from '../../../../AccessData/AccessData';
// import logocmp from '../../Assets/Logo.png';
// import { TfiMenu } from "react-icons/tfi";
import {MdOutlineCheckBox} from "react-icons/md";
import { GrClose } from "react-icons/gr";
import {TfiFilter} from "react-icons/tfi";
import { FaPlus,FaEye } from "react-icons/fa";
// import { MdOutlineLockReset } from "react-icons/md";
// import { MdKeyboardDoubleArrowUp } from "react-icons/md";
// import { MdKeyboardDoubleArrowDown } from "react-icons/md";
import {BsArrowClockwise, BsSearch} from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsInfo } from "react-icons/bs";
import {RiEdit2Line} from "react-icons/ri";
import { IoIosTrash } from "react-icons/io";
import moment from "moment";
import Pagination from "../../../Views/Pagination/Pagination";
// import { BsFillFlagFill } from "react-icons/bs";
// import AccessData from "../../../AccessData/AccessData";
// import { useNavigate} from "react-router-dom";
// import { debounce } from "lodash";
import Loading2 from '../../../Assets/Loading2.gif';
import { debounce } from "lodash";
import RowInput from "../../../Views/RowInput/RowInput";
import RowFile from "../../../Views/RowInput/RowFile";
import Button from "../../../Views/Button/Button";
import { Loading } from "../../../Common";
import InputSearchList from "../../../Views/RowInput/InputSearchList";

export default function WorkingEntry(props) {
    // const nagative = useNavigate(); 
    const codemenu =  useState(props.codemenu);   
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [userID] = useState(props.data.tb[0].UserID);
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    //const [userPWD] = useState(props.data.tb[0].MasterTable9);
    // const [FolderUploaded] = useState(props.data.tb[0].FolderUploaded);
    // const [URLDownload] = useState(props.data.tb[0].URLDownload);
    //const [URLUploadFile] = useState(()=>{return AccessData.IsDBNULL(props.data.tb[0].URLUploadFile,"")+"WorkBase/"});
    const [PathUpload] = useState(()=>{return AccessData.IsDBNULL(props.data.tb[0].UploadFile,"")+"WorkBase/"});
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
    const [type] = useState(props.type);
    //console.log(type);
    const [title] = useState(props.title);
    const [params] = useState(props.params);
    const [header, setHeader] = useState(props.header);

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
        if (type === 1) {  
            ResetValueColumn();
        } else if (type === 2||type === 22) {
            if(item){
                setRowID(AccessData.IsDBNULL(item.RowID, 0));
                setLineNo(AccessData.IsDBNULL(item.LineNo, 0));
                setTableID(AccessData.IsDBNULL(item.TableID, 1008));               
                setTableName(AccessData.IsDBNULL(item.TableName, ''));               
                setDocumentType(AccessData.IsDBNULL(item.DocumentType, 1008));
                setAttachFile(AccessData.IsDBNULL(item.FileName, ''));
                setDocumentNo(AccessData.IsDBNULL(item.DocumentNo, ''));                             
                setDescription(AccessData.IsDBNULL(item.Description, ''));
                setLoginID(AccessData.IsDBNULL(item.LoginID, ''));
                setLastDateModified(AccessData.IsDBNULL(item.LastDateModified, ''));
                setLastUserModified(AccessData.IsDBNULL(item.LastUserModified, ''));
                setFileArr([]);
            }
        } else if (type === 222) {
            if(item){
                //HandlerRowFileAction(item,1);
                setFileArr(item);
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
        else if(typeModal===1 || typeModal===2){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] w-[700px] max-[699px]:w-screen overflow-x-auto py-3 items-center justify-center flex-wrap px-1"> 
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={Description} type={0} List={null} params={{
                                readOnly: false, allowClear: false, type: 1, kind: "textarea", id: "RowInput01", mode: "", title:"Mô tả ("+parseInt(Description.length)+"/500)", 
                                bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "w-1/5 pl-2 self-start", titlestyle: "", bgstyle3: "w-4/5 px-1", borderfull: "border rounded-md", inputstyle: ""}}
                                HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={AttachFile} type={0} List={fileArr} params={{readOnly: false, allowClear: false,multiple:multipleFile, 
                                type: 2, kind: "file", id: "RowInput02", mode: "", title: "File đính kèm (n)",bgstyle1: "flex flex-wrap md:items-end mb-2 w-full", 
                                bgstyle2: "w-1/5 pl-2", titlestyle: "", bgstyle3: "w-4/5 px-1", borderfull: "border rounded-md", inputstyle: "hidden",bgstyle4:""}}
                                HandlerChange={HandlerRowInputChange} OpenNotic={OpenNotic} Filetype={[]} />
                        </div>
                        <div className="flex flex-wrap w-full h-full justify-center items-center bg-gray-100 overflow-auto">
                            {fileArr ? (//fileArr===null || AccessData.IsDBNULL(fileArr[0].name,"")==="" ? (
                                fileArr.map((item, i) => {
                                    let readOnly = true;
                                    if(parseInt(header.Status) < 2){readOnly = false;}
                                    return (
                                        <div key={i + 1} className={`flex`}>
                                            <RowFile {...props} type={0} item={item} data={props.data} openView={false} readOnly={readOnly} HandlerFileAction={HandlerFileAction} params={{ style1: "", style2: "", styleimg: "", styleicon: "" }} />
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="flex w-full h-36 justify-center items-center">
                                    <label className="flex items-center">
                                        <span className="ml-1 text-gray-400 text-[12px]">{"No record"}</span>
                                    </label>      
                                </div>                          
                            )}
                        </div>                     
                    </div>
                    <div className="footerModal">
                        {parseInt(RowID) < 1 && typeModal === 1 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
                                Thêm mới
                            </button>
                        ) : (null)}                          
                        {/* {parseInt(RowID) > 0 &&  typeModal === 2 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
                                Cập nhật
                            </button>
                        ) : (null)} 
                        {typeModal !== 22 ? (                      
                            <button className="flex bg-[#f56f3f] text-white hover:bg-[#f56f3f] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={() => { CloseModal(); }}>
                                Hủy bỏ
                            </button>
                        ) : (
                            <button className="flex font-semibold text-sm px-4 py-4 outline-none mr-1 mb-1 ease-linear transition-all" type="button">
                            </button>
                        )}  */}
                    </div>
                </div>
            );
        }
        else if(typeModal===104){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();ResetValueColumn();}}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentModal}
                        </p>
                    </div>
                    <div className="footerModal">
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={debounce(() => {Delete(itemSelect)},500)}>
                            Yes
                        </button>
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {CloseModal();ResetValueColumn();}}>
                            No
                        </button>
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
                    <RowFile {...props} type={1} item={listDef} openView={false} fileAct={fileArr} readOnly={false} HandlerFileAction={HandlerFileAction} params={{ style1: "", style2: "", styleimg: "", styleicon: "" }} />
                </div>
            );
        }
        else if(typeModal===500){//Form filter
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseModal()}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal2 flex flexjustify-center items-center  max-w-2xl md:w-screen flex-wrap">
                        
                    </div>
                    <div className="footerModal">
                        <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {setShowModal(false);GetListDef(1);}}>
                            <BsSearch size={16} color='#fff' className='mr-1'/>
                            Tìm kiếm
                        </button>
                    </div>
                </div>
            );
        }
    }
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
    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }

    const [loading, setLoading] = useState(false);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);    
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [itemSelect, setItemSelect] = useState([]); 
    const GetListDef = async (p) =>{
        setLoading(true);
        setListDef([]);
        setListDefFilter([]);
        let strSQL =`SELECT a.[RowID] RowID,a.[Entry No_] EntryNo,a.[Table ID] TableID,a.[No_ of Records] NoofRecords,a.[Table Name] TableName,a.[No_ of Records 2] NoofRecords2,
                a.[Document Type] DocumentType,a.[Attach File] FileName,a.[Document No_] DocumentNo,a.[SWPA Code] SWPACode,a.[Posting Date] PostingDate,a.[User ID] UserID,
                a.[Status] Status,a.[Protection Action] ProtectionAction,a.[Correction Action] CorrectionAction,a.[Line No_] [LineNo],a.[User List] UserList,a.[Description] Description,
                a.[Department] Department,a.[Login ID] LoginID,a.[Last Date Modified] LastDateModified,a.[Last User Modified] LastUserModified,a.[Token] Token,a.[Category Code] CategoryCode
                FROM [WorkingEntry] a WITH(NOLOCK) 
                WHERE a.[Document No_]=N'${AccessData.IsDBNULL(header.No,"")}' AND a.[Table ID]=${parseInt(FFTableID)}AND a.[Document Type]=${parseInt(FFDocumentType)}AND a.[Table Name]=N'${AccessData.IsDBNULL(FFTableName,"")}'
                ORDER BY a.[Line No_],a.[RowID];`;
        //console.log(strSQL);
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0]; 
            if(list){
                let fp = 0;
                if (p <= 1) { fp = 0; setPageF(1); } else { fp = p - 1; setPageF(p); }
                let list2 = list.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
                setListDef(list);
                setListDefFilter(list2);
                setListRecord(list.length);
                setFrRecord(parseInt((fp * PageRecord) + 1));
                let tr = parseInt(PageRecord * p);
                if (tr > list.length) { tr = list.length; }
                setToRecord(tr);
            }            
        }
        setLoading(false);        
    }
    const NextPreviousList = (p) =>{
        setLoading(true);
        setListDefFilter([]); 
        let fp = p - 1;
        if(PageRecord * p > listDef.length){
            fp = Math.ceil((listDef.length/PageRecord))-1;
            p=listDef.length/PageRecord;
        }        
        if(fp<0){
            fp = 0;
            p = 1;
        }
        setPageF(p);
        let list2 = listDef.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
        setListDefFilter(list2);
        setFrRecord(parseInt((fp * PageRecord) + 1));
        let tr = parseInt(PageRecord * p);
        if (tr > listDef.length) { tr = listDef.length; }
        setToRecord(tr);    
        setLoading(false); 
    }

    const ClickRow = async (item) =>{
        //if(Tabview==="g"){
            if(itemSelect===item){
                setItemSelect([]);
            }else{
                setItemSelect(item);
            }
        //}
    }
    const HandlerRowInputChange = (value,type) => {
        if(parseInt(type)===1){
           setDescription(value);
        } else if(parseInt(type)===2){
            let a = fileArr;
            setFileArr([]);
            if(multipleFile===true){
                if(a && value){
                    const newData = a.filter((item) => {               
                        return item.name===AccessData.IsDBNULL(value[0].name,"");
                    });
                    if(newData.length < 1){
                        setFileArr([...a,...value]);   
                    }else{
                        setFileArr(a);   
                    }                 
                }else{
                    setFileArr(value);
                }
            }else{
                setFileArr(value);
            }            
           //setFileArr(value);
        } else if(parseInt(type)===3){
        } else if(parseInt(type)===4){     
        }
    }
    const HandlerFileAction = (value,type) => {
        if(parseInt(type)===1){
            let name = AccessData.IsDBNULL(value,"");
            const newData = fileArr.filter((item) => {               
                return item.name!==name;
            });
            if(newData){
                setFileArr(newData);
            }else{
                setFileArr(null);
            }
        }
    }
    // const HandlerRowFileAction = (item,type) => {
    //     if(type===1){
    //         setFileArr(item);
    //     }

    // }
    const [FFTableID] = useState(1008);
    const [FFTableName] = useState('WorkBase');
    const [FFDocumentType] = useState(1008);
    const [RowID, setRowID] = useState(0);
    const [TableID, setTableID] = useState(1008);
    const [TableName, setTableName] = useState('WorkBase');
    const [DocumentType, setDocumentType] = useState(1008);
    const [AttachFile, setAttachFile] = useState('');
    const [DocumentNo, setDocumentNo] = useState('');
    const [LoginID, setLoginID] = useState(userID);
    const [LastDateModified, setLastDateModified] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    const [LastUserModified, setLastUserModified] = useState(userID);
    const [Description, setDescription] = useState('');
    const [LineNo, setLineNo] = useState(0);
    const [Status, setStatus] = useState(0);
    const [fileArr, setFileArr] = useState(null);
    const [multipleFile] = useState(true);

    // const [NoofRecords2, setNoofRecords2] = useState('');
    // const [SWPACode, setSWPACode] = useState('');
    // const [PostingDate, setPostingDate] = useState('');
    // const [UserID, setUserID] = useState('');
    const [hStatus] = useState(parseInt(header.Status));
    // const [ProtectionAction, setProtectionAction] = useState('');
    // const [CorrectionAction, setCorrectionAction] = useState('');
    // const [UserList, setUserList] = useState('');
    // const [Department, setDepartment] = useState('');    
    // const [Token, setToken] = useState('');
    // const [CategoryCode, setCategoryCode] = useState('');
    // const [NoofRecords, setNoofRecords] = useState('');
    //const [EntryNo, setEntryNo] = useState('');

    
    const AddNewRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';  
        let maxlineno = 0;      
        if (parseInt(DocumentNo.length) < 1) {
            check = 1;
            error += "Chưa chọn công việc, không được rỗng.\r\n";
        }
        if (parseInt(Description.length) < 1) {
            check = 1;
            error += "Nội dung/mô tả không được rỗng.\r\n";
        }
        else if (parseInt(Description.length) > 500) {
            check = 1;
            error += "Nội dung/mô tả không được vượt quá 500 ký tự.\r\n";
        }          
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let values = Object.values(listDef);
            values.map((el) => {
                const valueFromObject = el.LineNo;
                maxlineno = Math.max(maxlineno, valueFromObject);
            });
            let sqle = "";
            let now = moment(new Date()).format('yyyyMMDDHHmmss').toString();
            if(fileArr){
                for(let i=0;i<fileArr.length;i++){
                    let [aname,atype] = fileArr[i].name.split(".");
                    let name = "";
                    aname = aname +AccessData.IsDBNULL(DocumentNo, '') + maxlineno.toString() + AccessData.IsDBNULL(userID, '') + now ;
                    name = AccessData.FormatStringMD5(aname.toString()).toLowerCase() +"."+ atype.toString();
                    //console.log("aname",name);
                    let p = await AccessData.UploadFileServer(idsql,pwsql,PathUpload,name,AccessData.IsDBNULL(fileArr[i].base64URL,""));
                    if (p.value[0].toString() === "success") {
                        let sql = CWK.value[0];
                        sql = sql.replaceAll('_0Table ID0_', AccessData.IsDBNULL(TableID, 0));
                        sql = sql.replaceAll('_0Line No_0_', parseInt(maxlineno+1));
                        sql = sql.replaceAll('_0Table Name0_', AccessData.IsDBNULL(TableName, ''));
                        sql = sql.replaceAll('_0Document No_0_', AccessData.IsDBNULL(DocumentNo, ''));
                        sql = sql.replaceAll('_0Status0_', parseInt(header.Status));
                        sql = sql.replaceAll('_0Document Type0_', AccessData.IsDBNULL(DocumentType, 0));
                        sql = sql.replaceAll('_0Attach File0_', AccessData.IsDBNULL(name, ''));
                        sql = sql.replaceAll('_0Description0_', AccessData.IsDBNULL(Description, ''));
                        sql = sql.replaceAll('_0Login ID0_', AccessData.IsDBNULL(userID, ''));
                        sql = sql.replaceAll('_0Last User Modified0_', AccessData.IsDBNULL(userID, ''));
                        sql += ";";
                        sqle += sql + sql.replaceAll('[WorkingEntry]', '[Document Entry]');
                        maxlineno = parseInt(maxlineno+1); 
                    } 
                    else{
                        error += AccessData.IsDBNULL(p.value[0].toString(),"");
                        check = 1;
                        break;
                    }                   
                }
            }else{
                let sql = CWK.value[0];
                sql = sql.replaceAll('_0Table ID0_', AccessData.IsDBNULL(TableID, 0));
                sql = sql.replaceAll('_0Table Name0_', AccessData.IsDBNULL(TableName, ''));
                sql = sql.replaceAll('_0Document Type0_', AccessData.IsDBNULL(DocumentType, 0));
                sql = sql.replaceAll('_0Line No_0_', parseInt(maxlineno+1));
                sql = sql.replaceAll('_0Status0_', parseInt(header.Status));
                sql = sql.replaceAll('_0Attach File0_', "");
                sql = sql.replaceAll('_0Document No_0_', AccessData.IsDBNULL(DocumentNo, ''));
                sql = sql.replaceAll('_0Description0_', AccessData.IsDBNULL(Description, ''));
                sql = sql.replaceAll('_0Login ID0_', AccessData.IsDBNULL(userID, ''));
                sql = sql.replaceAll('_0Last User Modified0_', AccessData.IsDBNULL(userID, ''));
                sql += ";";
                sqle += sql;
                maxlineno = parseInt(maxlineno+1); 
            }           
            if(check>0){
                OpenNotic(0,"Lỗi","Không thể upload lên server\r\n"+error,'e',null);
            }else{
                //console.log("sqle",sqle);
                let pC = await AccessData.SetDatabase(idsql, idsql, sqle);
                if (pC.value[0].toString() === "success") {
                    OpenNotic(0, "Success", "Bạn đã thêm mới tài liệu thành công!!!\r\n", 's', null);
                    ResetValueColumn();
                    await GetListDef(PageF);
                } else {
                    console.log(pC.value[0].toString());
                    OpenNotic(0, "Error", "Lỗi không thể thêm mới??? " + pC.value[0].toString(), 'e', null);
                } 
            }                       
        }
        setLoading(false);
    }
    
    const Delete = async (item) => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let rid = 0;
        let ename = ""; 
        let docno = "";
        let lineno = ""; 
        let filename = "";       
        if(!item){
            check = 1;
            error += "Chưa chọn dòng dữ liệu để xóa!!!.\r\n";
        }
        else{
            rid = AccessData.IsDBNULL(item.RowID,0); 
            ename = AccessData.IsDBNULL(item.Description,'');
            docno = AccessData.IsDBNULL(item.DocumentNo,'');
            lineno = AccessData.IsDBNULL(item.LineNo,'');
            filename = AccessData.IsDBNULL(item.FileName,'');
        }
        if (parseInt(hStatus) === 5 || parseInt(hStatus) === 100 || parseInt(hStatus) === 404) {
            check = 1;
            error += "Trạng thái công việc đã hoàn thành không thể xóa!!!.\r\n";
        }       
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = "";
            sql += await AccessData.GetListColumnTableDatabaseDelete(idsql,pwsql,"WorkingEntry"," [Document No_]=N'"+docno+"' AND [RowID]="+rid + " AND [Line No_]="+lineno+ " AND [Attach File]=N'"+filename+"';"); 
            sql += await AccessData.GetListColumnTableDatabaseDelete(idsql,pwsql,"Document Entry"," [Document No_]=N'"+docno+"' AND [Line No_]="+lineno+ " AND [Attach File]=N'"+filename+"';"); 
            let pC = await AccessData.SetDatabase(idsql, idsql, sql);
            if (pC.value[0].toString() === "success") {
                CloseModal();
                OpenNotic(0, "Success", "Bạn đã xóa tài liệu " + ename + " thành công!!!\r\n", 's', null);
                await GetListDef(PageF);
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể xóa??? " + pC.value[0].toString(), 'e', null);
            }             
        }
        setLoading(false);
    }


    const ResetValueColumn = () => { 
        let now = moment(new Date()).format('yyyy-MM-DD HH:mm:ss');
        setRowID(0);
        setDocumentNo('');
        setLastDateModified(now);
        setLastUserModified(userID);
        setLoginID(userID);
        setAttachFile('');
        setTableName('WorkBase');
        setTableID(1008);
        setDocumentType(1008);
        setDescription('');
        setLineNo(0);
        setFileArr(null);
        if(header){
            setDocumentNo(AccessData.IsDBNULL(header.No,""));
            setStatus(AccessData.IsDBNULL(header.Status,""));
        }
        setItemSelect([]);
    }

    const OpenModalAdd = async () =>{
        OpenModal(1,"Thêm tài liệu công việc","",'',null);
    }
    const OpenModalDelete = async () =>{
        OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n" + AccessData.IsDBNULL(itemSelect.Description, ''), 'w', null);
    }
    const RollBackMainPage = async () =>{
        //await GetListDef(PageF);
    }
    const [CWK, setCWK] = useState([]);
    useEffect(() => {
        (async () => {
            await GetListDef(1);  
            // await getListEmp();
            // await getListDataInt();  
            setHeader(props.header);        
            let t = AccessData.CheckRolesUser(props.data.UserRoles, props.codemenu);
            setMenuRoles(t[0]);
            let strcolineI = "[Line No_],[Table ID],[Table Name],[Document Type],[Attach File],[Document No_],[Description],[Login ID],[Last User Modified],[Status]";
            let I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "WorkingEntry", strcolineI);
            setCWK(I);
        })();
    }, []);
   
    return (
        type === 0 ? (
            <div className={`flex flex-wrap w-full py-1 px-1`}>
                <div className='flex flex-wrap w-full bg-[#fff] overflow-x-hidden py-1'>
                    <div className="flex flex-wrap w-full items-center cursor-pointer">
                        <Button type={0} {...props} item={null} hide={false} title={"Reload dữ liệu"} HandleButtonClick={RollBackMainPage} params={{bgstyle1:"bg-blue-800 hover:bg-blue-700",wh:""}}
                            icon={<BsArrowClockwise size={18} color='#fff' />}/> 
                        {((parseInt(MenuRoles.All) === 1  || parseInt(MenuRoles.Add) === 1) && (parseInt(header.Status) !== 404 && parseInt(header.Status) !==100))? (
                            <Button type={0} {...props} item={null} hide={false} title={"Thêm mới dữ liệu"} HandleButtonClick={OpenModalAdd} params={{bgstyle1:"bg-green-600 hover:bg-green-400",wh:""}}
                                icon={<FaPlus size={18} color='#fff'/>}/>    
                        ) : (null)} 
                        {/* {parseInt(itemSelect.RowID) >0 && parseInt(header.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)?(
                            <div className='divbutonH bg-[#ffb854]' title='Chỉnh sửa dữ liệu' onClick={() => { OpenModal(2, "Chỉnh sửa nhân sự " + AccessData.IsDBNULL(itemSelect.EmployeeNo, '') + " " + AccessData.IsDBNULL(itemSelect.EmployeeName, ''), "", '', itemSelect) }}>
                                <RiEdit2Line size={18} color='#fff' />
                            </div>
                        ):(null)}  */}
                        {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Position) !== 5 && (parseInt(header.Status) !== 404 && parseInt(header.Status) !==100) && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1)? (
                            <Button type={3} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalDelete} params={{}}/>
                        ) : (null)}
                        <div className='flex ml-auto'>
                        <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            {/* <div className='divSearchH'>
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e) => { searchListDef(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                            </div> */}
                            <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                                <TfiFilter size={16} color='#000' />
                            </div>
                        </div>
                    </div>
                    <div className='h-[200px] w-screen overflow-auto my-1'>
                        <table className="table-auto w-full">
                            <thead className="sticky -top-[1px]">
                                <tr>
                                    <th>{"Nội dung"}</th>
                                    <th className='w-20 max-w-20'>{"File"}</th>
                                    <th className='w-32 max-w-32'>{"Người tạo"}</th>
                                    <th className='w-32 max-w-32'>{"Người điều chỉnh"}</th>
                                    <th className='w-32 max-w-32'>{"Ngày điều chỉnh"}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {listDefFilter.length > 0 && listDefFilter.map((item, i) => {
                                    let cs = "";
                                    if (item.RowID === itemSelect.RowID) { cs = "trSelect"; }
                                    let filename = AccessData.IsDBNULL(item.FileName, "");
                                    return (
                                        <tr className={`${cs}`} key={i} onClick={() => { ClickRow(item) }}>
                                            <td>{AccessData.IsDBNULL(item.Description, "")}</td>
                                            <td className='w-20 max-w-20'>{filename!==""?(
                                                <FaEye size={18} title="Click để mở file" className={`text-blue-800 cursor-pointer m-auto`} 
                                                    onClick={()=>{OpenModal(222,"","","",item);}}/>
                                            ):(<></>)}</td>
                                            <td className='w-32 max-w-32'>{AccessData.IsDBNULL(item.LoginID, "")}</td>
                                            <td className='w-32 max-w-32'>{AccessData.IsDBNULL(item.LastUserModified, "")}</td>
                                            <td className='w-32 max-w-32'>{moment(item.LastDateModified).format("DD/MM/yyyy HH:mm")}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                    <div className="flex flex-wrap w-full items-center">
                        <div className='flex ml-auto'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                    </div>
                </div>
                {showModal === true && showNotic === false ? (
                    <>
                        <div className="modal" id="md1">
                            {typeModal===222?(
                                ReturnModal()
                            ):(
                                <div className = "modaldiv2">
                                    { ReturnModal() }
                                </div>
                            )}
                        </div>
                        <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                    </>
                ) : (null)}
                {showNotic === true ? (
                    <>
                        <div className="modal" id="md2">
                            <div className="modaldiv2">
                                {ReturnNotic()}
                            </div>
                        </div>
                        <div className="opacity-80 fixed inset-0 z-40 bg-black"></div>
                    </>
                ) : (null)}
                {loading === true && showModal === false && showNotic === false ? (
                    <Loading />
                ) : (null)}
            </div>
        ) : (<></>)
    )
}
