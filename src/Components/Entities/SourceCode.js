import {useEffect, useState} from 'react';
// import * as Icons from "react-icons/bs";
// import * as IconsFa from "react-icons/fa6";
// import * as IconsMd from "react-icons/md";
// import * as IconsRi from "react-icons/ri";
// import * as IconsTi from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
import { IoIosTrash } from "react-icons/io";
import AccessData from '../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
//import Loading2 from '../Assets/Loading2.gif';
import Pagination from '../Views/Pagination/Pagination';
import HeaderPage from '../Views/Menu/HeaderPage';
import { Loading } from '../Common';
import InputSearchList from '../Views/RowInput/InputSearchList';
import { BsArrowClockwise, BsSearch } from 'react-icons/bs';
import { FaPlus } from 'react-icons/fa';
import { RiEdit2Line } from 'react-icons/ri';
import { TfiFilter } from 'react-icons/tfi';
import { TableAutomatic } from '../Common/TableAutomatic';
export default function SourceCode(props) {
    const codemenu = props.codemenu; 
    const scrname = props.scrname;  
    const [UserRoles] = useState(props.data.UserRoles);  
    const [MenuRoles,setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    // const [userID] = useState(props.data.tb[0].UserID);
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
            setCode("");
            setDescription("");
            setAddress("");
            setPhonenumber("");
            setVATCode("");
            setEmail("");
            setPostfrom(moment(new Date()).format('yyyy-MM-DD'));
            setPostto(moment(new Date()).format('yyyy-MM-DD'));
            setWebsite("");
            setRowID(0);
        } else if (type === 2 || type === 22) {
            setCode(item.Code);
            setType(item.Type);
            setDescription(item.Description);
            setAddress(item.Address);
            setPhonenumber(item.PhoneNo);
            setVATCode(item.VATNo);
            setEmail(item.EMail);
            setPostfrom(moment(item.PostingFrom).format('yyyy-MM-DD'));
            setPostto(moment(item.PostingTo).format('yyyy-MM-DD'));
            setWebsite(item.Website);
            setRowID(item.RowID);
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
                        <div className="flex flex-row flex-wrap mb-4 w-full">
                            <div className="w-1/4 max-[450px]:w-full pl-2"> 
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Code(*):</label>
                            </div>
                            <div className="w-3/4 max-[450px]:w-full border rounded-md"> 
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline0" type="text"  placeholder='' value={code} 
                                onChange={(e) => { setCode(e.target.value) }} />
                            </div>
                        </div>
                        <div className="flex flex-row flex-wrap mb-4 w-full">
                            <div className="w-1/4 max-[450px]:w-full pl-2"> 
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Tên(*):</label>
                            </div>
                            <div className="w-3/4 max-[450px]:w-full border rounded-md"> 
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline00" type="text"  placeholder='' value={description} 
                                onChange={(e) => { setDescription(e.target.value) }} />
                            </div>
                        </div>  
                        <div className="flex flex-row flex-wrap mb-4 w-full">
                            <div className="w-1/4 max-[450px]:w-full pl-2"> 
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Địa chỉ:</label>
                            </div>
                            <div className="w-3/4 max-[450px]:w-full border rounded-md"> 
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline00" type="text"  placeholder='' value={address} 
                                onChange={(e) => { setAddress(e.target.value) }} />
                            </div>
                        </div> 
                        <div className="flex flex-row flex-wrap mb-4 w-full">
                            <div className="w-1/4 max-[450px]:w-full pl-2"> 
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Số điện thoại:</label>
                            </div>
                            <div className="w-3/4 max-[450px]:w-full border rounded-md"> 
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline00" type="text"  placeholder='' value={phonenumber} 
                                onChange={(e) => { setPhonenumber(e.target.value) }} />
                            </div>
                        </div> 
                        <div className="flex flex-row flex-wrap mb-4 w-full">
                            <div className="w-1/4 max-[450px]:w-full pl-2"> 
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Email:</label>
                            </div>
                            <div className="w-3/4 max-[450px]:w-full border rounded-md"> 
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline00" type="text"  placeholder='' value={Email} 
                                onChange={(e) => { setEmail(e.target.value) }} />
                            </div>
                        </div> 
                        <div className="flex flex-row flex-wrap mb-4 w-full">
                            <div className="w-1/4 max-[450px]:w-full pl-2"> 
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Mã số thuế:</label>
                            </div>
                            <div className="w-3/4 max-[450px]:w-full border rounded-md"> 
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline00" type="text"  placeholder='' value={VATCode} 
                                onChange={(e) => { setVATCode(e.target.value) }} />
                            </div>
                        </div> 
                        <div className="flex flex-row flex-wrap mb-4 w-full">
                            <div className="w-1/4 max-[450px]:w-full pl-2"> 
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Website:</label>
                            </div>
                            <div className="w-3/4 max-[450px]:w-full border rounded-md"> 
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline00" type="text"  placeholder='' value={website} 
                                onChange={(e) => { setWebsite(e.target.value) }} />
                            </div>
                        </div> 
                        <div className="flex flex-row flex-wrap mb-4 w-full">
                            <div className="w-1/4 max-[450px]:w-full pl-2"> 
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Ghi sổ từ ngày:</label>
                            </div>
                            <div className="w-3/4 max-[450px]:w-full border rounded-md"> 
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline01" type="date" placeholder='' value={postfrom}
                                    onChange={(e) => { setPostfrom(e.target.value) }} />
                            </div>
                        </div>                        
                        <div className="flex flex-row flex-wrap mb-4 w-full">
                            <div className="w-1/4 max-[450px]:w-full pl-2"> 
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Ghi sổ đến ngày:</label>
                            </div>
                            <div className="w-3/4 max-[450px]:w-full border rounded-md"> 
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline02" type="date" placeholder='' value={postto}
                                    onChange={(e) => { setPostto(e.target.value) }} />
                            </div>
                        </div> 
                        <div className="flex flex-row flex-wrap mb-4 w-full">
                            <div className="w-1/4 max-[450px]:w-full pl-2"> 
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Type:</label>
                            </div>
                            <div className="w-3/4 max-[450px]:w-full border rounded-md"> 
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px] text-right" id="inline03" type="number" placeholder='' value={Type}
                                    onChange={(e) => { setType(parseInt(e.target.value)) }} />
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
        setCode("");
        setDescription("");
        setAddress("");
        setPhonenumber("");
        setVATCode("");
        setEmail("");
        setPostfrom(moment(new Date()).format('yyyy-MM-DD'));
        setPostto(moment(new Date()).format('yyyy-MM-DD'));
        setWebsite("");
        setRowID(0);
        setItemSelect([]);
    }
    const GetListDef = async (p) =>{
        setLoading(true);
        //setTextSearch('');
        let strSQL = `SELECT s.[RowID],s.[Code],s.[Description],s.[Short Name] [ShortName],isnull(s.[Type],0) [Type],s.[Address],s.[VAT Registration No_] [VATNo], 
                s.[E-Mail] [EMail],s.[Posting From] [PostingFrom],s.[Posting To] [PostingTo],s.[Website],s.[Registration No_] [RegisNo],s.[Latitude],s.[Phone No_] [PhoneNo], 
                s.[Longitude],isnull(s.[Code],'') + ';' + isnull(s.[Description],'') + ';' + isnull(s.[Short Name],'')+ ';' + 
                isnull(s.[Address],'')+ ';' + isnull(s.[VAT Registration No_],'')+ ';' + isnull(s.[E-Mail],'')+ ';' + convert(nvarchar(10),isnull(s.[Posting From],''))+ ';' 
                + convert(nvarchar(10),isnull(s.[Posting To],'')) + ';' + isnull(s.[Website],'')+ ';' + isnull(s.[Registration No_],'')+ ';' + isnull(s.[Phone No_],'') as [Searchname] 
                FROM [Source Code] s  ORDER BY [Code];`;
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
    // const searchListDef2= (text) => {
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
    const AddNewRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let Codestr = code.toString().trim();
        const CodePattern = /^[A-Za-z0-9]+$/;
        if (!CodePattern.test(Codestr)) {
            check = 1;
            error += "Mã chỉ được nhập các ký tự [A-z 0-9]!!!.\r\n";
        }        
        else if (Codestr.length < 1 || AccessData.CheckValidString(Codestr) === false) {
            check = false;
            error += "Mã " + Codestr + " không đúng!!!.\r\n";
        } else {
            const CheckData = listDef.filter((item) => {
                const itemData = item.Code ;
                const textData = Codestr;
                return itemData===textData;
            });
            if (CheckData.length > 0) {
                check = false;
                error += "Mã " + Codestr + "  đã tồn tại!!!.\r\n";
            }
        }
        if (description.length < 1) {
            check = false;
            error += "Tên không được rỗng!!!. ";
        }
        if (AccessData.CheckValidString(description + address + phonenumber + VATCode + website) === false) {
            check = false;
            error += "Dữ liệu nhập vào không được chứa ký tự đặc biệt!!!.\r\n";
        }   
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let strSQL = `INSERT INTO [Source Code]([Code],[Description],[Short Name],[Type],[Address],[VAT Registration No_],[E-Mail],[Posting From],[Posting To],[Website],[Registration No_],
                [Latitude],[Phone No_],[Longitude],[Totaling],[Country Code],[City],[County],[Fax No_])
                VALUES(N'${Codestr}',N'${description.toUpperCase()}',N'',${Type},N'${address}',N'${VATCode}',N'${Email}','${moment(postfrom).format('YYYY-MM-DD')}','${moment(postto).format('YYYY-MM-DD')}',
                N'${website}',N'',N'',N'${phonenumber}',N'',N'',N'',N'',N'',N'');`;
            let pC = await AccessData.SetDatabase(idsql, idsql, strSQL);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã thêm mới "+Codestr+" - "+description+" thành công!!!\r\n", 's', null);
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
        const CodePattern = /^[A-Za-z0-9]+$/;
        if (!CodePattern.test(Codestr)) {
            check = 1;
            error += "Mã chỉ được nhập các ký tự [A-z 0-9]!!!.\r\n";
        }        
        else if (Codestr.length < 1 || AccessData.CheckValidString(Codestr) === false) {
            check = false;
            error += "Mã " + Codestr + " không đúng!!!.\r\n";
        } else {
            const CheckData = listDef.filter((item) => {
                return item.Code === Codestr && item.RowID !== rowID;
            });
            if (CheckData.length > 0) {
                check = false;
                error += "Mã " + Codestr + "  đã tồn tại!!!.\r\n";
            }
        }
        if (description.length < 1) {
            check = false;
            error += "Tên không được rỗng!!!.\r\n";
        }
        if (AccessData.CheckValidString(description + address  + phonenumber + VATCode + website) === false) {
            check = false;
            error += "Dữ liệu nhập vào không được chứa ký tự đặc biệt!!!.\r\n";
        }      
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let strSQL = `UPDATE [Source Code] set [Code] = N'${Codestr}',[Description] = N'${description.toUpperCase()}',[Type]=${Type},[Address]=N'${address}', 
                [VAT Registration No_] = N'${VATCode}',[E-Mail] = N'${Email}',[Posting From] = '${moment(postfrom).format('YYYY-MM-DD')}',[Posting To] = '${moment(postto).format('YYYY-MM-DD')}',
                [Website] = N'${website}',[Phone No_]=N'${phonenumber}'
                WHERE [RowID] = ${rowID};`;             
            let pC = await AccessData.SetDatabase(idsql, idsql, strSQL);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã cập nhật "+Codestr +" - "+description+" thành công!!!\r\n", 's', null);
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
        if(!itemSelect || parseInt(itemSelect.RowID)<1){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu cần xóa!!!\r\n ';
        } 
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let strSql = `DELETE FROM [Source Code] WHERE [RowID] = ${parseInt(itemSelect.RowID)};`;
            let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                CloseModal();
               OpenNotic(0,"Success", "Bạn đã xóa "+AccessData.IsDBNULL(itemSelect.Code,'') +" - "+AccessData.IsDBNULL(itemSelect.description,'')+" thành công!!!", 's', null);
                ResetValueColumn();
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
    const [code, setCode] = useState("");
    const [description, setDescription] = useState("");
    const [address, setAddress] = useState("");
    const [VATCode, setVATCode] = useState("");
    const [phonenumber, setPhonenumber] = useState("");
    const [Email, setEmail] = useState("");
    const [website, setWebsite] = useState("");
    const [Type, setType] = useState(0);
    const [postfrom, setPostfrom] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [postto, setPostto] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [rowID, setRowID] = useState(0);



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
                            <div className='divbutonH bg-[#02c41c]' title='Thêm mới dữ liệu' onClick={() => { OpenModal(1, "Thêm mới dữ liệu", "", '', null) }}>
                                <FaPlus size={18} color='#fff' />
                            </div>
                        ) : (null)} 
                        {parseInt(itemSelect.RowID) >0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)?(
                            <div className='divbutonH bg-[#ffb854]' title='Chỉnh sửa dữ liệu' onClick={() => { OpenModal(2, "Chỉnh sửa dữ liệu", "", '', itemSelect) }}>
                                <RiEdit2Line size={18} color='#fff' />
                            </div>
                        ):(null)} 
                        {parseInt(itemSelect.RowID) > 0  && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <div className='divbutonH bg-[#ff0d00]' title='Xóa dữ liệu' onClick={() => { OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.Code, '') + " - " + AccessData.IsDBNULL(itemSelect.Name, ''), 'w', null) }}>
                                <IoIosTrash size={18} color='#fff' />
                            </div>
                        ) : (null)}  
                        <div className='flex ml-auto'>
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                            setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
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
                                Title: ['Mã','Tên','Địa chỉ','SĐT','E-mail','Mã số thuế','Website','Ghi số từ ngày','Ghi số đến ngày','Type'],
                                Column: ['Code','Description','Address','PhoneNo','EMail','VATNo','Website','PostingFrom','PostingTo','Type'],
                                ColumnType: ['','','','','','','','d','d','n|0'],
                                ColumnClass: ['','','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','',''],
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

