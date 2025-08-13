import { useEffect, useState } from 'react';
import { GrClose } from "react-icons/gr";
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import Pagination from '../../../Views/Pagination/Pagination';
import RowInput from '../../../Views/RowInput/RowInput';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import { Label, Loading } from '../../../Common';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { BsInfo, BsSearch } from 'react-icons/bs';
import { TfiFilter } from 'react-icons/tfi';
import { TableAutomatic } from '../../../Common/TableAutomatic';
import Button from "../../../Views/Button/Button";
import AddNew from '../../../Features/ERP/PR/Project/AddNew';
import { InputContainer } from '../../../Container';
import TabContent from '../../../Views/TabContent/TabContent';
import Update from '../../../Features/ERP/PR/Project/Update';
import ItemByProject from './ItemByProject';
import CustomerByProject from './CustomerByProject';
import CustomerItemByProject from './CustomerItemByProject';
import Submit from '../../../Features/ERP/PR/Project/Submit';
import ReOpen from '../../../Features/ERP/PR/Project/ReOpen';
import Delete from '../../../Features/ERP/PR/Project/Delete';
import Approve from '../../../Features/ERP/PR/Project/Approve';
export default function Project(props) {
    const codemenu = props.codemenu; 
    const scrname = props.scrname;  
    const [UserRoles] = useState(props.data.UserRoles);  
    const [MenuRoles,setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
    //const [Employee] = useState(props.data.tb[0].EmployeeNo);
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
                        <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={ffFromDate} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 1, kind: "date", id: "FFRowInput01", mode: "",
                                title: "Từ ngày", bgstyle1: "flex md:items-end mb-2 w-full",bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "border rounded-md", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={ffToDate} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 2, kind: "date", id: "FFRowInput02", mode: "",
                                title: "Đến ngày", bgstyle1: "flex md:items-end mb-2 w-full",bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "border rounded-md", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={ffTypeP} List={listDataType} type={0} params={{
                                readOnly: false, allowClear: true, type: 3, kind: "select", id: "FFRowInput03", mode: "",
                                title: "Loại", bgstyle1: "flex md:items-end mb-2 w-full",bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={ffStatus} List={listStatus} type={0} params={{
                                readOnly: false, allowClear: true, type: 4, kind: "select", id: "FFRowInput06", mode: "",
                                title: "Trạng thái", bgstyle1: "flex md:items-end mb-2 w-full",bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        {/* <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={ffEmp} List={null} type={0} params={{
                                readOnly: false, allowClear: true, type: 5, kind: "select", id: "FFRowInput04", mode: "",
                                title: "Nhân viên", bgstyle1: "flex md:items-end mb-2 w-full",bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div> */}
                        <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={ffUserID} List={null} type={0} params={{
                                readOnly: false, allowClear: true, type: 6, kind: "input", id: "FFRowInput05", mode: "",
                                title: "Người dùng", bgstyle1: "flex md:items-end mb-2 w-full",bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "border rounded-md", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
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
    // const [showNotic, setShowNotic] = useState(false);
    // const [typeNotic, setTypeNotic] = useState(0);
    // const [typeWNotic, setTypeWNotic] = useState('');
    // const [titleNotic, setTitleNotic] = useState('');
    // const [contentNotic, setContentNotic] = useState('');
    // const OpenNotic = (type,title,content,typeW,item) =>{
    //     setShowNotic(true);
    //     setTypeNotic(type);
    //     setTitleNotic(title);
    //     setContentNotic(content);
    //     setTypeWNotic(typeW.toLowerCase());
    // }
    // const CloseNotic = () =>{
    //     setShowNotic(false);
    //     setTypeNotic(0);
    //     setTitleNotic('');
    //     setContentNotic('');
    //     setTypeWNotic('');
    // }
    // const ReturnNotic = () =>{
    //     if(typeNotic===0){
    //         return(
    //             <div className="modaldiv3">
    //                 <div className={`headerModal ${typeWNotic === 'e' ? ("bg-[#ff0000]") : (typeWNotic === 'w' ? ("bg-[#fab237]") : (typeWNotic === 's' ? ("bg-[#02ad24]") : (null)))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWNotic !== '' ? ("text-[#fff]") : (null)}`}>{titleNotic}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => CloseNotic()}> <GrClose size={18} color={typeNotic !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                 <div className="bodyModal">
    //                     <p className="leading-relaxed text-wrap">
    //                         {contentNotic}
    //                     </p>
    //                 </div>
    //                 <div className="footerModal">
    //                     <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={() => CloseNotic()}>
    //                         Close
    //                     </button>
    //                 </div>
    //             </div>
    //         );
    //     }
    // }
    // const [InsertTable, setInsertTable] = useState([]);
    const [loading, setLoading] = useState(true);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);    
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [itemSelect, setItemSelect] = useState([]); 
    
    const GetListDef = async (p) =>{
        setLoading(true);
        let strSQL = `SELECT a.[RowID] [RowID],a.[Project Posting Group] [ProjectPostingGroup],a.[No_] [No],a.[Name] [Name],a.[Account Type] [AccountType],a.[Totaling] [Totaling],c.[Currency Code] [CurCode],c.[VAT Bus_ Posting Group] [VATBPG],
            a.[Description] [Description],a.[Search Description] [SearchDescription],a.[Bill-to Customer No_] [BilltoCustomerNo],a.[Creation Date] [CreationDate],isnull(d.[Description],a.[Status]) [Statusname],
            a.[Starting Date] [StartingDate],a.[Ending Date] [EndingDate],a.[Completion Date] [CompletionDate],a.[Deadline] [Deadline],a.[Status] [Status],a.[Blocked] [Blocked],a.[Profile Amount] [ProfileAmount],
            a.[Last Date Modified] [LastDateModified],a.[Vendor No_] [VendorNo],a.[Investor] [Investor],c.[Name] [InvestorName],a.[Contact] [Contact],a.[Source Code] [SourceCode],a.[Comments],a.[Description 3] [Description3],
            a.[Responsibility Center] [ResponsibilityCenter],a.[Login ID] [LoginID],a.[Type] [Type],isnull(t.[Description],a.[Type]) [Typename],a.[Bill-to Name] [BilltoName],a.[System Date] [SystemDate],a.[Open Date] [OpenDate],
            a.[Duration],a.[VAT Base Amount] [VATBaseAmount],a.[VAT Amount] [VATAmount],c.[VAT Bus_ Posting Group] VATBusPostingGroup,e.[Relational Exch_ Rate Amount] CurFactor
            FROM [Project] a WITH(NOLOCK) LEFT JOIN [Customer] c WITH(NOLOCK) ON a.[Investor]=c.[No_]
            LEFT JOIN [DataIntLookup] d WITH(Nolock) ON a.[Status] = d.[Code] AND d.[Type] =0 AND d.[YourReference] = 'PRJ'
            LEFT JOIN [DataIntLookup] t WITH(Nolock) ON a.[Account Type] = t.[Code] AND t.[Type] =1 AND t.[YourReference] = 'PRJ'
            LEFT JOIN (SELECT TOP 1 r.[Currency Code],r.[Relational Exch_ Rate Amount] FROM [Currency Exchange Rate] r WHERE '${moment(new Date()).format("yyyy-MM-DD 23:59:59")}' >= r.[Starting Date] ORDER BY r.[Starting Date] DESC) e ON c.[Currency Code]=e.[Currency Code]
            WHERE a.[Starting Date] >= '${moment(ffFromDate).format("yyyy-MM-DD 0:0:0")}' AND '${moment(ffToDate).format("yyyy-MM-DD 23:59:59")}'  >= a.[Ending Date]
            ${ffStatus.length > 0 && ffStatus !== ''?AccessData.CheckRangeArr(" AND ", "a.[Status]", ffStatus, 1):``}
            ${ffTypeP.length > 0 && ffTypeP !== ''?AccessData.CheckRangeArr(" AND ", "a.[Type]", ffTypeP, 1):``}         
            ORDER BY a.[RowID] DESC`;
            //a.[Login ID] LIKE N'${ffUserID}' AND a.[No_] IN (SELECT [Project No_] FROM [Employee by Project] WHERE [Employee No_] LIKE N'${ffEmp}') 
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
            if (tr > list.length) { tr = list.length; }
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

    const ReloadDataSelected = async (docno) => {
        setItemSelect(null);
        setTabview("g");
        let strSQL = `SELECT a.[RowID] [RowID],a.[Project Posting Group] [ProjectPostingGroup],a.[No_] [No],a.[Name] [Name],a.[Account Type] [AccountType],a.[Totaling] [Totaling],c.[Currency Code] [CurCode],c.[VAT Bus_ Posting Group] [VATBPG],
            a.[Description] [Description],a.[Search Description] [SearchDescription],a.[Bill-to Customer No_] [BilltoCustomerNo],a.[Creation Date] [CreationDate],isnull(d.[Description],a.[Status]) [Statusname],
            a.[Starting Date] [StartingDate],a.[Ending Date] [EndingDate],a.[Completion Date] [CompletionDate],a.[Deadline] [Deadline],a.[Status] [Status],a.[Blocked] [Blocked],a.[Profile Amount] [ProfileAmount],
            a.[Last Date Modified] [LastDateModified],a.[Vendor No_] [VendorNo],a.[Investor] [Investor],c.[Name] [InvestorName],a.[Contact] [Contact],a.[Source Code] [SourceCode],a.[Comments],a.[Description 3] [Description3],
            a.[Responsibility Center] [ResponsibilityCenter],a.[Login ID] [LoginID],a.[Type] [Type],isnull(t.[Description],a.[Type]) [Typename],a.[Bill-to Name] [BilltoName],a.[System Date] [SystemDate],a.[Open Date] [OpenDate],
            a.[Duration],a.[VAT Base Amount] [VATBaseAmount],a.[VAT Amount] [VATAmount],c.[VAT Bus_ Posting Group] VATBusPostingGroup
            FROM [Project] a WITH(NOLOCK) LEFT JOIN [Customer] c WITH(NOLOCK) ON a.[Investor]=c.[No_]
            LEFT JOIN [DataIntLookup] d WITH(Nolock) ON a.[Status] = d.[Code] AND d.[Type] =0 AND d.[YourReference] = 'PRJ'
            LEFT JOIN [DataIntLookup] t WITH(Nolock) ON a.[Account Type] = t.[Code] AND t.[Type] =1 AND t.[YourReference] = 'PRJ'
            WHERE a.[No_] = N'${docno}'`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list) {
                let item = list[0];
                setItemSelect(item);
                setTabview("d");
            }
        }
        // setLoading(false);
    }

    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }
    const [ffFromDate, setffFromDate] = useState(moment(new Date()).format('yyyy-MM-01'));
    const [ffToDate, setffToDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [ffUserID, setFFUserID] = useState(userID);
    ///const [ffEmp, setFFEmp] = useState(Employee);
    const [ffStatus, setFFStatus] = useState('');
    const [ffTypeP, setFFTypeP] = useState('');    
    const HandlerRowInputChange = (value, type) => {
        if (parseInt(type) === 1) {
            setffFromDate(value);
        } else if (parseInt(type) === 2) {
            setffToDate(value);
        } else if (parseInt(type) === 3) {
            setFFTypeP(value);
        } else if (parseInt(type) === 4) {
            setFFStatus(value);
        } 
        // else if (parseInt(type) === 5) {
        //     setFFEmp(value);
        // } 
        else if (parseInt(type) === 6) {
            setFFUserID(value);
        }
    }
    
    const RollBackMainPage = async () =>{
        setTabview("g");
        setCustomerSelect(null);
        //ResetValueColumn();
        
    }
    const OpenInfoDetail = () => {
        //ResetValueColumn();
        setItemSelect(itemSelect);
        setCustomerSelect(null);
        setTabview("d");
    }
    const [listDataType, setListDataType] = useState([]);
    const [listStatus, setListStatus] = useState([]);
    const GetListDataInt = async () => {
        setLoading(true);
        let strSQL = `SELECT d.[RowID],d.[Code],d.[Description],d.[Type],d.[YourReference],d.[Description2] 
                        FROM [DataIntLookup] d 
                        WHERE d.[YourReference] = N'PRJ'
                        ORDER BY d.[YourReference],d.[Type],d.[Code],d.[RowID];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            //setListDataInt(list);

            let newdt = list.filter((item) => {
                return parseInt(item.Type) === 0;
            }).map((item) => ({
                label: item.Description,
                value: parseInt(item.Code)
            }));
            setListStatus(newdt);
            
            newdt = null;
            newdt = list.filter((item) => {
                return parseInt(item.Type) === 1;
            }).map((item) => ({
                label: item.Description,
                value: parseInt(item.Code)
            }));
            setListDataType(newdt);

        }
        setLoading(false);
    }
    const ReloadCustomerItem = () => {
        // Ví dụ đơn giản: tăng giá trị để trigger useEffect phụ thuộc vào state
        setReloadCustomerItemFlag(prev => prev + 1);
    };
    const [reloadCustomerItemFlag, setReloadCustomerItemFlag] = useState(0);
    const [customerSelect, setCustomerSelect] = useState(null);

    useEffect(() => {       
        (async () => {
            await GetListDef(1);
            await GetListDataInt();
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
                        <Button type={5} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}}/>
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <AddNew
                                ReloadDataSelected={ReloadDataSelected}
                                GetListDef={GetListDef}
                                PageF={PageF}
                            />
                        ) : (null)}
                        {itemSelect && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                            <Button type={0} {...props} item={null} hide={false} title={"Xem thông tin"} HandleButtonClick={OpenInfoDetail} params={{ bgstyle1: "bg-blue-700 hover:bg-blue-600", wh: "" }}
                                icon={<BsInfo size={18} color='#fff' />} />
                        ) : (null)} 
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
                            FixColumn={2}
                            ArrayColumn={{
                                Title: ['Mã','Tên, Nội dung','Chủ đầu tư','Tên chủ đầu tư','Ngày bắt đầu','Ngày kết thúc','Tìm kiếm','Loại','Trạng thái','User','Ngày cập nhật'],
                                Column: ['No','Name','Investor','InvestorName','StartingDate','EndingDate','SearchDescription','Typename','Statusname','LoginID','LastDateModified'],
                                ColumnType: ['','','','','d','d','','','','','d'],
                                ColumnClass: ['left-0 min-w-24 max-w-24','left-24','','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Status','Status','Status','Status','Status','Status'],
                                Logic: ['=','=','=','=','=','='],
                                ValueLogic: [2,3,5,100,104,404],
                                Style: ['trSt2','trSt3','trSt5','trSt100','trDeleted','trDeleted']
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
             {Tabview === "d" && itemSelect ? (
                <div className='flex flex-wrap content-start bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                    <div className="flex flex-wrap w-full items-center py-2">
                        <div className='flex w-full'>
                            <div className='flex flex-wrap w-3/12'>
                                <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}} />
                                <div className="flex w-5 max-[599px]:w-0"></div>

                                {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                                    <Update
                                        ReloadDataSelected={ReloadDataSelected}
                                        GetListDef={GetListDef}
                                        PageF={PageF}
                                        itemSelect={itemSelect}
                                    />
                                ) : (null)}
                                {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) !== 104 && parseInt(itemSelect.Status) !== 100 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                                    <Delete
                                        ReloadDataSelected={ReloadDataSelected}
                                        GetListDef={GetListDef}
                                        PageF={PageF}
                                        itemSelect={itemSelect}
                                    />
                                ) : (null)}
                            </div>
                            {itemSelect ? (
                                <div className='flex flex-wrap w-9/12 px-1 justify-end items-center'>
                                    {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                                        <Submit
                                            ReloadDataSelected={ReloadDataSelected}
                                            GetListDef={GetListDef}
                                            PageF={PageF}
                                            itemSelect={itemSelect}
                                        />
                                    ) : (null)}
                                    {itemSelect && parseInt(itemSelect.RowID) > 0 && (parseInt(itemSelect.Status) === 2 || parseInt(itemSelect.Status) === 3) && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                                        <ReOpen
                                            ReloadDataSelected={ReloadDataSelected}
                                            GetListDef={GetListDef}
                                            PageF={PageF}
                                            itemSelect={itemSelect}
                                        />
                                    ) : (null)}
                                    {itemSelect && parseInt(itemSelect.RowID) > 0 && (parseInt(itemSelect.Status) === 2) && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                                        <Approve
                                            ReloadDataSelected={ReloadDataSelected}
                                            GetListDef={GetListDef}
                                            PageF={PageF}
                                            itemSelect={itemSelect}
                                        />
                                    ) : (null)}
                                </div>
                            ) : (<></>)}
                        </div>
                    </div>
                    <div className="flex flex-wrap w-full items-center mb-2">
                        <TabContent type={0} title={"#" + itemSelect.No +" " +itemSelect.Name} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                            Content={
                                <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                    <InputContainer type='detail'><div className='w-1/3 pl-2'><Label name='Chủ đầu tư:' /></div><div className='w-2/3 border-[#d6d6d6] border-b-[1px] bg-white'>
                                        <Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.Investor} /></div></InputContainer>
                                    <InputContainer type='detail'><div className='w-1/3 pl-2'>
                                        <Label name='Tên chủ đầu tư:' /></div><div className='w-2/3 border-[#d6d6d6] border-b-[1px] bg-white'>
                                            <textarea rows={1} spellCheck="false" readOnly={true} className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} id={`inline02`}
                                                type="textarea" value={itemSelect.InvestorName} /></div></InputContainer>
                                    <InputContainer type='detail'><div className='w-1/3 pl-2'><Label name='Ngày bắt đầu:' /></div><div className='w-2/3 border-[#d6d6d6] border-b-[1px] bg-white'>
                                        <Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={moment(itemSelect.StartingDate).format('DD/MM/yyyy')} /></div></InputContainer>
                                    <InputContainer type='detail'><div className='w-1/3 pl-2'><Label name='Ngày kết thúc:' /></div><div className='w-2/3 border-[#d6d6d6] border-b-[1px] bg-white'>
                                        <Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={moment(itemSelect.EndingDate).format('DD/MM/yyyy')} /></div></InputContainer>
                                    <InputContainer type='detail'><div className='w-1/3 pl-2'>
                                        <Label name='Tìm kiếm:' /></div><div className='w-2/3 border-[#d6d6d6] border-b-[1px] bg-white'>
                                            <textarea rows={1} spellCheck="false" readOnly={true} className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} id={`inline02`}
                                                type="textarea" value={itemSelect.SearchDescription} /></div></InputContainer>
                                    <InputContainer type='detail'><div className='w-1/3 pl-2'><Label name='Loại:' /></div><div className='w-2/3 border-[#d6d6d6] border-b-[1px] bg-white'>
                                        <Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.Typename} /></div></InputContainer>
                                    <InputContainer type='detail'><div className='w-1/3 pl-2'><Label name='Trạng thái: ' /></div>
                                        <div className='w-2/3 border-[#d6d6d6] border-b-[1px] bg-white'>
                                            <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end ${parseInt(itemSelect.Status) === 104 ? "BoxSt404" :
                                                (parseInt(itemSelect.Status) === 100 ? "BoxSt100" : ((parseInt(itemSelect.Status) === 2 || parseInt(itemSelect.Status) === 3 || parseInt(itemSelect.Status) === 4 || parseInt(itemSelect.Status) === 5 || parseInt(itemSelect.Status) === 6 || parseInt(itemSelect.Status) === 7 || parseInt(itemSelect.Status) === 8 || parseInt(itemSelect.Status) === 9 ? "BoxSt2" : (parseInt(itemSelect.Status) === 104 ? "BoxSt404" : (parseInt(itemSelect.Status) === 105 ? "BoxSt105" : (""))))))}`}
                                                name={itemSelect.Statusname} /></div></InputContainer>
                                    <InputContainer type='detail'><div className='w-1/3 pl-2'><Label name='User:' /></div><div className='w-2/3 border-[#d6d6d6] border-b-[1px] bg-white'>
                                        <Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.LoginID} /></div></InputContainer>
                                    <InputContainer type='detail'><div className='w-1/3 pl-2'><Label name='Ngày cập nhật:' /></div><div className='w-2/3 border-[#d6d6d6] border-b-[1px] bg-white'>
                                        <Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={moment(itemSelect.LastDateModified).format('DD/MM/yyyy')} /></div></InputContainer>
                                </div>
                            }
                        />
                    </div>
                    <div className="flex flex-wrap w-full items-center mb-2">
                        <TabContent type={0} title={"Danh sách hàng hóa"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                            Content={
                                <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                    <ItemByProject type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} />                                                                        
                                </div>
                            }
                        />
                    </div>
                    <div className={`flex flex-wrap ${customerSelect && customerSelect?.RowID > 0 ?`w-[39%] max-[799px]:w-full`:`w-full`} items-center mb-2`}>
                        <TabContent type={0} title={"Danh sách khách hàng"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                            Content={
                                <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                    <CustomerByProject type={0} {...props} data={props.data} codemenu={props.codemenu} 
                                        header={itemSelect} 
                                        setCustomerSelect={setCustomerSelect} 
                                        onReloadCustomerItem={ReloadCustomerItem}
                                    />                                                                        
                                </div>
                            }
                        />
                    </div>
                    {customerSelect && customerSelect?.RowID > 0 ?
                        <div className="flex flex-wrap w-[60%] max-[799px]:w-full items-center mb-2 ml-auto">
                            <TabContent type={0} title={"Danh sách hàng hóa khách hàng"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                Content={
                                    <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                        <CustomerItemByProject type={0} {...props} data={props.data} codemenu={props.codemenu} 
                                        header={itemSelect} customerSelect={customerSelect} reloadCustomerItemFlag={reloadCustomerItemFlag}/>
                                    </div>
                                }
                            />
                        </div>
                    : <></>}
                </div>
             ):<></>}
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
            {/* {showNotic === true ? (
                <>
                    <div className="modal" id="md2">
                        <div className="modaldiv2">
                            {ReturnNotic()}
                        </div>
                    </div>
                    <div className="classnotic opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)} */}
            {loading === true && showModal === false ? (
                <>
                    <Loading />
                </>
            ) : (null)}
        </div>
    );
}

