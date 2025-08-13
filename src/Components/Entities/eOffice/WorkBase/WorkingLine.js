import React, { useState, useEffect } from "react";
import AccessData from '../../../../AccessData/AccessData';
// import logocmp from '../../Assets/Logo.png';
// import { TfiMenu } from "react-icons/tfi";
import {MdOutlineCheckBox} from "react-icons/md";
import { GrClose } from "react-icons/gr";
import {TfiFilter} from "react-icons/tfi";
import { FaPlus } from "react-icons/fa";
// import { MdOutlineLockReset } from "react-icons/md";
// import { MdKeyboardDoubleArrowUp } from "react-icons/md";
// import { MdKeyboardDoubleArrowDown } from "react-icons/md";
import {BsArrowClockwise, BsSearch} from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsInfo } from "react-icons/bs";
import {RiEdit2Line} from "react-icons/ri";
// import { FaPlus } from "react-icons/fa";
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
import Button from "../../../Views/Button/Button";
import { Loading } from "../../../Common";
import InputSearchList from "../../../Views/RowInput/InputSearchList";

export default function WorkingLine(props) {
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
                setDocumentNo(AccessData.IsDBNULL(item.DocumentNo, ''));
                setType(AccessData.IsDBNULL(item.Type, 0));
                setEmployeeNo(AccessData.IsDBNULL(item.EmployeeNo, ''));
                setPosition(AccessData.IsDBNULL(item.Position, 0));
                setEmail(AccessData.IsDBNULL(item.Email, ''));
                setPhoneNo(AccessData.IsDBNULL(item.PhoneNo, ''));
                setStatus(AccessData.IsDBNULL(item.Status, 0));
                setNotification(AccessData.IsDBNULL(item.Notification, 0));
                setLastDateModified(AccessData.IsDBNULL(item.LastDateModified, ''));
                setLastUserModified(AccessData.IsDBNULL(item.LastUserModified, ''));
                setLoginID(AccessData.IsDBNULL(item.LoginID, ''));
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
                    <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-center flex-wrap px-1"> 
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={EmployeeNo} List={listEmp} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false,showSearch:true, type: 1, kind: "select", id: "RowInput01", mode: "",  
                                title: "Nhân viên",require:" (*)",bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "block text-[13px]", bgstyle3: "", inputstyle: "" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div> 
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={Position} List={DataPosition} type={0} params={{readOnly: typeModal===22 || parseInt(Position)===5 ?true:false, allowClear: false, showSearch: true, type: 2, kind: "select", id: "RowInput08", mode: "",
                                title: "Vị trí", stylerequire: "flex flex-row pr-4 mb-1 md:mb-0 justify-center", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "block text-[13px]", bgstyle3: "", inputstyle: ""}} 
                                HandlerChange={HandlerRowInputChange} />
                        </div>                       
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={Email} List={null} type={0} params={{readOnly: typeModal === 22 ? true : false, allowClear: false, type: 3, kind: "input", id: "RowInput02", mode: "",
                                title: "E-mail", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "", borderfull: "border rounded-md", inputstyle: ""}}
                                HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={PhoneNo} List={null} type={0} params={{readOnly: typeModal === 22 ? true : false, allowClear: false, type: 4, kind: "input", id: "RowInput02", mode: "",
                                title: "Sđt", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "", borderfull: "border rounded-md", inputstyle: ""}}
                                HandlerChange={HandlerRowInputChange} />
                        </div>                        
                    </div>
                    <div className="footerModal">
                        {parseInt(RowID) < 1 && typeModal === 1 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
                                Thêm mới
                            </button>
                        ) : (null)}                          
                        {parseInt(RowID) > 0 &&  typeModal === 2 ? (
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
                        )} 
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
    const ResetValueColumn = () => { 
        let now = moment(new Date()).format('yyyy-MM-DD HH:mm:ss');
        setRowID(0);
        setDocumentNo('');
        setType(0);
        setEmployeeNo('');
        setPosition(1);
        setEmail('');
        setPhoneNo('');
        setStatus(0);
        setNotification('');
        setLastDateModified(now);
        setLastUserModified(userID);
        setLoginID(userID);

        setItemSelect([]);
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
        let strSQL = `SELECT a.[RowID],a.[DocumentNo],a.[Type],a.[EmployeeNo],a.[Position],a.[Email],a.[PhoneNo],a.[Status],a.[Notification],a.[LastDateModified],a.[LastUserModified],a.[LoginID],d.[Description] [PositionName],t.[Description] [TypeName],e.[Name] [EmployeeName] 
                    FROM [WorkingLine] a WITH(NOLOCK) LEFT JOIN [DataIntLookup] d WITH(NOLOCK) ON a.[Position]=d.[Code] AND d.[Type]=3 AND d.[YourReference] = 'workbase' 
                    LEFT JOIN [DataIntLookup] t WITH(NOLOCK) ON a.[Type]=t.[Code] AND t.[Type]=4 AND t.[YourReference] = 'workbase' LEFT JOIN [Employee] e WITH(NOLOCK) ON a.[EmployeeNo]=e.[No_] 
                    WHERE 1=1 AND a.[DocumentNo]=N'${AccessData.IsDBNULL(header.No,"")}';`;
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
    // const searchListDef2 = (text) => {
    //     setTextSearch(text);  
    //     setListDefFilter([]);
    //     let fp = PageF -1; 
    //     if (text) {
    //         const newData = listDef.filter((item) => {
    //             let te = ';';
    //             Object.keys(item).map(x => {
    //                 te += item[x] + ";";
    //             });    
    //             te = te.toString().toLowerCase();
    //             const textData = text.replaceAll('%','.*').toLowerCase();                
    //             let regex = new RegExp(textData);
    //             return regex.test(te)===true;
    //         });
    //         setListDefFilter(newData);
    //         setListRecord(newData.length);                     
    //         setFrRecord(parseInt((fp * PageRecord) + 1));
    //         let tr = parseInt(PageRecord * PageF);
    //         if(tr > newData.length){tr=newData.length;}
    //         setToRecord(tr);
    //     }else{
    //         setListDefFilter(listDef);
    //         setListRecord(listDef.length);            
    //         setFrRecord(parseInt((fp * PageRecord) + 1));
    //         let tr = parseInt(PageRecord * PageF);
    //         if(tr > listDef.length){tr=listDef.length;}
    //         setToRecord(tr);
    //     }
    // }
    const ClickRow = async (item) =>{
        //if(Tabview==="g"){
            if(itemSelect===item){
                setItemSelect([]);
            }else{
                setItemSelect(item);
            }
        //}
    }

    const [RowID, setRowID] = useState(0);
    const [DocumentNo, setDocumentNo] = useState('');
    const [Type, setType] = useState(0);
    const [EmployeeNo, setEmployeeNo] = useState('');
    const [Position, setPosition] = useState(1);
    const [Email, setEmail] = useState('');
    const [PhoneNo, setPhoneNo] = useState('');
    const [Status, setStatus] = useState(0);
    const [Notification, setNotification] = useState(0);
    const [LastDateModified, setLastDateModified] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    const [LastUserModified, setLastUserModified] = useState(userID);
    const [LoginID, setLoginID] = useState(userID);

    const HandlerRowInputChange = (value,type) => {
        if(parseInt(type)===1){
            setEmployeeNo(value);
            let dp = "";
            let email = "";
            let phoneno = "";
            if(parseInt(value.length) > 0){
                const ListData = listEmp.filter((item) => {
                    return item.value === value;
                });
                if(ListData && parseInt(ListData.length) > 0){
                    dp = AccessData.IsDBNULL(ListData[0].item.Department,'');
                    email = AccessData.IsDBNULL(ListData[0].item.EMail,'');
                    phoneno = AccessData.IsDBNULL(ListData[0].item.PhoneNo,'');
                    setEmail(email);
                    setPhoneNo(phoneno);
                }
            }
        } else if(parseInt(type)===2){
            setPosition(parseInt(value));
        } else if(parseInt(type)===3){
            setEmail(value);
        } else if(parseInt(type)===4){
            setPhoneNo(value);            
        } else if(parseInt(type)===5){
            
        } else if(parseInt(type)===6){
            
        } else if(parseInt(type)===7){
            
        } else if(parseInt(type)===8){
            
        } else if(parseInt(type)===9){            
            
        }
    }
    const gsql = "INSERT INTO ";
    const csql = "[DocumentNo],[Type],[EmployeeNo],[Position],[Email],[PhoneNo],[Status],[Notification],[LastDateModified],[LastUserModified],[LoginID]";
    const AddNewRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';        
        if (parseInt(EmployeeNo.length) < 1) {
            check = 1;
            error += "Nhân viên không được rỗng.\r\n";
        }else{
            if(listDef){
                const dt = listDef.filter((item) => {return item.EmployeeNo===EmployeeNo});
                if(dt.length>0){
                    check = 1;
                    error += "Nhân sự "+EmployeeNo+" đã tồn tại trong nhân sự của công việc, không thể thêm tiếp.\r\n";
                }
            }
        }
        if (parseInt(Position) < 1) {
            check = 1;
            error += "Bạn chưa chọn vị trí cho nhân sự.\r\n";
        }else if (parseInt(Position) === 5) {
            if(listDef){
                const dt = listDef.filter((item) => {return parseInt(item.Position)===5});
                if(dt.length>0){
                    check = 1;
                    error += "Không thể thêm tiếp vị trí số 5.\r\n";
                }
            }
        }
        if(parseInt(Email.length) < 1 || AccessData.ValidateEmail(Email)===false){
            check = 1;
            error += "Email không đúng.\r\n";
        }
        if(parseInt(PhoneNo.length) < 1 || AccessData.ValidatePhonenumber(PhoneNo)===false){
            check = 1;
            error += "Số điện thoại không đúng.\r\n";
        }              
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = gsql + " [WorkingLine](" + csql + ") VALUES(";
            sql += "N'"+AccessData.IsDBNULL(header.No,"")+"',0,N'"+AccessData.IsDBNULL(EmployeeNo,"")+"',"+parseInt(Position)+",N'"+AccessData.IsDBNULL(Email,"")+"',N'"+AccessData.IsDBNULL(PhoneNo,"")+"',"+parseInt(header.Status)+",0,GETDATE(),N'"+AccessData.IsDBNULL(userID,"")+"',N'"+AccessData.IsDBNULL(userID,"")+"'";
            sql += ");";
            let pC = await AccessData.SetDatabase(idsql, idsql, sql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0, "Success", "Bạn đã thêm mới nhân sự " + EmployeeNo + " thành công!!!\r\n", 's', null);
                ResetValueColumn();
                await GetListDef(PageF);
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể thêm mới??? " + pC.value[0].toString(), 'e', null);
            }            
        }
        setLoading(false);
    }
    const UpdateRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';        
        if (parseInt(EmployeeNo.length) < 1) {
            check = 1;
            error += "Nhân viên không được rỗng.\r\n";
        }else{
            if(listDef){
                const dt = listDef.filter((item) => {return item.EmployeeNo===EmployeeNo && item.RowID!==RowID});
                if(dt.length>0){
                    check = 1;
                    error += "Nhân sự "+EmployeeNo+" đã tồn tại trong nhân sự của công việc, không thể thêm tiếp.\r\n";
                }
            }
        }
        if (parseInt(Position) < 1) {
            check = 1;
            error += "Bạn chưa chọn vị trí cho nhân sự.\r\n";
        }else if (parseInt(Position) === 5) {
            if(listDef){
                const dt = listDef.filter((item) => {return parseInt(item.Position)===5 && item.RowID!==RowID});
                if(dt.length>0){
                    check = 1;
                    error += "Không thể điều chỉnh thêm mới vị trí số 5.\r\n";
                }
            }
        }
        if(parseInt(Email.length) < 1 || AccessData.ValidateEmail(Email)===false){
            check = 1;
            error += "Email không đúng.\r\n";
        }
        if(parseInt(PhoneNo.length) < 1 || AccessData.ValidatePhonenumber(PhoneNo)===false){
            check = 1;
            error += "Số điện thoại không đúng.\r\n";
        }              
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"WorkingLine","[Status]="+parseInt(header.Status)+",[Type]="+parseInt(Type)+",[EmployeeNo]=N'"+AccessData.IsDBNULL(EmployeeNo,"")+"',[Position]="+parseInt(Position)+",[Email]=N'"+AccessData.IsDBNULL(Email,"")+"',[PhoneNo]=N'"+AccessData.IsDBNULL(PhoneNo,"")+"',[LastDateModified]=GETDATE(),[LastUserModified]=N'"+AccessData.IsDBNULL(userID,"")+"' "," [RowID]=" + RowID);
            if (parseInt(Position) === 5) {
                sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"WorkingHeader","[EmployeeNo]=N'"+AccessData.IsDBNULL(EmployeeNo,"")+"',[LastDateModified]=GETDATE(),[LastUserModified]=N'"+AccessData.IsDBNULL(userID,"")+"' "," [RowID]=" + AccessData.IsDBNULL(header.RowID,0));
            }
            //console.log(sql);
            let pC = await AccessData.SetDatabase(idsql, idsql, sql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF);
                // if (parseInt(Position) === 5) {
                //     OpenNotic(1, "Success", "Bạn đã cập nhật nhân sự " + EmployeeNo + " thành công!!!\r\nCần phải tải lại dữ liệu do nhân sự vị trí số 5 thay đổi", 's', null);                
                // }else{
                //     OpenNotic(0, "Success", "Bạn đã cập nhật nhân sự " + EmployeeNo + " thành công!!!\r\n", 's', null);
                // }  
                OpenNotic(0, "Success", "Bạn đã cập nhật nhân sự " + EmployeeNo + " thành công!!!\r\n", 's', null);    
                if (parseInt(Position) === 5) {
                    props.ReLoadTargetDocument(AccessData.IsDBNULL(header.No,""),AccessData.IsDBNULL(header.RowID,0));
                }          
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể cập nhật nhân sự??? " + pC.value[0].toString(), 'e', null);
            }            
        }
        setLoading(false);
    }
    const Delete = async (item) => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let rid = 0;
        let eno = "";
        let ename = "";        
        if(!item){
            check = 1;
            error += "Chưa chọn nhân sự để xóa!!!.\r\n";
        }
        else{
            rid = AccessData.IsDBNULL(item.RowID,0); 
            eno = AccessData.IsDBNULL(item.EmployeeNo,''); 
            ename = AccessData.IsDBNULL(item.EmployeeName,'');
        }
        if (parseInt(item.Position) === 5) {
            check = 1;
            error += "Không thể xóa nhân sự vị trí số 5, chỉ được điều chỉnh.\r\n";
        }
        if (parseInt(Status) === 5 || parseInt(Status) === 100 || parseInt(Status) === 404) {
            check = 1;
            error += "Trạng thái công việc đã hoàn thành không thể xóa!!!.\r\n";
        }       
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = "";
            sql += await AccessData.GetListColumnTableDatabaseDelete(idsql,pwsql,"WorkingLine"," [DocumentNo]=N'"+AccessData.IsDBNULL(item.DocumentNo,'')+"' AND [RowID]="+rid + ";"); 
            let pC = await AccessData.SetDatabase(idsql, idsql, sql);
            if (pC.value[0].toString() === "success") {
                CloseModal();
                OpenNotic(0, "Success", "Bạn đã xóa nhân sự [#" + eno + "] " + ename + " thành công!!!\r\n", 's', null);
                await GetListDef(PageF);
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể xóa??? " + pC.value[0].toString(), 'e', null);
            }             
        }
        setLoading(false);
    }



    //const [DataIntLK, setDataIntLK] = useState([]);
    const [DataPosition, setDataPosition] = useState([]);
    const getListDataInt = async () => {
        let strSQL = `SELECT d.[RowID],d.[Code],d.[Description],d.[Type],d.[YourReference],d.[Description2] 
FROM [DataIntLookup] d 
WHERE d.[YourReference] = N'workbase'
ORDER BY d.[YourReference],d.[Type],d.[Code],d.[RowID];`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0];   
            // setDataIntLK(list); 
            
            let newdt = list.filter((item) => {
                return parseInt(item.Type)===3;
            }).map((item) => ({
                label: item.Description, 
                value: parseInt(item.Code),
                item:item
            }));
            setDataPosition(newdt);
        }        
    }
    const [listEmp, setListEmp] = useState([]);
    const getListEmp = async () => {
        let strSQL = `SELECT e.[No_] [No],e.[Name],e.[E-Mail] [EMail],e.[Address] [Address],e.[Birth Date] [BirthDate],d.[Description] [genname],e.[Department],e.[Phone No_] [PhoneNo] FROM [Employee] e 
            LEFT JOIN [DataIntLookup] d ON e.[Sex] = d.[Code] AND d.[YourReference] = N'gen'
            WHERE e.[No_]!= '' AND e.[Name]!= '' AND e.[Blocked] = 0 
            ORDER BY e.[No_];`;
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    text: item.No + " " +item.Name + " " +item.EMail + " " +item.Address+ " " +item.Address,
                    label:  item.No + " " + item.Name+ " " +item.EMail,
                    value: item.No,
                    item:item
                }));
                setListEmp(ListData);
            }
        }
    }
    

    
    const RollBackMainPage = async () =>{
        //await GetListDef(PageF);
    }
    const OpenModalAdd = async () =>{
        OpenModal(1,"Thêm mới nhân sự công việc","",'',null);
    }
    const OpenModalEdit = async () =>{
        OpenModal(2, "Chỉnh sửa nhân sự " + AccessData.IsDBNULL(itemSelect.EmployeeNo, '') + " " + AccessData.IsDBNULL(itemSelect.EmployeeName, ''), "", '', itemSelect);
    }
    const OpenModalDelete = async () =>{
        OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.EmployeeNo, '') + " " + AccessData.IsDBNULL(itemSelect.EmployeeName, ''), 'w', null);
    }
    useEffect(() => {
        (async () => {
            await GetListDef(1);  
            await getListEmp();
            await getListDataInt();  
            setHeader(props.header);        
            let t = AccessData.CheckRolesUser(props.data.UserRoles, props.codemenu);
            setMenuRoles(t[0]);
        })();
    }, []);

    return (
        type === 0 ? (
            <div className={`flex flex-wrap w-full py-1 px-1`}>
                <div className='flex flex-wrap w-full bg-[#fff] overflow-x-hidden py-1'>
                    <div className="flex flex-wrap w-full items-center cursor-pointer">
                        {/* <div className='divbutonH bg-[#0F3ED5]' title='Reload dữ liệu' onClick={debounce(() => { GetListDef(1); }, 500)}>
                            <BsArrowClockwise size={18} color='#fff' />
                        </div>  
                        {((parseInt(MenuRoles.All) === 1  || parseInt(MenuRoles.Add) === 1) && parseInt(header.Status) < 2)? (
                            <div className='divbutonH bg-[#02c41c]' title={'Thêm mới dữ liệu'}  onClick={()=>{OpenModal(1,"Thêm mới nhân sự công việc","",'',null)}}>
                                <FaPlus size={18} color='#fff'/>
                            </div>     
                        ) : (null)}
                        {parseInt(itemSelect.RowID) >0 && parseInt(header.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)?(
                            <div className='divbutonH bg-[#ffb854]' title='Chỉnh sửa dữ liệu' onClick={() => { OpenModal(2, "Chỉnh sửa nhân sự " + AccessData.IsDBNULL(itemSelect.EmployeeNo, '') + " " + AccessData.IsDBNULL(itemSelect.EmployeeName, ''), "", '', itemSelect) }}>
                                <RiEdit2Line size={18} color='#fff' />
                            </div>
                        ):(null)}
                        {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Position) !== 5 && parseInt(header.Status)< 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1)? (
                            <div className='divbutonH bg-[#ff0d00]' title='Xóa dữ liệu' onClick={() => { OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.EmployeeNo, '') + " " + AccessData.IsDBNULL(itemSelect.EmployeeName, ''), 'w', null) }}>
                                <IoIosTrash size={18} color='#fff' />
                            </div> 
                        ) : (null)}
                         {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1)? (
                            <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin'  onClick={() => { OpenModal(22, "Xem thông tin dữ liệu", "", '', itemSelect) }}>
                                <Icons.BsInfo size={20} color='#fff'/>
                            </div>      
                        ) : (null)}*/}
                        <Button type={0} {...props} item={null} hide={false} title={"Reload dữ liệu"} HandleButtonClick={RollBackMainPage} params={{bgstyle1:"bg-blue-800 hover:bg-blue-700",wh:""}}
                            icon={<BsArrowClockwise size={18} color='#fff' />}/>
                        {((parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) && parseInt(header.Status) < 2) ? (
                            <Button type={0} {...props} item={null} hide={false} title={"Thêm mới dữ liệu"} HandleButtonClick={OpenModalAdd} params={{bgstyle1:"bg-green-600 hover:bg-green-400",wh:""}}
                            icon={<FaPlus size={18} color='#fff'/>}/>
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && parseInt(header.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                           <Button type={2} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalEdit} params={{}}/>
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Position) !== 5 && parseInt(header.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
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
                                    <th>{"Mã"}</th>
                                    <th>{"Họ tên"}</th>
                                    <th>{"Vị trí"}</th>
                                    <th>{"E-mail"}</th>
                                    <th>{"Sđt"}</th>
                                    <th>{"Loại"}</th>
                                    <th>{"Người điều chỉnh"}</th>
                                    <th>{"Ngày điều chỉnh"}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {listDefFilter.length > 0 && listDefFilter.map((item, i) => {
                                    let cs = "";
                                    if (item.RowID === itemSelect.RowID) { cs = "trSelect"; }
                                    return (
                                        <tr className={`${cs}`} key={i} onClick={() => { ClickRow(item) }}>
                                            <td>{AccessData.IsDBNULL(item.EmployeeNo, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.EmployeeName, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.PositionName, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.Email, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.PhoneNo, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.TypeName, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.LastUserModified, "")}</td>
                                            <td>{moment(item.LastDateModified).format("DD/MM/yyyy HH:mm")}</td>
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
                            <div className="modaldiv2">
                                {ReturnModal()}
                            </div>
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
