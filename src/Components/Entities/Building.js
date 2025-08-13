import React, {useEffect, useState} from 'react';
import * as Icons from "react-icons/bs";
import * as IconsFa from "react-icons/fa6";
// import * as IconsMd from "react-icons/md";
// import * as IconsRi from "react-icons/ri";
import * as IconsTi from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
import { IoIosTrash } from "react-icons/io";
import { BsFillBuildingsFill } from "react-icons/bs";
import { LuCalendarClock } from "react-icons/lu";
import AccessData from '../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
import Loading2 from '../Assets/Loading2.gif';
import { Select } from "antd";
import HeaderPage from '../Views/Menu/HeaderPage';
import { Loading } from '../Common';
import InputSearchList from '../Views/RowInput/InputSearchList';
export default function Building(props) {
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
        // if (type === 1) {           
        //     setNo("");
        //     setName("");
        //     setName2("");
        //     setAddress("");
        //     setPhoneNo("");
        //     setSourceCode("");
        //     setPostingFrom(moment(new Date()).format('yyyy-MM-DD'));
        //     setPostingTo(moment(new Date()).format('yyyy-MM-DD'));
        //     setPostingTime(moment(new Date()).format('HH:mm'));
        //     setIndentation("");
        //     setIndentationNo("");
        //     setRowID(0);
        //     setOpen(false);
        //     (async () => {
        //         await getListSourceCode();                
        //     })();
        // } else if (type === 2 || type === 22) {
        //     setNo(AccessData.IsDBNULL(item.No,""));
        //     setName(AccessData.IsDBNULL(item.Name,""));
        //     setName2(AccessData.IsDBNULL(item.Name2,""));
        //     setAddress(AccessData.IsDBNULL(item.Address,""));
        //     setPhoneNo(AccessData.IsDBNULL(item.PhoneNo,""));
        //     setSourceCode(AccessData.IsDBNULL(item.SourceCode,""));
        //     setPostingFrom(moment(item.PostingFrom).format('yyyy-MM-DD'));
        //     setPostingTo(moment(item.PostingTo).format('yyyy-MM-DD'));
        //     setPostingTime(moment(item.PostingTime).format('HH:mm'));
        //     setIndentation(AccessData.IsDBNULL(item.dIndentation,""));
        //     setIndentationNo(AccessData.IsDBNULL(item.Indentation,""))
        //     setRowID(item.RowID);
        //     setOpen(false);
        //     (async () => {
        //         await getListSourceCode();                
        //     })();
           
        // }
    }
    const CloseModal = () =>{
        setShowModal(false);
        setTypeModal('');
        setTitleModal('');
        setContentModal('');
        setTypeWModal('');
        // setNo("");
        // setName("");
        // setName2("");
        // setAddress("");
        // setPhoneNo("");
        // setSourceCode("");
        // setPostingFrom(moment(new Date()).format('yyyy-MM-DD'));
        // setPostingTo(moment(new Date()).format('yyyy-MM-DD'));
        // setPostingTime(moment(new Date()).format('HH:mm'));
        // setIndentation("");
        // setIndentationNo("");
        // setOpen(false);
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
        // else if(typeModal===1 || typeModal===2 || typeModal === 22){
        //     return(
        //         <div className="modaldiv3">
        //             <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
        //                 <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
        //                 <button className="btnCloseModal"
        //                     onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
        //                 </button>
        //             </div>
        //             <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap px-1">
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Code(*):</label>
        //                     </div>
        //                     <div className="w-4/5 border-[#d6d6d6] border-b-[1px]">
        //                         <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline0" type="text"  placeholder='' value={No} 
        //                         onChange={(e) => { setNo(e.target.value) }} />
        //                     </div>
        //                 </div>
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Tên(*):</label>
        //                     </div>
        //                     <div className="w-4/5 border-[#d6d6d6] border-b-[1px]">
        //                         <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline00" type="text"  placeholder='' value={Name} 
        //                         onChange={(e) => { setName(e.target.value) }} />
        //                     </div>
        //                 </div>  
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Chi nhánh(*):</label>
        //                     </div>
        //                     <div className="w-4/5">
        //                         <div className="relative mt-auto">
        //                             <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={SourceCode} onChange={(value) => { setSourceCode(value); }} >
        //                                 {listSourceCode.map(({ label, value }) => (
        //                                     <Select.Option value={value} key={label}>{label}</Select.Option>
        //                                 ))}
        //                             </Select >
        //                         </div>                                                        
        //                     </div>
        //                 </div>  
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Địa chỉ:</label>
        //                     </div>
        //                     <div className="w-4/5 border-[#d6d6d6] border-b-[1px]">
        //                         <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline00" type="text"  placeholder='' value={Address} 
        //                         onChange={(e) => { setAddress(e.target.value) }} />
        //                     </div>
        //                 </div> 
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Số điện thoại:</label>
        //                     </div>
        //                     <div className="w-4/5 border-[#d6d6d6] border-b-[1px]">
        //                         <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline00" type="text"  placeholder='' value={PhoneNo} 
        //                         onChange={(e) => { setPhoneNo(e.target.value) }} />
        //                     </div>
        //                 </div> 
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Ghi sổ từ ngày:</label>
        //                     </div>
        //                     <div className="w-4/5 border-[#d6d6d6] border-b-[1px]">
        //                         <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline01" type="date" placeholder='' value={PostingFrom}
        //                             onChange={(e) => { setPostingFrom(e.target.value) }} />
        //                     </div>
        //                 </div>                        
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Ghi sổ đến ngày:</label>
        //                     </div>
        //                     <div className="w-4/5 border-[#d6d6d6] border-b-[1px]">
        //                         <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline02" type="date" placeholder='' value={PostingTo}
        //                             onChange={(e) => { setPostingTo(e.target.value) }} />
        //                     </div>
        //                 </div>                        
        //                 {/* <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">TG cắt đơn:</label>
        //                     </div>
        //                     <div className="w-4/5 border-[#d6d6d6] border-b-[1px]">
        //                         <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline00" type="text"  placeholder='HH:mm' value={PostingTime} 
        //                         onChange={(e) => { setPostingTime(e.target.value.toString().replace(/[^0-9:]/g, '')) }} />
        //                     </div>
        //                 </div>                          */}
        //                 {/* <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">TG cắt đơn:</label>
        //                     </div>
        //                     <div className="w-4/5 border-[#d6d6d6] border-b-[1px]">
        //                         <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline00" type="time"  placeholder='HH:mm' value={PostingTime} 
        //                         onChange={(e) => { setPostingTime(e.target.value) }} />
        //                     </div>
        //                 </div> */}
        //             </div>
        //             <div className="footerModal">
        //                 {/* {parseInt(rowID) < 1 && No.toString().length > 0 && Name.toString().length > 0 && typeModal === 1 ? (
        //                     <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
        //                         type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
        //                         Thêm mới
        //                     </button>
        //                 ) : (null)}                          
        //                 {parseInt(rowID) > 0 && No.toString().length > 0 && Name.toString().length > 0 && typeModal === 2 ? (
        //                     <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
        //                         type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
        //                         Cập nhật
        //                     </button>
        //                 ) : (null)}                       
        //                 <button className="flex bg-[#f56f3f] text-white hover:bg-[#f56f3f] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
        //                     type="button" onClick={() => { CloseModal();ResetValueColumn(); }}>
        //                     Hủy bỏ
        //                 </button> */}
        //             </div>
        //         </div>
        //     );
        // } 
        // else if(typeModal===104){
        //     return(
        //         <div className="modaldiv3">
        //             <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
        //                 <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
        //                 <button className="btnCloseModal"
        //                     onClick={() => {CloseModal();ResetValueColumn();}}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
        //                 </button>
        //             </div>
        //             <div className="bodyModal">
        //                 <p className="leading-relaxed text-wrap">
        //                     {contentModal}
        //                 </p>
        //             </div>
        //             <div className="footerModal">
        //                 <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
        //                     type="button" onClick={debounce(() => {Delete()},500)}>
        //                     Yes
        //                 </button>
        //                 <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
        //                     type="button" onClick={() => {CloseModal();ResetValueColumn();}}>
        //                     No
        //                 </button>
        //             </div>
        //         </div>
        //     );
        // } 
        
        
        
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
                            <div className="md:w-1/3">
                                <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]">
                                    Full Name:
                                </label>
                            </div>
                            <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline-full-name" type="text" value="Jane Doe"/>
                            </div>
                        </div>
                        <div className="md:flex md:items-center mb-4 w-80">
                            <div className="md:w-1/3">
                                <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]" >
                                    Full Name:
                                </label>
                            </div>
                            <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline-full-name" type="text" value="Jane Doe"/>
                            </div>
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
        // setNo("");
        // setName("");
        // setName2("");
        // setAddress("");
        // setPhoneNo("");
        // setSourceCode("");
        // setPostingFrom(moment(new Date()).format('yyyy-MM-DD'));
        // setPostingTo(moment(new Date()).format('yyyy-MM-DD'));
        // setPostingTime(moment(new Date()).format('HH:mm'));
        // setIndentation("");
        // setIndentationNo("");        
        // setRowID(0);
        // setOpen(false);
        setfRowID(0);
        setfResponsibilityCenter('');
        setfType(0);
        setfCode('');
        setfName('');
        setfAcreageFloor(0);
        setfNumberHouse(0);
        setfLimitWeight(0);
        setfValue('');
        setfDescription1('');
        setfDescription2('');
        setfDescription3('');
        setfDescription4('');
        setfDescription5('');
        setfLoginID(userID);
        setfLastUserModified(userID);
        setfLastDateModified(moment(new Date()).format('yyyy-MM-DD'));

        setItemSelect([]);
    }
    const GetListDef = async (p) =>{
        setLoading(true);
        setTextSearch('');
        let strSQL = `SELECT c.[RowID],c.[Code] [No],c.[Name],d.[Description] [dIndentation],c.[Source Code] [SourceCode],c.[Address],c.[Address 2] [Address2],c.[City],c.[Post Code] [PostCode],c.[Country Code] [CountryCode],c.[Phone No_] [PhoneNo],c.[Fax No_] [FaxNo],c.[Name 2] [Name2],c.[Contact],c.[County],c.[E-Mail] [EMail],c.[Home Page] [HomePage], c.[Posting To] [PostingTo],
        c.[Bank Account No_] [BankAccountNo],c.[Bank Branch] [BankBranch],c.[Bank Address] [BankAddress],c.[MCP],c.[Longitude],c.[Latitude],c.[Account Type] [AccountType],c.[Totaling],c.[Indentation] ,c.[Department Code] [DepartmentCode],c.[VAT Registration No_] [VATRegistrationNo],c.[Posting From] [PostingFrom],c.[Allow Invoice] [AllowInvoice],c.[Prior] ,c.[Posting Time] [PostingTime]
        FROM [Responsibility Center] c LEFT JOIN [DataIntLookup] d ON c.[Indentation] = d.[Code] and d.[Type] =19 AND d.[YourReference] = 'ind'
        ORDER BY c.[Code];`;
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
    // const searchListDef   = (text) => {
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
    // const AddNewRow = async () => { 
    //     setLoading(true);       
    //     let check = 0;
    //     let error = '';
    //     let Codestr = No;
    //     if (Codestr.length < 1 || AccessData.CheckValidString(Codestr) === false) {
    //         check = false;
    //         error += "Mã " + Codestr + " không đúng!!!.\r\n";
    //     } else {
    //         const CheckData = listDef.filter((item) => {
    //             const itemData = item.Code;
    //             const textData = Codestr;
    //             return itemData===textData;
    //         });
    //         if (CheckData.length > 0) {
    //             check = false;
    //             error += "Mã " + Codestr + "  đã tồn tại!!!.\r\n";
    //         }
    //     }  
    //     if (Name.length < 1) {
    //         check = false;
    //         error += "Tên chưa nhập!!!.\r\n";
    //     }   
    //     if (SourceCode.length < 1) {
    //         check = false;
    //         error += "Chi nhánh chưa nhập!!!.\r\n";
    //     }  
    //     if (AccessData.CheckValidString(Name+Name2+PhoneNo+Address+Indentation) === false) {
    //         check = false;
    //         error += "Dữ liệu nhập vào không được chứa ký tự đặc biệt!!!.\r\n";
    //     }     
    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{
    //         let strcolin = "[Code],[Name],[Name 2],[Address],[Phone No_],[Posting From],[Posting To],[Posting Time],[Indentation],[Source Code]";
    //         let H = await AccessData.GetListColumnTableDatabase(idsql, idsql, "Responsibility Center", strcolin);
    //         let strSql = H;
    //         strSql = strSql.replaceAll("_0Code0_", Codestr);
    //         strSql = strSql.replaceAll("_0Name0_", AccessData.IsDBNULL(Name, ""));
    //         strSql = strSql.replaceAll("_0Source Code0_", AccessData.IsDBNULL(SourceCode, ""))
    //         strSql = strSql.replaceAll("_0Name 20_", AccessData.IsDBNULL(Name2, ""));
    //         strSql = strSql.replaceAll("_0Address0_", AccessData.IsDBNULL(Address, ""));
    //         strSql = strSql.replaceAll("_0Phone No_0_", AccessData.IsDBNULL(PhoneNo, ""));
    //         strSql = strSql.replaceAll("_0Posting From0_", moment(PostingFrom).format('yyyy/MM/DD'));
    //         strSql = strSql.replaceAll("_0Posting To0_", moment(PostingTo).format('yyyy/MM/DD'));
    //         strSql = strSql.replaceAll("_0Posting Time0_",moment(new Date()).format('yyyy/MM/DD' + ' ' + PostingTime));
    //         strSql = strSql.replaceAll("_0Indentation0_", AccessData.IsDBNULL(IndentationNo, 0));
    //         let pC = await AccessData.SetDatabase(idsql, idsql, strSql);
    //         if (pC.value[0].toString() === "success") {
    //             OpenNotic(0,"Success", "Bạn đã thêm mới "+Codestr +" - "+ AccessData.IsDBNULL(Name, "")+" thành công!!!\r\n", 's', null);
    //             ResetValueColumn();
    //             await GetListDef(PageF);
    //         }else{
    //             console.log(pC.value[0].toString());
    //             OpenNotic(0,"Error", "Lỗi không thể thêm mới??? " + pC.value[0].toString(), 'e', null);
    //         }
    //     }
    //     setLoading(false);
    // }
    // const UpdateRow = async () => { 
    //     setLoading(true);       
    //     let check = 0;
    //     let error = '';
    //     let Codestr = No;
    //     if (Codestr.length < 1 || AccessData.CheckValidString(Codestr) === false) {
    //         check = false;
    //         error += "Mã " + Codestr + " không đúng!!!.\r\n";
    //     } else {
    //         const CheckData = listDef.filter((item) => {
    //             const itemData = item.Code;
    //             const textData = Codestr;
    //             return itemData === textData && parseInt(item.RowID)!== parseInt(rowID);
    //         });
    //         if (CheckData.length > 0) {
    //             check = false;
    //             error += "Mã " + Codestr + "  đã tồn tại!!!.\r\n";
    //         }
    //     }  
    //     if (Name.length < 1) {
    //         check = false;
    //         error += "Tên chưa nhập!!!.\r\n";
    //     }     
    //     if (SourceCode.length < 1) {
    //         check = false;
    //         error += "Chi nhánh chưa nhập!!!.\r\n";
    //     } 
    //     if (AccessData.CheckValidString(Name+Name2+PhoneNo+Address+Indentation) === false) {
    //         check = false;
    //         error += "Dữ liệu nhập vào không được chứa ký tự đặc biệt!!!.\r\n";
    //     }          
    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{
    //         let strSql = `UPDATE [Responsibility Center] set [Code]=N'"+ Codestr +"' ,[Name]=N'"+ AccessData.IsDBNULL(Name,"")+"',[Name 2]=N'"+ AccessData.IsDBNULL(Name2,"")+"',[Address]=N'"+ AccessData.IsDBNULL(Address,"")+"',[Phone No_]=N'"+ AccessData.IsDBNULL(PhoneNo,"")+"',[Source Code]=N'"+ AccessData.IsDBNULL(SourceCode,"")+"',";
    //         [Posting From]='"+ moment(PostingFrom).format('yyyy/MM/DD') +"',[Posting To]='"+ moment(PostingTo).format('yyyy/MM/DD') +"',[Posting Time]='"+ (moment(new Date()).format('yyyy/MM/DD'+' '+PostingTime)) +"',[Indentation]=N'"+ AccessData.IsDBNULL(IndentationNo,"")+"'" ;
    //          WHERE [RowID] = " + rowID`;    
    //         let pC = await AccessData.SetDatabase(idsql, idsql, strSql);
    //         if (pC.value[0].toString() === "success") {
    //             OpenNotic(0,"Success", "Bạn đã cập nhật "+Codestr +" - "+Name.toString()+" thành công!!!\r\n", 's', null);
    //             await GetListDef(PageF);
    //             CloseModal();
    //             ResetValueColumn();
    //         }else{
    //             console.log(pC.value[0].toString());
    //             OpenNotic(0,"Error", "Lỗi không thể cập nhật??? " + pC.value[0].toString(), 'e', null);
    //         }
    //     }
    //     setLoading(false);
    // }
    // const Delete = async () => { 
    //     setLoading(true);       
    //     let check = 0;
    //     let error = '';
    //     if(!itemSelect){
    //         check = 1;
    //         error += 'Bạn chưa chọn dữ liệu cần xóa!!!\r\n ';
    //     } 
    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{
    //         let strSql = `DELETE FROM [ResponsibilityCenter] ";
    //          WHERE [RowID] = " + AccessData.IsDBNULL(itemSelect.RowID,0) `;
    //         let pC = await AccessData.SetDatabase(idsql, idsql, strSql);
    //         if (pC.value[0].toString() === "success") {
    //             OpenNotic(0,"Success", "Bạn đã xóa "+AccessData.IsDBNULL(itemSelect.Code,'') +" - "+AccessData.IsDBNULL(itemSelect.Name,'')+" thành công!!!", 's', null);
    //             await GetListDef(PageF);
    //             CloseModal();
    //             ResetValueColumn();
    //         }else{
    //             console.log(pC.value[0].toString());
    //             OpenNotic(0,"Error", "Lỗi không thể xóa??? " + pC.value[0].toString(), 'e', null);
    //         }
    //     }
    //     setLoading(false);
    // }
    // const [rowID, setRowID] = useState(0);
    // const [No, setNo] = useState("");
    // const [Name, setName] = useState("");
    // const [Name2, setName2] = useState("");
    // const [Address, setAddress] = useState("");
    // const [PhoneNo, setPhoneNo] = useState("");
    // const [SourceCode, setSourceCode] = useState("");
    // const [PostingFrom, setPostingFrom] = useState("");
    // const [PostingTo, setPostingTo] = useState("");
    // const [PostingTime, setPostingTime] = useState("");
    // const [Indentation, setIndentation] = useState("");
    // const [IndentationNo, setIndentationNo] = useState("");
    // const [Open, setOpen] = useState(0);
    // const [listSourceCode, setListSourceCode] = useState([]);
    // const getListSourceCode = async () => {
    //     setLoading(true);
    //     let strSQL = ` SELECT TOP 100 e.[Code],e.[Description] FROM [Source Code] e 
    //      ORDER BY e.[Code] `;
    //     let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
    //     if(h){
    //         let p = h.value[0];
    //         if (p) {
    //             const ListData = p.map((item) => ({
    //                 label: item.Code + " " + item.Description,
    //                 value: item.Code
    //             }));
    //             setListSourceCode(ListData);
    //         }           
    //     }        
    //     setLoading(false);
    // }

    const [fRowID, setfRowID] = useState(0);
    const [fResponsibilityCenter, setfResponsibilityCenter] = useState('');
    const [fType, setfType] = useState(0);
    const [fCode, setfCode] = useState('');
    const [fName, setfName] = useState('');
    const [fAcreageFloor, setfAcreageFloor] = useState(0);
    const [fNumberHouse, setfNumberHouse] = useState(0);
    const [fLimitWeight, setfLimitWeight] = useState(0);
    const [fValue, setfValue] = useState('');
    const [fDescription1, setfDescription1] = useState('');
    const [fDescription2, setfDescription2] = useState('');
    const [fDescription3, setfDescription3] = useState('');
    const [fDescription4, setfDescription4] = useState('');
    const [fDescription5, setfDescription5] = useState('');
    const [fLoginID, setfLoginID] = useState(userID);
    const [fLastUserModified, setfLastUserModified] = useState(userID);
    const [fLastDateModified, setfLastDateModified] = useState(moment(new Date()).format('yyyy-MM-DD'));    
    const [ListBuildingFloor, setListBuildingFloor] = useState([]);  
    const GetListBuildingFloor = async () =>{
        setLoading(true);
        setTextSearch('');
        let strSQL = " ";
        strSQL += " ";
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0];            
            setListBuildingFloor(list);        
        }
        setLoading(false);        
    }


    const [Contentview, setContentview] = useState('b');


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
        <>
            {Tabview === "g" || Tabview === "d" ? (
                <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1'>
                    <div className='w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
                        {/* <Icons.BsArrowLeft className="self-center mr-2" size={16} onClick={() => { props.handler('', -1) }} />
                <p className="self-center font-medium">{scrname}</p> */}
                        <div className="w-full h-7 flex">
                            <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                        </div>
                    </div>
                    {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                        <div className='flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                            <div className="flex flex-wrap w-screen items-center cursor-pointer">
                                <div className='divbutonH bg-[#0F3ED5]' title='Reload dữ liệu' onClick={debounce(() => { GetListDef(1); }, 500)}>
                                    <Icons.BsArrowClockwise size={18} color='#fff' />
                                </div>
                                {/* {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <div className='divbutonH bg-[#02c41c]' title='Thêm mới dữ liệu' onClick={()=>{OpenModal(1,"Thêm mới dữ liệu","",'',null)}}>
                                <FaPlus size={18} color='#fff'/>
                            </div>                        
                        ):(null)} 
                        {parseInt(itemSelect.RowID) >0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)?(
                            <div className='divbutonH bg-[#ffb854]' title='Chỉnh sửa dữ liệu' onClick={() => { OpenModal(2, "Chỉnh sửa dữ liệu", "", '', itemSelect) }}>
                                <RiEdit2Line size={18} color='#fff' />
                            </div>
                        ):(null)} 
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1)? (
                            <div className='divbutonH bg-[#ff0d00]' title='Xóa dữ liệu' onClick={() => { OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.Code, '') + " - " + AccessData.IsDBNULL(itemSelect.Name, ''), 'w', null) }}>
                                <IoIosTrash size={18} color='#fff' />
                            </div>
                        ) : (null)}        */}
                                {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                                    <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin' onClick={() => { OpenModal(22, "Xem thông tin dữ liệu", "", '', itemSelect) }}>
                                        <Icons.BsInfo size={20} color='#fff' />
                                    </div>
                                ) : (null)}
                                {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1 || parseInt(MenuRoles.Edit) === 1 || parseInt(MenuRoles.Delete) === 1|| parseInt(MenuRoles.Add) === 1) ? (
                                    <div className='divbutonH bg-[#0F3ED5]' title='Thông tin tòa nhà' onClick={() => { setTabview("b"); }}>
                                        <BsFillBuildingsFill size={16} color='#fff' />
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
                                        <input type="text" id="txtsearch" value={textSearch} onChange={(e) => { searchListDef(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                                    </div> */}
                                    <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                                        <IconsTi.TfiFilter size={16} color='#000' />
                                    </div>
                                </div>
                            </div>
                            <div className={`${AccessData.TableHO} w-screen overflow-auto my-2 flex items-start`}> {/* h-[calc(100vh-170px)] */}
                                <table className="table-auto w-full">
                                    <thead className="sticky top-0">
                                        <tr>
                                            <th></th>
                                            <th>{"Mã Số"}</th>
                                            <th>{"Tên"}</th>
                                            <th>{"Địa Chỉ"}</th>
                                            <th>{"Số ĐT"}</th>
                                            <th>{"Đơn Vị"}</th>
                                            <th>{"Ghi sổ từ ngày"}</th>
                                            <th>{"Ghi sổ đến ngày"}</th>
                                            {/* <th>{"T.G Cắt Đơn"}</th>   */}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {listDefFilter.length >0 && listDefFilter.map((item, i) => {
                                            let cs = "";
                                            if (item.RowID === itemSelect.RowID) { cs = "trSelect"; }
                                            return (
                                                <tr className={`${cs}`} key={i} onClick={() => { ClickRow(item) }}>
                                                    <td>{i + 1}</td>
                                                    <td>{AccessData.IsDBNULL(item.No, "")}</td>
                                                    <td>{AccessData.IsDBNULL(item.Name, "")}</td>
                                                    <td>{AccessData.IsDBNULL(item.Address, "")}</td>
                                                    <td>{AccessData.IsDBNULL(item.PhoneNo, "")}</td>
                                                    <td>{AccessData.IsDBNULL(item.SourceCode, "")}</td>
                                                    <td>{moment(item.PostingFrom).format('DD-MM-yyyy')}</td>
                                                    <td>{moment(item.PostingTo).format('DD-MM-yyyy')}</td>
                                                    {/* <td>{moment(item.PostingTime).format('HH:mm')}</td>    */}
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
                    {Tabview === "d" && itemSelect ? (
                        <div className='flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                            <div className="flex flex-wrap w-screen items-center cursor-pointer">
                                <div className='divbutonH bg-[#0F3ED5]' title='Reload dữ liệu' onClick={debounce(() => { GetListDef(1); }, 500)}>
                                    <Icons.BsArrowClockwise size={18} color='#fff' />
                                </div>
                                <div className='divbutonH bg-[#02c41c]' title='Thêm mới dữ liệu' onClick={() => { OpenModal(1, "Thêm mới dữ liệu", "", '', null) }}>
                                    <FaPlus size={18} color='#fff' />
                                </div>
                                {/* {parseInt(itemSelect.RowID) >0?(
                            <div className='divbutonH bg-[#ffb854]' title='Chỉnh sửa dữ liệu' onClick={() => { OpenModal(2, "Chỉnh sửa dữ liệu", "", '', itemSelect) }}>
                                <RiEdit2Line size={18} color='#fff' />
                            </div>
                        ):(null)} 
                        {parseInt(itemSelect.RowID) > 0 ? (
                            <div className='divbutonH bg-[#ff0d00]' title='Xóa dữ liệu' onClick={() => { OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.Code, '') + " - " + AccessData.IsDBNULL(itemSelect.Name, ''), 'w', null) }}>
                                <IoIosTrash size={18} color='#fff' />
                            </div>
                        ) : (null)}                 */}
                                <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin'>
                                    <Icons.BsInfo size={20} color='#fff' />
                                </div>
                                <div className='divbutonH bg-[#0F3ED5]' title='Xác nhận thông tin'>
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
                                </div>
                                <div className='flex ml-auto'>
                                    <div className='divSearchH'>
                                        <input type="text" id="txtsearch" value={textSearch} onChange={(e) => { searchListDef(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                                    </div>
                                    <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                                        <IconsTi.TfiFilter size={16} color='#000' />
                                    </div>
                                </div>
                            </div>
                            <div className={`${AccessData.TableHO} w-screen overflow-auto my-2 flex items-start`}> {/* h-[calc(100vh-170px)] */}
                                <table className="table-auto w-full">
                                    <thead className="sticky top-0">
                                        <tr>
                                            <th></th>
                                            <th></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {listDefFilter.map((item, i) => {
                                            let cs = "";
                                            // if(item.RowID === itemSelect.RowID){cs = "trSelect";}
                                            return (
                                                <tr className={`${cs}`} key={i} onClick={() => { setItemSelect(item) }}>
                                                    {/* <td className={`${lenpar}`}>{item.Code}</td>
                                            <td className={`${lenpar}`}>{item.Name}</td>
                                            <td>{item.Hide===0?(null):(<IconsMd.MdOutlineCheckBox className="m-auto" size={16} color='#07008a'/>)}</td>
                                            <td>{valp}</td>
                                            <td>{item.ParentMenu}</td>
                                            <td>{item.Link}</td>
                                            <td>{item.Icon!==''?(<DynamicIconMenu name={item.Icon}/>):(null)}</td>
                                            <td>{item.Sort}</td>
                                            <td>{moment(item.LastDateModified).format('DD/MM/yyyy HH:mm:ss')}</td>
                                            <td>{item.LoginID}</td> */}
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
                </div>
            ) : (null)}
            {Tabview === "b" && AccessData.IsDBNULL(itemSelect.No,"") !=="" ? (
                <div className='flex flex-wrap h-full w-full bg-transparent bg-cover'>
                    <div className='w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
                        <GrClose className="self-center mr-2" size={16} onClick={() => { setTabview("g");setItemSelect([]); }} />
                        <p className="self-center font-medium">{AccessData.IsDBNULL(itemSelect.Name,"") + " " + AccessData.IsDBNULL(itemSelect.No,"")}</p>
                    </div>
                    <div className='flex flex-wrap bg-[#fff] h-full w-screen'>
                        <div className='flex flex-wrap h-full w-[5%] max-md:w-1/4 py-1 px-1'>
                            {Contentview === "b" ? (
                                <div className='flex flex-wrap items-center justify-center h-full w-full py-2 px-1 border border-[#d8daf2] bg-[#0919ba] cursor-pointer'  title='Thông tin tòa nhà'>
                                    <IconsFa.FaBuildingCircleExclamation size={26} color='#fff'/>
                                </div>
                            ) : (
                                <div className='flex flex-wrap items-center justify-center h-full w-full py-2 px-1 border border-[#d8daf2] cursor-pointer'  title='Thông tin tòa nhà' onClick={() => { setContentview("b"); }} >
                                    <IconsFa.FaBuildingCircleExclamation size={26} color='#0F3ED5'/>
                                </div>
                            )}   
                            {Contentview === "h" ? (
                                <div className='flex flex-wrap items-center justify-center h-full w-full py-2 px-1 border border-[#d8daf2] bg-[#0919ba] cursor-pointer'  title='Thông tin căn hộ'>
                                    <IconsFa.FaHouseCircleExclamation size={26} color='#fff'/>
                                </div>
                            ) : (
                                <div className='flex flex-wrap items-center justify-center h-full w-full py-2 px-1 border border-[#d8daf2] cursor-pointer'  title='Thông tin căn hộ' onClick={() => {setContentview("h"); }} >
                                    <IconsFa.FaHouseCircleExclamation size={26} color='#0F3ED5'/>
                                </div>
                            )}  
                            {Contentview === "s" ? (
                                <div className='flex flex-wrap items-center justify-center h-full w-full py-2 px-1 border border-[#d8daf2] bg-[#0919ba]  cursor-pointer' title='Thông tin dịch vụ tòa nhà'>
                                    <IconsFa.FaServicestack size={26} color='#fff'/>
                                </div>
                            ) : (
                                <div className='flex flex-wrap items-center justify-center h-full w-full py-2 px-1 border border-[#d8daf2] cursor-pointer' title='Thông tin dịch vụ tòa nhà' onClick={() => { setContentview("s"); }} >
                                    <IconsFa.FaServicestack size={26} color='#0F3ED5'/>
                                </div>
                            )}                              
                            {Contentview === "c" ? (
                                <div className='flex flex-wrap items-center justify-center h-full w-full py-2 px-1 border border-[#d8daf2] bg-[#0919ba] cursor-pointer'  title='Thông tin lịch sử dụng dịch vụ chung'>
                                    <LuCalendarClock size={26} color='#fff'/>
                                </div>
                            ) : (
                                <div className='flex flex-wrap items-center justify-center h-full w-full py-2 px-1 border border-[#d8daf2] cursor-pointer' title='Thông tin lịch sử dụng dịch vụ chung' onClick={() => { setContentview("c");}} >
                                    <LuCalendarClock size={26} color='#0F3ED5'/>
                                </div>
                            )}
                            {Contentview === "i" ? (
                                <div className='flex flex-wrap items-center justify-center h-full w-full py-2 px-1 border border-[#d8daf2] bg-[#0919ba] cursor-pointer' title='Thông tin hóa đơn thu tiền'>
                                    <IconsFa.FaFileInvoiceDollar size={26} color='#fff'/>
                                </div>
                            ) : (
                                <div className='flex flex-wrap items-center justify-center h-full w-full py-2 px-1 border border-[#d8daf2] cursor-pointer'  title='Thông tin hóa đơn thu tiền' onClick={() => { setContentview("i"); }} >
                                    <IconsFa.FaFileInvoiceDollar size={26} color='#0F3ED5'/>
                                </div>
                            )}
                            {Contentview === "m" ? (
                                <div className='flex flex-wrap items-center justify-center h-full w-full py-2 px-1 border border-[#d8daf2] bg-[#0919ba] cursor-pointer' title='Thông tin bảo trì'>
                                    <IconsFa.FaGears size={28} color='#fff'/>
                                </div>
                            ) : (
                                <div className='flex flex-wrap items-center justify-center h-full w-full py-2 px-1 border border-[#d8daf2] cursor-pointer'  title='Thông tin bảo trì' onClick={() => { setContentview("m"); }} >
                                    <IconsFa.FaGears size={28} color='#0F3ED5'/>
                                </div>
                            )}                             
                        </div>
                        <div className='flex flex-wrap h-full w-[95%] max-md:w-3/4 py-1 pl-2'>
                            {Contentview === "b" ? (
                                <div className='flex flex-wrap items-center justify-center h-full w-full overflow-auto'>
                                    <div className='flex items-center h-10 w-full mb-1 py-[2px]'>
                                        <div className='divbutonH bg-[#0F3ED5]' title='Reload dữ liệu' onClick={debounce(() => {  }, 500)}>
                                            <Icons.BsArrowClockwise size={18} color='#fff' />
                                        </div>
                                        <div className='divbutonH bg-[#02c41c]' title='Thêm số tầng' onClick={() => {  }}>
                                            <Icons.BsStack size={14} color='#fff'/>
                                        </div>
                                        <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin dữ liệu' onClick={debounce(() => {  }, 500)}>
                                            <Icons.BsInfo size={18} color='#fff' />
                                        </div>
                                    </div>
                                    <div className='flex items-center justify-center h-full w-full mb-1 p-[1px] bg-[#0919ba]'>
                                        <div className='flex items-center justify-center h-11 w-11 p-1' title='Tầng 1'>
                                            <label className="block md:text-left mb-1 md:mb-0 pr-4 font-medium text-[14px] text-[#fff]">FL.1</label>
                                        </div>
                                        <div className='flex flex-wrap items-center h-full w-full px-1 bg-[#fff]'>
                                            <div className='divBoxHouse'></div>
                                        </div>
                                    </div>
                                </div>
                            ) : (<></>)}
                            {Contentview === "h" ? (
                                <></>
                            ) : (<></>)}
                            {Contentview === "s" ? (
                                <></>
                            ) : (<></>)}
                            {Contentview === "c" ? (
                                <></>
                            ) : (<></>)}
                            {Contentview === "i" ? (
                                <></>
                            ) : (<></>)}
                            {Contentview === "m" ? (
                                <></>
                            ) : (<></>)}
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
                <Loading />
            ) : (null)}
        </>
    );
}

