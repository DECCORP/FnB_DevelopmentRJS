import {useEffect, useState} from 'react';
// import * as Icons from "react-icons/bs";
// import * as IconsFa from "react-icons/fa6";
//import * as IconsMd from "react-icons/md";
// import * as IconsRi from "react-icons/ri";
// import * as IconsTi from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
import { IoIosTrash } from "react-icons/io";
import AccessData from '../../../../AccessData/AccessData';
//import moment from 'moment';
import { debounce } from 'lodash';
//import Loading2 from '../Assets/Loading2.gif';
import { Select } from "antd";
import Pagination from '../../../Views/Pagination/Pagination';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import { Loading } from '../../../Common';
import { BsArrowClockwise, BsSearch } from 'react-icons/bs';
import { FaPlus } from 'react-icons/fa';
import { RiEdit2Line } from 'react-icons/ri';
import { TfiFilter } from 'react-icons/tfi';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { TableAutomatic } from '../../../Common/TableAutomatic';
export default function Location(props) {
    const codemenu = props.codemenu; 
    const scrname = props.scrname;  
    const [UserRoles] = useState(props.data.UserRoles);  
    const [MenuRoles,setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    //const [userID] = useState(props.data.tb[0].UserID);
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
    const [Tabview] = useState('g');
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
            setNo("");
            setName("");
            setAddress("");
            setType("");
            setPhoneNo("");
            setSourceCode("");
            setResponsibilityCenter("");
            setAssetNo("");
            setUseADCS(0);
            setInventoryValueZero("");
            setCheckApplyLocation(0);
            setTransferDate(0);
            setTotaling(0);
            // setOpen(false);
            // setOpen2(false);
            (async () => {
                await GetListSourceCode();  
                await GetListResponsibility(); 
                await GetListType();               
            })();
        } else if (type === 2 || type === 22) {
            setNo(AccessData.IsDBNULL(item.No, ""));
            //setTemp(AccessData.IsDBNULL(item.No, ""));
            setName(AccessData.IsDBNULL(item.Name, ""));
            setAddress(AccessData.IsDBNULL(item.Address, ""))
            setTypeNo(AccessData.IsDBNULL(item.Type, 0));
            setType(AccessData.IsDBNULL(item.eType, ""));
            setPhoneNo(AccessData.IsDBNULL(item.PhoneNo, ""));
            setSourceCode(AccessData.IsDBNULL(item.SourceCode, ""));
            setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, ""));
            setAssetNo(AccessData.IsDBNULL(item.dAssetNo, ""));
            setAssetNoCode(AccessData.IsDBNULL(item.AssetNo, 0));
            setUseADCS(AccessData.IsDBNULL(item.UseADCS, 0));
            setInventoryValueZero(AccessData.IsDBNULL(item.fInventoryValueZero, ""));
            setInventoryValueZeroNo(AccessData.IsDBNULL(item.InventoryValueZero, 0));
            setCheckApplyLocation(AccessData.IsDBNULL(item.CheckApplyLocation, 0));
            setTransferDate(AccessData.IsDBNULL(item.CheckApplyLocation, 0));
            setTotaling(AccessData.IsDBNULL(item.Totaling, 0));
            // setOpen(false);
            // setOpen2(false);
            setRowID(AccessData.IsDBNULL(item.RowID, 0));
            (async () => {
                await GetListSourceCode();  
                await GetListResponsibility(); 
                await GetListType();               
            })();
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
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px] bg-white">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline0" type="text"  placeholder='' value={No} 
                                onChange={(e) => { setNo(e.target.value) }} />
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Tên(*):</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px] bg-white">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline00" type="text"  placeholder='' value={Name} 
                                onChange={(e) => { setName(e.target.value) }} />
                            </div>
                        </div>  
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Địa chỉ:</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px] bg-white">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline00" type="text"  placeholder='' value={Address} 
                                onChange={(e) => { setAddress(e.target.value) }} />
                            </div>
                        </div> 
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Số điện thoại:</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px] bg-white">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline00" type="text"  placeholder='' value={PhoneNo} 
                                onChange={(e) => { setPhoneNo(e.target.value) }} />
                            </div>
                        </div> 
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Chi nhánh(*):</label>
                            </div>
                            <div className="w-3/4">
                                <div className="relative mt-auto">
                                    <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={SourceCode} onChange={(value) => { setSourceCode(value); }} >
                                        {listSourceCode.map(({ label, value }) => (
                                            <Select.Option value={value} key={label}>{label}</Select.Option>
                                        ))}
                                    </Select >
                                </div>                                                        
                            </div>
                        </div>  
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">TTPP(*):</label>
                            </div>
                            <div className="w-3/4">
                                <div className="relative mt-auto">
                                    <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={ResponsibilityCenter} onChange={(value) => { setResponsibilityCenter(value); }} >
                                        {listResponsibility.map(({ label, value, sourcesode }) => {
                                            if(AccessData.IsDBNULL(SourceCode,'')!=='' && AccessData.IsDBNULL(SourceCode,'')===sourcesode){
                                                return(
                                                    (                                            
                                                        <Select.Option value={value} key={label}>{label}</Select.Option>
                                                    )
                                                );
                                            }
                                        })}
                                    </Select >
                                </div>                                                        
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Loại(*):</label>
                            </div>
                            <div className="w-3/4">
                                <div className="relative mt-auto">
                                    <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={Type} onChange={(value) => { setType(value); }} >
                                        {listType.map(({ label, value }) => (                                            
                                            <Select.Option value={value} key={label}>{label}</Select.Option>
                                        ))}
                                    </Select >
                                </div>                                                        
                            </div>
                        </div>
                    </div>
                    <div className="footerModal">
                        {parseInt(RowID) < 1 && No.toString().length > 0 && Name.toString().length > 0 && typeModal === 1 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
                                Thêm mới
                            </button>
                        ) : (null)}                          
                        {parseInt(RowID) > 0 && No.toString().length > 0 && Name.toString().length > 0 && typeModal === 2 ? (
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
    //const [InsertTable, setInsertTable] = useState([]);
    const [loading, setLoading] = useState(true);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);    
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]); 
    const ResetValueColumn = () => { 
        setNo("");
        setName("");
        setAddress("");
        setType("");
        setPhoneNo("");
        setSourceCode("");
        setResponsibilityCenter("");
        setAssetNo("");
        setUseADCS(0);
        setInventoryValueZero("");
        setCheckApplyLocation(0);
        setTransferDate(0);
        setTotaling(0);
        // setOpen(false);
        // setOpen2(false);
        setItemSelect([]);
    }
    const GetListDef = async (p) =>{
        setLoading(true);
        //setTextSearch('');
        let strSQL = `SELECT c.[RowID],d.[Description] [dAssetNo],e.[Description] [eType],f.[Description] [fInventoryValueZero],c.[Code] [No],c.[Name],c.[Source Code] [SourceCode],c.[Address],c.[Address 2] [Address2],c.[City],c.[Phone No_] [PhoneNo],c.[Telex No_] [TelexNo], c.[Fax No_] [FaxNo],c.[Contact],c.[Post Code] [PostCode], 
            c.[County],c.[E-Mail] [EMail],c.[Home Page] [HomePage],c.[Country Code] [CountryCode], 
            c.[Responsibility Center] [ResponsibilityCenter], 
            c.[Account Type] [AccountType],c.[Totaling],c.[Type],c.[Status], 
            c.[Longitude],c.[Latitude],c.[Location Code] [LocationCode],c.[HotKey], 
            c.[Posting From] [PostingFrom],c.[Posting To] [PostingTo],c.[Inventory Value Zero] [InventoryValueZero], 
            c.[Search Name] [SearchName]
            FROM [Location] c LEFT JOIN [DataIntLookup] d ON c.[Asset No_]=d.[Code] and d.[Type] =7 AND d.[YourReference] = 'key' LEFT JOIN [DataIntLookup] e ON c.[Type]=e.[Code] and e.[Type] =8 AND e.[YourReference] = 'lo' LEFT JOIN [DataIntLookup] f ON c.[Inventory Value Zero]=f.[Code] and f.[Type] =9 AND f.[YourReference] = 'ivz'  
            ORDER BY c.[Source Code],c.[Responsibility Center],c.[Code] `;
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

    const AddNewRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let Codestr = No.toString().trim();
        const CodePattern = /^[A-Za-z0-9]+$/;
        if (!CodePattern.test(Codestr)) {
            check = 1;
            error += "Mã chỉ được nhập các ký tự [A-z 0-9]!!!.\r\n";
        }        
        if (Codestr.length < 1 || AccessData.CheckValidString(Codestr) === false) {
            check = 1;
            error += "Mã " + Codestr + " không đúng!!!.\r\n";
        } else {
            let CheckResult = listDef.filter((item) => {
                return item.No === Codestr;
            });
            if (CheckResult.length > 0) {
                check = 1;
                error += "Mã " + Codestr + " đã tồn tại!!!.\r\n ";
            }
        }
        if (Name.length < 1 ) {
            check = 1;
            error += "Chưa nhập tên!!!.\r\n";
        }
        if (SourceCode.length < 1 ) {
            check = 1;
            error += "Chưa nhập chi nhánh!!!.\r\n";
        }
        if (ResponsibilityCenter.length < 1 ) {
            check = 1;
            error += "Chưa nhập trung tâm phân phối!!!.\r\n";
        }
        if (AccessData.CheckValidString(Name + Address + PhoneNo + SourceCode + ResponsibilityCenter + AssetNo + Type + InventoryValueZero) === false) {
            check = false;
            error += "Dữ liệu nhập vào không được chứa ký tự đặc biệt!!!.\r\n ";
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let strcolin = "[Code],[Name],[Address],[Phone No_],[Source Code],[Responsibility Center],[Asset No_],[Use ADCS],[Type],[Inventory Value Zero],[Check Apply Location],[Transfer Date],[Totaling]";
            let H = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "Location", strcolin);
            if (H) {
                let strSql = H.value[0];
                strSql = strSql.replaceAll("_0Code0_", Codestr);
                strSql = strSql.replaceAll("_0Name0_", AccessData.IsDBNULL(Name, ""));
                strSql = strSql.replaceAll("_0Address0_", AccessData.IsDBNULL(Address, ""))
                strSql = strSql.replaceAll("_0Phone No_0_", AccessData.IsDBNULL(PhoneNo, ""))
                strSql = strSql.replaceAll("_0Source Code0_", AccessData.IsDBNULL(SourceCode, ""))
                strSql = strSql.replaceAll("_0Responsibility Center0_", AccessData.IsDBNULL(ResponsibilityCenter, ""))
                strSql = strSql.replaceAll("_0Asset No_0_", AccessData.IsDBNULL(AssetNoCode, ""))
                strSql = strSql.replaceAll("_0Use ADCS0_", AccessData.IsDBNULL(UseADCS, 0))
                strSql = strSql.replaceAll("_0Type0_", AccessData.IsDBNULL(TypeNo, 0))
                strSql = strSql.replaceAll("_0Inventory Value Zero0_", AccessData.IsDBNULL(InventoryValueZeroNo, 0))
                strSql = strSql.replaceAll("_0Check Apply Location0_", AccessData.IsDBNULL(CheckApplyLocation, 0))
                strSql = strSql.replaceAll("_0Transfer Date0_", AccessData.IsDBNULL(TransferDate, null))
                strSql = strSql.replaceAll("_0Totaling0_", AccessData.IsDBNULL(Totaling, 0))
                let pC = await AccessData.SetDatabase(idsql, idsql, strSql);
                if (pC.value[0].toString() === "success") {
                    OpenNotic(0,"Success", "Bạn đã thêm mới "+Codestr.toString() +" - "+Name.toString()+" thành công!!!\r\n", 's', null);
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
    const UpdateRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let Codestr = No.toString().trim();
        const CodePattern = /^[A-Za-z0-9]+$/;
        if (!CodePattern.test(Codestr)) {
            check = 1;
            error += "Mã chỉ được nhập các ký tự [A-z 0-9]!!!.\r\n";
        }        
        else if (Codestr.length < 1 || AccessData.CheckValidString(Codestr) === false) {
            check = 1;
            error += "Mã " + Codestr + " không đúng!!!.\r\n";
        } else {
            let CheckResult = listDef.filter((item) => {
                return item.No === Codestr && parseInt(item.RowID) !== parseInt(RowID);
            });
            if (CheckResult.length > 0) {
                check = 1;
                error += "Mã " + Codestr + " đã tồn tại!!!.\r\n " ;
            }
        }
        if (Name.length < 1 ) {
            check = 1;
            error += "Chưa nhập tên!!!.\r\n";
        }
        if (SourceCode.length < 1 ) {
            check = 1;
            error += "Chưa nhập chi nhánh!!!.\r\n";
        }
        if (ResponsibilityCenter.length < 1 ) {
            check = 1;
            error += "Chưa nhập trung tâm phân phối!!!.\r\n";
        }
        if (AccessData.CheckValidString(Name + Address + PhoneNo + SourceCode + ResponsibilityCenter + AssetNo + Type + InventoryValueZero) === false) {
            check = 1;
            error += "Dữ liệu nhập vào không được chứa ký tự đặc biệt!!!.\r\n ";
        }        
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let strSql =`UPDATE [Location] set [Code]=N'${Codestr}' ,[Name]=N'${AccessData.IsDBNULL(Name, "")}',[Address] = N'${AccessData.IsDBNULL(Address, "")}',[Phone No_] = N'${AccessData.IsDBNULL(PhoneNo, "")}',[Source Code]=N'${AccessData.IsDBNULL(SourceCode, "")}', [Responsibility Center] = N'${AccessData.IsDBNULL(ResponsibilityCenter, "")}',[Asset No_] = N'${AccessData.IsDBNULL(AssetNoCode, "")}',
                    [Type] = ${AccessData.IsDBNULL(TypeNo, 0)},[Inventory Value Zero] = ${AccessData.IsDBNULL(InventoryValueZeroNo, 0)},[Transfer Date] = ${AccessData.IsDBNULL(TransferDate, null)},[Use ADCS] = ${AccessData.IsDBNULL(UseADCS, 0)},[Check Apply Location] = ${AccessData.IsDBNULL(CheckApplyLocation, 0)},[Totaling] = ${AccessData.IsDBNULL(Totaling, 0)}
                    WHERE [RowID] = ${RowID};`;           
            let pC = await AccessData.SetDatabase(idsql, idsql, strSql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã cập nhật "+Codestr.toString() +" - "+Name.toString()+" thành công!!!\r\n", 's', null);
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
            let strSql = `DELETE FROM [Location] WHERE [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID,0)};`;
            let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã xóa "+AccessData.IsDBNULL(itemSelect.Code,'') +" - "+AccessData.IsDBNULL(itemSelect.Name,'')+" thành công!!!", 's', null);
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
    const [No, setNo] = useState("");
    //const [Temp, setTemp] = useState("");
    const [Name, setName] = useState("");
    const [Address, setAddress] = useState();
    const [Type, setType] = useState("");
    const [TypeNo, setTypeNo] = useState(0);
    const [PhoneNo, setPhoneNo] = useState("");
    const [SourceCode, setSourceCode] = useState("");
    const [ResponsibilityCenter, setResponsibilityCenter] = useState("");
    const [AssetNo, setAssetNo] = useState("");
    const [AssetNoCode, setAssetNoCode] = useState("");
    const [UseADCS, setUseADCS] = useState(0);
    const [InventoryValueZero, setInventoryValueZero] = useState("");
    const [InventoryValueZeroNo, setInventoryValueZeroNo] = useState("");
    const [CheckApplyLocation, setCheckApplyLocation] = useState(0);
    const [TransferDate, setTransferDate] = useState("");
    const [Totaling, setTotaling] = useState("");
    const [RowID, setRowID] = useState(null);
    // const [Open, setOpen] = useState("");
    // const [Open2, setOpen2] = useState("");
    const [listSourceCode, setListSourceCode] = useState([]);
    const [listResponsibility, setListResponsibility] = useState([]);
    const GetListSourceCode = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[Code],e.[Description] FROM [Source Code] e ORDER BY e.[Code];`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Description + " " + item.Code,
                    value: item.Code
                }));
                setListSourceCode(ListData);
            }           
        }  
        setLoading(false); 
    }
    const GetListResponsibility = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[Code],e.[Name],e.[Source Code] [SourceCode] FROM [Responsibility Center] e ORDER BY e.[Code];`;        
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    sourcecode: item.SourceCode,
                    label: item.Name + " " + item.Code,
                    value: item.Code
                }));
                setListResponsibility(ListData);
            }           
        }  
        setLoading(false);    
    }
    const [listType, setListType] = useState([]);
    const GetListType = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[Code],e.[Description] FROM [DataIntLookup] e 
        Where e.[Type] =8 AND e.[YourReference] = 'lo' 
        ORDER BY e.[Code];`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Description + " " + item.Code,
                    value: item.Code
                }));
                setListType(ListData);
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

    useEffect(() => {       
        (async () => {
            await GetListDef(1);
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);
        })();
        // window.addEventListener('keydown', e => {
        //     // if (e.key === 'Escape') {
        //     //     setItemSelect([]);
        //     // }
        // });
    }, []);
    return(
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
                            <BsArrowClockwise size={18} color='#fff' />
                        </div> 
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <div className='divbutonH bg-[#02c41c]' title='Thêm mới dữ liệu' onClick={()=>{OpenModal(1,"Thêm mới dữ liệu","",'',null)}}>
                                <FaPlus size={18} color='#fff'/>
                            </div>
                        ):(null)} 
                        {parseInt(itemSelect.RowID) >0  && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)?(
                            <div className='divbutonH bg-[#ffb854]' title='Chỉnh sửa dữ liệu' onClick={() => { OpenModal(2, "Chỉnh sửa dữ liệu", "", '', itemSelect) }}>
                                <RiEdit2Line size={18} color='#fff' />
                            </div>
                        ):(null)} 
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1)? (
                            <div className='divbutonH bg-[#ff0d00]' title='Xóa dữ liệu' onClick={() => { OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.No, '') + " - " + AccessData.IsDBNULL(itemSelect.Name, ''), 'w', null) }}>
                                <IoIosTrash size={18} color='#fff' />
                            </div>
                        ) : (null)} 
                        {/* {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                            <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin' onClick={() => { OpenModal(22, "Xem thông tin dữ liệu", "", '', itemSelect) }}>
                                <Icons.BsInfo size={20} color='#fff' />
                            </div>
                        ) : (null)}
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
                        </div> */}
                        <div className='flex ml-auto'>
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                            setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                                          
                            {/* <div className='divSearchH'>                            
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e)=>{searchListDef(e.target.value)}} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..."/>
                            </div> */}
                            <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                                <TfiFilter size={16} color='#000' />
                            </div>
                        </div>
                    </div>
                    <div className={`${AccessData.TableHO} w-screen overflow-auto my-2 flex items-start`}> {/* h-[calc(100vh-170px)] */}
                        <TableAutomatic
                            List={listDef}
                            ListFilter={listDefFilter}
                            ClickRow={ClickRow}
                            RowSelect={itemSelect}
                            ColumnKey={"RowID"}
                            SumColumn={false}
                            indexCol={false}
                            FixColumn={0}
                            ArrayColumn={{
                                Title: ['Mã','Tên','Địa chỉ','SĐT','Chi Nhánh','TTPP','Loại'],
                                Column: ['No','Name','Address','PhoneNo','SourceCode','ResponsibilityCenter','eType'],
                                ColumnType: ['','','','','','',''],
                                ColumnClass: ['','','','','','',''],
                                ColumnFormat: ['','','','','','',''],
                                ReturnSumColumn: ['','','','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                        />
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

