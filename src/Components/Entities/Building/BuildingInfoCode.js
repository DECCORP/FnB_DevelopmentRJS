import React, {useEffect, useState} from 'react';
import * as Icons from "react-icons/bs";
import * as IconsFa from "react-icons/fa6";
import * as IconsMd from "react-icons/md";
import * as IconsRi from "react-icons/ri";
import * as IconsTi from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
import { IoIosTrash } from "react-icons/io";
import AccessData from '../../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
import Loading2 from '../../Assets/Loading2.gif';
import Pagination from '../../Views/Pagination/Pagination';
import RowInput from '../../Views/RowInput/RowInput';
import InputSearchList from '../../Views/RowInput/InputSearchList';
export default function BuildingInfoCode(props) {
    const codemenu = props.codemenu; 
    const scrname = props.scrname;  
    const [UserRoles] = useState(props.data.UserRoles);  
    const [MenuRoles,setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
    //const [UserRoles] = useState(props.data.UserRoles);
    // const [userPWD] = useState(props.data.tb[0].MasterTable9);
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
    //const [employeeName] = useState(props.data.tb[0].empName);
    // const [PathCopyFrom] = useState(props.data.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(props.data.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(props.data.tb[0].MobilePathUpload);
    // const [PathExport] = useState(props.data.tb[0].MobilePathExport); 
    const [Tabview, setTabview] = useState('g');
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
            setCode(AccessData.IsDBNULL(item.Code,""));
            setDescription(AccessData.IsDBNULL(item.Description,""));
            setBlocked(AccessData.IsDBNULL(item.Blocked,0));
            setDescription2(AccessData.IsDBNULL(item.Description2,""));
            setYourReference(AccessData.IsDBNULL(item.YourReference,""));
            setType(AccessData.IsDBNULL(item.Type,0));
            setRowID(AccessData.IsDBNULL(item.RowID,0));
        }
    }
    const CloseModal = () =>{
        setShowModal(false);
        setTypeModal('');
        setTitleModal('');
        setContentModal('');
        setTypeWModal('');
        
        ResetValueColumn();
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
        } else if(typeModal===1 || typeModal===2 || typeModal === 22){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap px-1">
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Code(*):</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline0" type="text"  placeholder='' value={code} 
                                onChange={(e) => { setCode(e.target.value) }} />
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Tên(*):</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline00" type="text"  placeholder='' value={description} 
                                onChange={(e) => { setDescription(e.target.value) }} />
                            </div>
                        </div>  
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Loại(*):</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px] bg-gray-100">
                                <label className="input1 focus:border-[#8ad3fb] focus:border-[2px] text-right" id="inline12" placeholder=''>{parseInt(type)}</label>
                            </div>
                        </div> 
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Tên loại(*):</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px] bg-gray-100">
                                <label className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline11">{description2}</label>
                            </div>
                        </div> 
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Tham chiếu(*):</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px] bg-gray-100">
                                <label className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline00" >{yourReference}</label>
                            </div>
                        </div> 
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">
                                    Block:
                                </label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
                                {parseInt(blocked)===1?(
                                    <IconsMd.MdOutlineCheckBox size={20} color='#07008a' className="cursor-pointer" onClick={()=>{setBlocked(0);}}/>
                                ):(
                                    <IconsMd.MdOutlineCheckBoxOutlineBlank size={20} color='#07008a' className="cursor-pointer" onClick={()=>{setBlocked(1);}}/>
                                )}                               
                            </div>
                        </div>                      
                    </div>
                    <div className="footerModal">
                        {parseInt(rowID) < 1 && code.toString().length > 0 && description.toString().length > 0 && typeModal === 1 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
                                Thêm mới
                            </button>
                        ) : (null)}                          
                        {parseInt(rowID) > 0 && code.toString().length > 0 && description.toString().length > 0 && typeModal === 2 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
                                Cập nhật
                            </button>
                        ) : (null)}                       
                        <button className="flex bg-[#f56f3f] text-white hover:bg-[#f56f3f] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { CloseModal();ResetValueColumn(); }}>
                            Hủy bỏ
                        </button>
                    </div>
                </div>
            );
        } else if(typeModal===104){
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
                            type="button" onClick={debounce(() => {Delete()},500)}>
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
                        {/* <div className="md:flex md:items-center mb-4 w-80">
                            <RowInput type={0} params={{ readOnly: true, allowClear: false, type: 0, kind: "lable", id: "RowInputparam04", mode: "", value: FFyourReference, List: null, title: "Tham chiếu:", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "flex flex-row w-1/3 seft-center justify-center", titlestyle: "", bgstyle3: "w-2/3 seft-center bg-white border-[#d6d6d6] border-b-[1px]", inputstyle: "block md:text-left mb-1 md:mb-0 pr-4 text-[13px] text-black" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div> */}
                        {/* <div className="md:flex md:items-center mb-4 w-80">
                            <RowInput type={0} params={{ readOnly: false, allowClear: false, type: 1, kind: "input", id: "RowInputparam04", mode: "", value: FFdescription2, List: null, title: "Tên loại:", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "flex flex-row w-1/3 seft-center justify-center", titlestyle: "", bgstyle3: "w-2/3 seft-center bg-white border-[#d6d6d6] border-b-[1px]", inputstyle: "" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div> */}
                    </div>
                    <div className="footerModal">
                        <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {setShowModal(false);GetListDef(1);}}>
                            <Icons.BsSearch size={16} color='#fff' className='mr-1'/>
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
    const ReturnNotic = () =>{
        if(typeNotic===0){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWNotic === 'e' ? ("bg-[#ff0000]") : (typeWNotic === 'w' ? ("bg-[#fab237]") : (typeWNotic === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWNotic !== '' ? ("text-[#fff]") : (null)}`}>{titleNotic}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseNotic()}> <GrClose size={18} color={typeNotic !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentNotic}
                        </p>
                    </div>
                    <div className="footerModal">
                        <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => CloseNotic()}>
                            Close
                        </button>
                    </div>
                </div>
            );
        }
    }
    const [InsertTable, setInsertTable] = useState([]);
    const [loading, setLoading] = useState(true);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);    
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]); 
    const ResetValueColumn = () => {      
        setCode('');
        setDescription("");
        setBlocked(0);
        setDescription2("Mô tả cấu trúc tòa nhà");
        setYourReference("Building");
        setType(5);
        setRowID(0);
        setItemSelect([]);
    }
    const GetListDef = async (p) =>{
        setLoading(true);
        setTextSearch('');
        let strSQL = `SELECT d.[RowID],d.[Code],d.[Description],d.[Type],d.[YourReference],d.[Description2],d.[Status],d.[Blocked],d.[LoginID],d.[LastDateModified],d.[LastUserModified]
            FROM [DataIntLookup] d 
            WHERE 1=1 AND d.[Type]=5
            ${FFyourReference !==""?`AND d.[YourReference] LIKE N'${FFyourReference}'`:``}
            ORDER BY d.[YourReference],d.[Type],d.[RowID],d.[Code];            
            ;`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0]; 
            let fp = 0;
            if (p <= 1) { fp = 0;setPageF(1); } else { fp = p - 1;setPageF(p);}            
            let list2 = list.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
            setListDef(list);
            setListDefFilter(list2);
            setListRecord(list.length);            
            setFrRecord(parseInt((fp * PageRecord) + 1));
            let tr = parseInt(PageRecord * p);
            if(tr > list.length){tr=list.length;}
            setToRecord(tr);
        }
        setLoading(false);        
    }
    const NextPreviousList = (p) =>{
        setLoading(true); 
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

    const [code, setCode] = useState("");
    const [description, setDescription] = useState("");
    const [description2, setDescription2] = useState("Mô tả cấu trúc tòa nhà");
    const [yourReference, setYourReference] = useState("Building");
    const [type, setType] = useState(5);
    const [blocked, setBlocked] = useState(0);
    const [rowID, setRowID] = useState(0);
    //const [FFdescription2, setFFDescription2] = useState("Mô tả cấu trúc tòa nhà");
    const [FFyourReference, setFFYourReference] = useState("Building");
    const AddNewRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let Codestr = code.toString().trim();
        if (Codestr.toString().length < 1 || AccessData.CheckValidString(Codestr.toString()) === false) {
            check = 0;
            error += "Mã " + Codestr + " không đúng!!!.\r\n";
        } else {
            const CheckData = listDef.filter((item) => {
                let t = AccessData.IsDBNULL(item.YourReference.toString().toUpperCase(), "") + AccessData.IsDBNULL(item.Type, 0) + AccessData.IsDBNULL(item.Code, 0);
                let c = yourReference.toString().toUpperCase() + type + Codestr;
                return t === c;
            });
            if (CheckData.length > 0) {
                check = 0;
                error += "Mã " + Codestr + " phân loại " + type + " và tham chiếu " + yourReference + "  đã tồn tại!!!.\r\n";
            }
        }
        if (description.length < 1) {
            check = 1;
            error += "Diễn giải không được rỗng!!!.\r\n";
        }
        if (description2.length < 1) {
            check = 1;
            error += "Diễn giải phân loại không được rỗng!!!.\r\n";
        }
        if (yourReference.length < 1) {
            check = 1;
            error += "Tham chiếu không được rỗng!!!.\r\n";
        }
        if (AccessData.CheckValidString(description + description2 + yourReference) === false) {
            check = 1;
            error += "Dữ liệu nhập vào không được chứa ký tự đặc biệt!!!.\r\n";
        }    
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let strSql = `INSERT INTO [DataIntLookup]([Code],[Description],[Type],[YourReference],[Description2],[Status],[Blocked],[LoginID],[LastDateModified],[LastUserModified]) 
                        VALUES(N'${Codestr}',N'${description}',${type},N'${yourReference}',N'${description2}',0,${blocked},N'${userID}',GETDATE(),N'${userID}')`;
            let pC = await AccessData.SetDatabase(idsql, idsql, strSql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã thêm mới "+Codestr.toString() +" - "+description.toString()+" thành công!!!\r\n", 's', null);
                ResetValueColumn();
                await GetListDef(PageF);
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể thêm mới??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const UpdateRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let Codestr = code.toString().trim();
        if (Codestr.toString().length < 1 || AccessData.CheckValidString(Codestr.toString()) === false) {
            check = 0;
            error += "Mã " + Codestr + " không đúng!!!.\r\n";
        } else {
            const CheckData = listDef.filter((item) => {
                let t = AccessData.IsDBNULL(item.YourReference.toString().toUpperCase(), "") + AccessData.IsDBNULL(item.Type, 0) + AccessData.IsDBNULL(item.Code, 0);
                let c = yourReference.toString().toUpperCase() + type + Codestr;
                return t === c && parseInt(item.RowID) !==parseInt(rowID);
            });
            if (CheckData.length > 0) {
                check = 1;
                error += "Mã " + Codestr + " phân loại " + type + " và tham chiếu " + yourReference + "  đã tồn tại!!!.\r\n";
            }
        }
        if (description.length < 1) {
            check = 1;
            error += "Diễn giải không được rỗng!!!.\r\n";
        }
        if (description2.length < 1) {
            check = 1;
            error += "Diễn giải phân loại không được rỗng!!!.\r\n";
        }
        if (yourReference.length < 1) {
            check = 1;
            error += "Tham chiếu không được rỗng!!!.\r\n";
        }
        if (AccessData.CheckValidString(description + description2 + yourReference) === false) {
            check = 1;
            error += "Dữ liệu nhập vào không được chứa ký tự đặc biệt!!!.\r\n";
        }      
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let strSql = `UPDATE [DataIntLookup] set [Code] = N'${Codestr}',[Description]=N'${description}',[Type]=${type},[YourReference]=N'${yourReference}', 
                    [Description2]=N'${description2}',[Status]=0,[Blocked]=${blocked},[LoginID]=N'${userID}',[LastDateModified]=GETDATE(),[LastUserModified]=N'${userID}'
                    WHERE [RowID] = ${rowID};`;               
            let pC = await AccessData.SetDatabase(idsql, idsql, strSql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã cập nhật "+Codestr.toString() +" - "+description.toString()+" thành công!!!\r\n", 's', null);
                await GetListDef(PageF);
                CloseModal();
                ResetValueColumn();
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể cập nhật??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const Delete = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        if(!itemSelect){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu cần xóa!!!\r\n ';
        } 
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let strSql = `DELETE FROM [DataIntLookup] WHERE [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID,0)};`;
            let pC = await AccessData.SetDatabase(idsql, idsql, strSql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã xóa "+AccessData.IsDBNULL(itemSelect.Code,'') +" - "+AccessData.IsDBNULL(itemSelect.Description,'')+" thành công!!!", 's', null);
                await GetListDef(PageF);
                CloseModal();
                ResetValueColumn();
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể xóa??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const ClickRow = async (item) =>{
        if(Tabview==="g"){
            if(itemSelect===item){
                setItemSelect([]);
            }else{
                setItemSelect(item);
            }
        }
        // else if(Tabview==="d"){
        //     if(itemSelectSG===item){
        //         setItemSelectSG([]);
        //     }else{
        //         setItemSelectSG(item);
        //     }
        // }
    }
    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }

    const HandlerRowInputChange = (value,type) => {
        if(type===0){
            //setFFYourReference(value);
        } else if(type===1){
            //setFFDescription2(value);
        }
    }

    useEffect(() => {       
        GetListDef(1);
        let t =AccessData.CheckRolesUser(UserRoles,codemenu);
        setMenuRoles(t[0]);
        // window.addEventListener('keydown', e => {
        //     // if (e.key === 'Escape') {
        //     //     setItemSelect([]);
        //     // }
        // });
    }, []);
    return(
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1'>
            <div className='w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
                <Icons.BsArrowLeft className="self-center mr-2" size={16} onClick={() => { props.handler('', -1) }}/>
                <p className="self-center font-medium">{scrname}</p>
            </div>
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className='flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                    <div className="flex flex-wrap w-screen items-center cursor-pointer">
                        <div className='divbutonH bg-[#0F3ED5]' title='Reload dữ liệu' onClick={debounce(() => { GetListDef(1); }, 500)}>
                            <Icons.BsArrowClockwise size={18} color='#fff' />
                        </div> 
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1)? (
                            <div className='divbutonH bg-[#02c41c]' title='Thêm mới dữ liệu' onClick={()=>{OpenModal(1,"Thêm mới dữ liệu","",'',null)}}>
                                <FaPlus size={18} color='#fff'/>
                            </div>     
                        ) : (null)} 
                        {parseInt(itemSelect.RowID) >0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)?(
                            <div className='divbutonH bg-[#ffb854]' title='Chỉnh sửa dữ liệu' onClick={() => { OpenModal(2, "Chỉnh sửa dữ liệu", "", '', itemSelect) }}>
                                <RiEdit2Line size={18} color='#fff' />
                            </div>
                        ):(null)} 
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1)? (
                            <div className='divbutonH bg-[#ff0d00]' title='Xóa dữ liệu' onClick={() => { OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.Code, '') + " - " + AccessData.IsDBNULL(itemSelect.Name, ''), 'w', null) }}>
                                <IoIosTrash size={18} color='#fff' />
                            </div> 
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1)? (
                            <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin'  onClick={() => { OpenModal(22, "Xem thông tin dữ liệu", "", '', itemSelect) }}>
                                <Icons.BsInfo size={20} color='#fff'/>
                            </div>      
                        ) : (null)}               
                        {/* <div className='divbutonH bg-[#0F3ED5]' title='Xác nhận thông tin'>
                            <p className='pbutonH'>1</p>
                        </div>                   
                        <div className='divbutonH bg-[#0F3ED5]' title='Xác nhận thông tin'>
                            <p className='pbutonH'>2</p>
                        </div>                 
                        <div className='divbutonH bg-[#0F3ED5]' title='Xác nhận thông tin'>
                            <p className='pbutonH'>3</p>
                        </div>                 
                        <div className='divbutonH bg-[#0F3ED5]' title='Xác nhận thông tin'>
                            <p className='pbutonH'>4</p>
                        </div> */}
                        <div className='flex ml-auto'>
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                            setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            {/* <div className='divSearchH'>                            
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e)=>{searchListDef(e.target.value)}} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..."/>
                            </div> */}
                            <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                                <IconsTi.TfiFilter size={16} color='#000' />
                            </div>
                        </div>
                    </div>
                    <div className="h-[500px] w-screen overflow-auto my-1">
                        <table className="table-auto w-full">
                            <thead className="sticky -top-[1px]">
                                <tr>
                                    <th></th>
                                    <th>{"Code"}</th>
                                    <th>{"Diễn giải"}</th>
                                    <th>{"Loại"}</th>
                                    <th>{"Tham chiếu"}</th>
                                    <th>{"Blocked"}</th>
                                    <th>{"Login"}</th>
                                    <th>{"Ngày điều chỉnh"}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {listDefFilter.length >0 && listDefFilter.map((item,i) => {
                                    let cs = "";                                    
                                    if(item.RowID === itemSelect.RowID){cs = "trSelect";}
                                    return(
                                        <tr className={`${cs}`} key={i} onClick={()=>{ClickRow(item)}}>
                                            <td>{i+1}</td>
                                            <td>{AccessData.IsDBNULL(item.Code, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.Description, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.Type, 0) + "." + AccessData.IsDBNULL(item.Description2, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.YourReference, "")}</td>
                                            <td>{parseInt(item.Blocked) === 1 ? (<IconsMd.MdOutlineCheckBox className="m-auto" size={16} color='#1c00d4' />) : (null)}</td>
                                            <td>{AccessData.IsDBNULL(item.LastUserModified, "")}</td>
                                            <td>{moment(item.LastDateModified).format("DD-MM-yyyy")}</td>
                                        </tr>
                                    );                                
                                })}
                            </tbody>
                        </table>
                    </div>
                    <div className="flex flex-wrap w-screen items-center">
                        <div className='flex ml-auto'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                    </div>
                </div>            
            ) : (null)}            
            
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
                    <div className="classnotic opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)}
            {loading === true && showModal === false && showNotic === false ? (
                <>
                    <Loading />
                </>
            ) : (null)}
        </div>
    );
}

