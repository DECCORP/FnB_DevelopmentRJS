import {useEffect, useState} from 'react';
import { GrClose } from "react-icons/gr";
//import { IoIosTrash } from "react-icons/io";
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import { debounce, parseInt } from 'lodash';
// import Loading2 from '../../../Assets/Loading2.gif';
// import { Select } from "antd";
import Pagination from '../../../Views/Pagination/Pagination';
import RowInput from '../../../Views/RowInput/RowInput';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import { Loading } from '../../../Common';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { BsArrowClockwise, BsSearch } from 'react-icons/bs';
import { TfiFilter } from 'react-icons/tfi';
//import TabContent from '../Views/TabContent/TabContent';
export default function ProjectView(props) {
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
    const [Employee] = useState(props.data.tb[0].EmployeeNo);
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
        
        if(type===500){
            if(listDataInt){
                const ListData = listDataInt.filter(item => {
                    return parseInt(item.Type)===1;
                });
                if(ListData){
                    setListDataType(
                        ListData.map((item) => ({
                            label: item.Description,
                            value:parseInt(item.Code)
                        }))
                    );
                }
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
                                title: "Từ ngày", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={ffToDate} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 2, kind: "date", id: "FFRowInput02", mode: "",
                                title: "Đến ngày", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={ffTypeP} List={listDataType} type={0} params={{
                                readOnly: false, allowClear: true, type: 3, kind: "select", id: "FFRowInput03", mode: "",
                                title: "Loại", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>                       
                        <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={ffStatus} List={listStatus} type={0} params={{
                                readOnly: false, allowClear: true, type: 4, kind: "select", id: "FFRowInput06", mode: "",
                                title: "Trạng thái", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div> 
                        <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={ffEmp} List={listEmp} type={0} params={{
                                readOnly: false, allowClear: true, type: 5, kind: "select", id: "FFRowInput04", mode: "",
                                title: "Nhân viên", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div> 
                        <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={ffUserID} List={null} type={0} params={{
                                readOnly: false, allowClear: true, type: 6, kind: "input", id: "FFRowInput05", mode: "",
                                title: "Người dùng", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "", borderfull: "", inputstyle: ""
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
    const HandlerRowInputChange = (value,type) => {
        if(parseInt(type)===1){
            setffFromDate(value);
        } else if(parseInt(type)===2){
            setffToDate(value);
        } else if(parseInt(type)===3){
            setFFTypeP(value);
        } else if(parseInt(type)===4){            
            setFFStatus(value);
        } else if(parseInt(type)===5){
            setFFEmp(value);            
        } else if(parseInt(type)===6){
            setFFUserID(value);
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
        // if(typeNotic===0){
        //     return(
        //         <div className="modaldiv3">
        //             <div className={`headerModal ${typeWNotic === 'e' ? ("bg-[#ff0000]") : (typeWNotic === 'w' ? ("bg-[#fab237]") : (typeWNotic === 's' ? ("bg-[#02ad24]") : (null)))}`}>
        //                 <h3 className={`text-lg font-bold ${typeWNotic !== '' ? ("text-[#fff]") : (null)}`}>{titleNotic}</h3>
        //                 <button className="btnCloseModal"
        //                     onClick={() => CloseNotic()}> <GrClose size={18} color={typeNotic !== '' ? ("#fff") : ("#787878")} />
        //                 </button>
        //             </div>
        //             <div className="bodyModal">
        //                 <p className="leading-relaxed">
        //                     {contentNotic}
        //                 </p>
        //             </div>
        //             <div className="footerModal">
        //                 <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
        //                     type="button" onClick={() => CloseNotic()}>
        //                     Close
        //                 </button>
        //             </div>
        //         </div>
        //     );
        // }
    //}
    //const [InsertTable, setInsertTable] = useState([]);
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
        let strSQL =`SELECT a.[RowID] [RowID],a.[Project Posting Group] [ProjectPostingGroup],a.[No_] [No],a.[Name] [Name],a.[Account Type] [AccountType],a.[Totaling] [Totaling],c.[Currency Code] [CurCode],c.[VAT Bus_ Posting Group] [VATBPG], 
                a.[Description] [Description],a.[Search Description] [SearchDescription],a.[Bill-to Customer No_] [BilltoCustomerNo],a.[Creation Date] [CreationDate],isnull(d.[Description],a.[Status]) [Statusname], 
                a.[Starting Date] [StartingDate],a.[Ending Date] [EndingDate],a.[Completion Date] [CompletionDate],a.[Deadline] [Deadline],a.[Status] [Status],a.[Blocked] [Blocked],a.[Profile Amount] [ProfileAmount], 
                a.[Last Date Modified] [LastDateModified],a.[Vendor No_] [VendorNo],a.[Investor] [Investor],c.[Name] [InvestorName],a.[Contact] [Contact],a.[Source Code] [SourceCode],a.[Comments],a.[Description 3] [Description3], 
                a.[Responsibility Center] [ResponsibilityCenter],a.[Login ID] [LoginID],a.[Type] [Type],isnull(t.[Description],a.[Type]) [Typename],a.[Bill-to Name] [BilltoName],a.[System Date] [SystemDate],a.[Open Date] [OpenDate], 
                a.[Duration],a.[VAT Base Amount] [VATBaseAmount],a.[VAT Amount] [VATAmount],c.[VAT Bus_ Posting Group] VATBusPostingGroup,e.[Relational Exch_ Rate Amount] CurFactor 
                FROM [Project] a WITH(NOLOCK) LEFT JOIN [Customer] c WITH(NOLOCK) ON a.[Investor]=c.[No_] 
                LEFT JOIN [DataIntLookup] d WITH(Nolock) ON a.[Status] = d.[Code] AND d.[Type] =0 AND d.[YourReference] = 'PRJ' 
                LEFT JOIN [DataIntLookup] t WITH(Nolock) ON a.[Type] = t.[Code] AND t.[Type] =1 AND t.[YourReference] = 'PRJ' 
                LEFT JOIN (SELECT TOP 1 r.[Currency Code],r.[Relational Exch_ Rate Amount] FROM [Currency Exchange Rate] r WHERE GETDATE() >= CONVERT(DATE,r.[Starting Date]) ORDER BY r.[Starting Date] DESC) e ON c.[Currency Code]=e.[Currency Code] 
                WHERE CONVERT(Date,a.[Starting Date]) >= '${ffFromDate}' AND '${ffToDate}'  >= CONVERT(Date,a.[Ending Date]) AND a.[Login ID] LIKE N'${ffUserID}'
                ${AccessData.IsDBNULL(ffStatus,"") !== ''?`${AccessData.CheckRangeArr(" AND ", "a.[Status]", ffStatus, 1)}`:``}
                ${AccessData.IsDBNULL(ffTypeP,"")  !== ''?`${AccessData.CheckRangeArr(" AND ", "a.[Type]", ffTypeP, 1)}`:``}
                ${AccessData.IsDBNULL(ffEmp,"")  !== ''?` AND a.[No_] IN (SELECT [Project No_] FROM [Employee by Project] WHERE [Employee No_] LIKE N'${ffEmp}')`:``}
                `;//AND a.[Status] IN (3,4,5,6)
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

    const [ffFromDate, setffFromDate] = useState(moment(new Date()).format('yyyy-MM-01'));
    const [ffToDate, setffToDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [ffUserID, setFFUserID] = useState(userID);
    const [ffEmp, setFFEmp] = useState(Employee);
    const [ffStatus, setFFStatus] = useState('');
    const [ffTypeP, setFFTypeP] = useState('');    
    const [listStatus, setListStatus] = useState([]);
    //const [listTypeP, setListTypeP] = useState([]);
    const [listDataInt, setListDataInt] = useState([]);
    const [listDataType, setListDataType] = useState([]);
    // const [SalesType] = useState(1);
    const getListDataInt = async () => {
        setLoading(true);
        let strSQL = `SELECT d.[RowID],d.[Code],d.[Description],d.[Type],d.[YourReference],d.[Description2]
        FROM [DataIntLookup] d
        WHERE d.[YourReference] = N'PRJ' 
        ORDER BY d.[YourReference],d.[Type],d.[Code],d.[RowID];
        `;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0];   
            setListDataInt(list); 
            
            let newdt = list.filter((item) => {
                return parseInt(item.Type)===0;
            }).map((item) => ({
                label: item.Description, 
                value: parseInt(item.Code)
            }));
            setListStatus(newdt);
            // let newData2 = list.filter((item) => {
            //     return parseInt(item.Type)===1;
            // }).map((item) => ({
            //     label: item.Description, 
            //     value: parseInt(item.Code)
            // }));
            // setListTypeP(newData2);
        }        
        setLoading(false);
    }


    const [listEmp, setListEmp] = useState([]);
    const getListEmp = async () => {
        let strSQL = `SELECT e.[No_] [No],e.[Name],e.[E-Mail] [EMail],e.[Address] [Address],e.[Birth Date] [BirthDate],d.[Description] [genname],e.[Department],e.[Phone No_] [PhoneNo] FROM [Employee] e 
LEFT JOIN [DataIntLookup] d ON e.[Sex] = d.[Code] AND d.[YourReference] = N'gen'
WHERE e.[No_]!= '' AND e.[Name]!= '' AND e.[Blocked] = 0 
ORDER BY e.[No_]`;       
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

    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        }
        // else if(type===1){
        //     NextPreviousListIPJ(p);
        // }else if(type===2){
        //     NextPreviousListCPJ(p);
        // }else if(type===3){
        //     NextPreviousListCIPJ(p);
        // }
    }



    const ClickRow = async (item,t) =>{
        if(Tabview==="g"){
            if(itemSelect===item){
                setItemSelect([]);
            }else{
                setItemSelect(item);
            }
        }
        // else if(Tabview==="d"){
        //     if (t === 1) {
        //         if (itemSelectIPJ === item) {
        //             setItemSelectIPJ([]);
        //         } else {
        //             setItemSelectIPJ(item);
        //         }
        //     }
        //     if (t === 2) {
        //         if (itemSelectCPJ === item) {
        //             setItemSelectCPJ([]);
        //         } else {
        //             setItemSelectCPJ(item);                    
        //             (async () => {
        //                 await GetListCIPJ(1,item.cNo,item.cBilltoCustomerNo);
        //             })();
        //         }
        //     }
        //     if (t === 3) {
        //         if (itemSelectCIPJ === item) {
        //             setItemSelectCIPJ([]);
        //         } else {
        //             setItemSelectCIPJ(item);  
        //         }
        //     }
        // }
    }
    useEffect(() => {   
        // window.addEventListener('keydown', e => {
        //     // if (e.key === 'Escape') {
        //     //     setItemSelect([]);
        //     // }
        // });
        (async () => {
            setLoading(true);
            await GetListDef(1);
            await getListDataInt();
            await getListEmp();
            let t =AccessData.CheckRolesUser(UserRoles,codemenu);
            setMenuRoles(t[0]);
            setLoading(false);
        })(); 
    },[]);
    return(
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1'>
            <div className='w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
                {/* <Icons.BsArrowLeft className="self-center mr-2" size={16} onClick={() => { props.handler('', -1) }}/>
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
                        <>
                        {/* {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1)? (
                                <div className='divbutonH bg-[#02c41c]' title='Tạo mới hồ sơ dự án/thầu' onClick={()=>{OpenModal(1,"Tạo mới hồ sơ dự án/thầu","",'',null)}}>
                                    <FaPlus size={18} color='#fff'/>
                                </div>     
                            ) : (null)} 
                            {parseInt(itemSelect.RowID) >0 && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)?(
                            <div className='divbutonH bg-[#ffb854]' title='Chỉnh sửa hồ sơ dự án/thầu' onClick={() => { OpenModal(2, "Chỉnh sửa hồ sơ dự án/thầu", "", '', itemSelect) }}>
                                <RiEdit2Line size={18} color='#fff' />
                            </div>
                            ):(null)} 
                            {parseInt(itemSelect.RowID) > 0  && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1)? (
                                <div className='divbutonH bg-[#ff0d00]' title='Xóa dữ liệu' onClick={() => { OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.No, '') + " - " + AccessData.IsDBNULL(itemSelect.Name, ''), 'w', null) }}>
                                    <IoIosTrash size={18} color='#fff' />
                                </div> 
                            ) : (null)}                
                            {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1)? (
                                <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin hồ sơ dự án/thầu'  onClick={() => { OpenDetail(itemSelect); }}>
                                    <Icons.BsInfo size={20} color='#fff'/>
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
                        </>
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
                    <div className="h-[500px] w-screen overflow-auto my-1">
                        <table className="table-auto w-full">
                            <thead className="sticky -top-[1px]">
                                <tr>
                                    <th id="">
                                    </th>
                                    <th>{"Mã"}</th>
                                    <th>{"Tên/Nội dung"}</th>
                                    <th>{"Chủ đầu tư"}</th>
                                    {/* <th>{"Giá trị"}<br />{SumProfAmt}</th>
                                    <th>{"Tiền tính VAT"}<br />{sumVATBaseAmount}</th>
                                    <th>{"Tiền VAT"}<br />{sumVATAmount}</th> */}
                                    {/*<th>{"Khách hàng"}</th>
                                    <th>{"Contact"}</th>
                                    <th>{"Ghi chú"}</th> */}
                                   <th>{"Tìm kiếm"}</th>
                                    {/*<th>{"TL gửi lại DEC"}</th>
                                    <th>{"TG hoàn thành(d)"}<br />{SumProfAmt}</th>
                                    <th>{"Ngày bắt đầu"}</th>
                                    <th>{"Ngày kết thúc"}</th> */}
                                    <th>{"Loại"}</th>
                                    {/*<th>{"TTPP"}</th>
                                        <th>{"Chi nhánh"}</th>
                                        <th>{"Ngày tạo"}</th> */}
                                    <th>{"Trạng thái"}</th>
                                    {/* <th>{"Lý do hủy"}</th> */}
                                    <th>{"User"}</th>
                                    {/* <th>{"Ngày chỉnh"}</th> */}
                                </tr>
                            </thead>
                            <tbody>
                                {listDefFilter && listDefFilter.map((item,i) => {
                                    let cs = "";                       
                                    let ino = AccessData.IsDBNULL(item.No, "");
                                    let iname = AccessData.IsDBNULL(item.Name, "");  
                                    let st = parseInt(item.Status);   
                                    if(st===2){cs = "trSt2";}else if(st===3 || st===4){cs = "trSt3";}else if(st===5){cs = "trSt5";}else if(st===100){cs = "trSt100";}else if(st===404){cs = "trDeleted";}                         
                                    if(item.RowID === itemSelect.RowID){cs = "trSelect";}
                                    return(
                                        <tr className={`${cs}`} key={i} onClick={()=>{ClickRow(item)}}>
                                            <td id="">{i+1}</td>
                                            <td>{ino}</td>
                                            <td>{iname}</td>
                                            <td>{AccessData.IsDBNULL(item.InvestorName, "") + " " + AccessData.IsDBNULL(item.Investor, "")}</td>
                                            {/* <td className='tdYellowRed text-right font-semibold text-xs'>{AccessData.FormatCurrency(item.ProfileAmount, 2, ",")}</td>
                                            <td className='tdYellowRed text-right font-semibold text-xs'>{AccessData.FormatCurrency(item.VATBaseAmount, 2, ",")}</td>
                                            <td className='tdYellowRed text-right font-semibold text-xs'>{AccessData.FormatCurrency(item.VATAmount, 2, ",")}</td> */}
                                            {/* <td>{AccessData.IsDBNULL(item.BilltoCustomerNo, "") + " " + AccessData.IsDBNULL(item.BilltoName, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.Contact, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.Description, "")}</td> */}
                                            <td>{AccessData.IsDBNULL(item.SearchDescription, "")}</td>
                                            {/* <td>{AccessData.IsDBNULL(item.Description3, "")}</td>
                                            <td className='tdNumber'>{AccessData.IsDBNULL(item.Duration, '')}</td>
                                            <td>{AccessData.DTOS(item.StartingDate, 0)}</td>
                                            <td>{AccessData.DTOS(item.EndingDate, 0)}</td> */}
                                            <td>{AccessData.IsDBNULL(item.Typename, "")}</td>
                                            {/* <td>{AccessData.IsDBNULL(item.ResponsibilityCenter, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.SourceCode, "")}</td>
                                            <td>{AccessData.DTOS(item.CreationDate, 0)}</td> */}
                                            <td>{AccessData.IsDBNULL(item.Statusname, "")}</td>
                                            {/* <td>{AccessData.IsDBNULL(item.Comments, "")}</td> */}
                                            <td>{AccessData.IsDBNULL(item.LoginID, "")}</td>
                                            {/* <td>{AccessData.DTOS(item.LastDateModified, 0)}</td> */}
                                        </tr>
                                    );                                
                                })}
                            </tbody>
                        </table>
                    </div>
                    <div className="flex flex-wrap w-screen items-center">
                        <div className='flex ml-auto'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{Listtype:0,List:listDef,ListRecord:ListRecord,frRecord:frRecord,toRecord:toRecord,PageF:PageF}} params={{bgstyle1:"",bgstyle2:"",bgstyle3:"",bgstyle4:""}}/>
                        </div>
                    </div>
                </div>            
            ) : (null)}            
            {/* {Tabview === "d" && itemSelect ? (
                <div className='flex flex-wrap content-start bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                    <div className="flex flex-wrap w-screen items-center cursor-pointer py-2">                        
                        <div className='flex w-full'>
                            <div className='flex flex-wrap w-1/12'>
                                <div className='divbutonH bg-[#fc0b03] hover:bg-[#c20600]' title='Đóng tab' onClick={() => { setTabview("g"); ResetValueColumn(); }}>
                                    <IconsMd.MdClose size={16} color='#fff' />
                                </div>
                            </div>                              
                            <div className='flex flex-wrap w-11/12 px-1 justify-center'>
                                {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && (parseInt(Status) === 2 || parseInt(Status) === 3) ? (
                                    <div className='divbutonAct bg-[#0F3ED5]' title='Mở lại hồ sơ' onClick={() => { ReopenOrder(No); }}>
                                        <Icons.BsBan size={16} color='#fff' />
                                    </div>
                                ) : (<></>)}
                                {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && (parseInt(Status) === 0 || parseInt(Status) === 1) ? (
                                    <div className='divbutonAct bg-[#0F3ED5]' title='Xác nhận thông tin hồ sơ' onClick={() => { SubmitOrder(No); }}>
                                        <Icons.Bs1CircleFill size={16} color='#fff' />
                                    </div>
                                ) : (<></>)}
                                {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && (parseInt(Status) === 2) ? (
                                    <div className='divbutonAct bg-[#0F3ED5]' title='Duyệt và khóa thông tin hồ sơ' onClick={() => { ApproveOrder(No); }}>
                                        <Icons.Bs2CircleFill size={16} color='#fff' />
                                    </div>
                                ) : (<></>)}
                                {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && (parseInt(Status) === 3) ? (
                                    <div className='divbutonAct bg-[#0F3ED5]' title='Hoàn thành' onClick={() => { CompleteOrder(No); }}>
                                        <Icons.Bs3CircleFill size={16} color='#fff' />
                                    </div>
                                ) : (<></>)}    
                                {parseInt(Status) > 1 ? (
                                    <div className='divbutonAct bg-[#0F3ED5]' title='In thông tin hồ sơ thầu' onClick={() => { }}>
                                        <Icons.BsPrinterFill size={16} color='#fff' />
                                    </div>
                                ) : (<></>)}
                            </div>                          
                        </div>
                    </div>
                    <div className="flex flex-wrap w-full items-center mb-1">
                        <TabContent type={0} title={"Thông tin chi tiết"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                            Content={
                                <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                    <div className="flex md:items-end mb-2 w-1/3 py-1 max-md:w-full">
                                        <div className="w-1/4 pl-2">
                                            <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Số:</label>
                                        </div>
                                        <div className="w-3/4 border-[#d6d6d6] border-b-[1px] bg-white">
                                            <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px] font-medium text-[#fc0b03]">{No}</label>
                                        </div>
                                    </div>
                                    <div className="flex md:items-end mb-2 w-1/3 py-1 max-md:w-full">
                                        <div className="w-1/4 pl-2">
                                            <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Tên/Nội dung:</label>
                                        </div>
                                        <div className="w-3/4 border-[#d6d6d6] border-b-[1px] bg-white">
                                            <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px] font-medium">{Name}</label>
                                        </div>
                                    </div>
                                    <div className="flex md:items-end mb-2 w-1/3 py-1 max-md:w-full">
                                        <div className="w-1/4 pl-2">
                                            <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Nhà đầu tư:</label>
                                        </div>
                                        <div className="w-3/4 border-[#d6d6d6] border-b-[1px] bg-white">
                                            <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px] font-medium">{Investor + " " + InvestorName}</label>
                                        </div>
                                    </div>
                                    <div className="flex md:items-end mb-2 w-1/3 py-1 max-md:w-full">
                                        <div className="w-1/4 pl-2">
                                            <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Thời gian TH:</label>
                                        </div>
                                        <div className="w-3/4 border-[#d6d6d6] border-b-[1px] bg-white">
                                            <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px] font-medium">{AccessData.FormatCurrency(Duration, 0, ",")}</label>
                                        </div>
                                    </div>
                                    <div className="flex md:items-end mb-2 w-1/3 py-1 max-md:w-full">
                                        <div className="w-1/4 pl-2">
                                            <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Bắt đầu TH:</label>
                                        </div>
                                        <div className="w-3/4 border-[#d6d6d6] border-b-[1px] bg-white">
                                            <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px] font-medium">{moment(StartingDate).format("DD/MM/yyyy")}</label>
                                        </div>
                                    </div>
                                    <div className="flex md:items-end mb-2 w-1/3 py-1 max-md:w-full">
                                        <div className="w-1/4 pl-2">
                                            <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Kết thúc TH:</label>
                                        </div>
                                        <div className="w-3/4 border-[#d6d6d6] border-b-[1px] bg-white">
                                            <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px] font-medium">{moment(EndingDate).format("DD/MM/yyyy")}</label>
                                        </div>
                                    </div>
                                    <div className="flex md:items-end mb-2 w-1/3 py-1 max-md:w-full">
                                        <div className="w-1/4 pl-2">
                                            <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Tìm kiếm:</label>
                                        </div>
                                        <div className="w-3/4 border-[#d6d6d6] border-b-[1px] bg-white">
                                            <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px] font-medium">{SearchDescription}</label>
                                        </div>
                                    </div>
                                    <div className="flex md:items-end mb-2 w-1/3 py-1 max-md:w-full">
                                        <div className="w-1/4 pl-2">
                                            <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">LoginID:</label>
                                        </div>
                                        <div className="w-3/4 border-[#d6d6d6] border-b-[1px] bg-white">
                                            <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px] font-medium">{LoginID}</label>
                                        </div>
                                    </div>
                                    <div className="flex md:items-end mb-2 w-1/3 py-1 max-md:w-full">
                                        <div className="w-1/4 pl-2">
                                            <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Ngày chỉnh sửa:</label>
                                        </div>
                                        <div className="w-3/4 border-[#d6d6d6] border-b-[1px] bg-white">
                                            <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px] font-medium">{moment(LastDateModified).format("DD/MM/yyyy")}</label>
                                        </div>
                                    </div>
                                    <div className="flex md:items-end mb-2 w-1/3 py-1 max-md:w-full">
                                        <div className="w-1/4 pl-2">
                                            <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Trạng thái:</label>
                                        </div>
                                        <div className="w-3/4">
                                            <Select mode="" className="w-full flex-wrap text-[13px]" id="select0144" value={Status} readOnly >
                                                {listStatus.map(({ label, value }) => (
                                                    <Select.Option value={value} key={label}>{label}</Select.Option>
                                                ))}
                                            </Select >
                                        </div>
                                    </div>
                                </div>
                            }
                        />
                    </div>
                    <div className="flex flex-wrap w-full items-center mb-1">
                        <TabContent type={0} title={"Danh sách hàng hóa"} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                            Content={
                                <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                    <div className="flex flex-wrap w-screen items-center cursor-pointer py-1">
                                        <div className='divbutonH bg-[#0F3ED5]' title='Reload dữ liệu' onClick={debounce(() => { GetListItemPJ(1, No); }, 500)}>
                                            <Icons.BsArrowClockwise size={18} color='#fff' />
                                        </div>
                                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) && parseInt(Status) < 2 ? (
                                            <div className='divbutonH bg-[#02c41c]' title='Thêm hàng hóa' onClick={() => { OpenModal(3, "Thêm hàng hóa " + No, "", '', null) }}>
                                                <FaPlus size={18} color='#fff' />
                                            </div>
                                        ) : (null)}
                                        {parseInt(itemSelectIPJ.RowID) > 0 && No !== "" && parseInt(Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                            <div className='divbutonH bg-[#ffb854]' title='Chỉnh sửa dữ liệu' onClick={() => { OpenModal(33, "Chỉnh sửa dữ liệu " + No, "", '', itemSelectIPJ) }}>
                                                <RiEdit2Line size={18} color='#fff' />
                                            </div>
                                        ) : (null)}
                                        {parseInt(itemSelectIPJ.RowID) > 0 && No !== "" && parseInt(Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                                            <div className='divbutonH bg-[#ff0d00]' title='Xóa dữ liệu' onClick={() => { OpenModal(204, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelectIPJ.ItemNo, '') + " - " + AccessData.IsDBNULL(itemSelectIPJ.Name, ''), 'w', null) }}>
                                                <IoIosTrash size={18} color='#fff' />
                                            </div>
                                        ) : (null)}
                                        {parseInt(itemSelectIPJ.RowID) > 0 && No !== "" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                                            <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin' onClick={() => { OpenModal(333, "Xem thông tin dữ liệu " + No, "", '', itemSelectIPJ) }}>
                                                <Icons.BsInfo size={20} color='#fff' />
                                            </div>
                                        ) : (null)}
                                        {parseInt(itemSelectIPJ.RowID) > 0 && (parseInt(MenuRoles.All) === 1) && parseInt(Status) !== 100 ? (
                                            <div className='divbutonH bg-[#0F3ED5]' title='Phân bổ khách hàng đến hàng hóa' onClick={() => { OpenModal(110, "Phân bổ khách hàng đến hàng hóa [" + AccessData.IsDBNULL(itemSelectIPJ.ItemNo, '') + " " + AccessData.IsDBNULL(itemSelectIPJ.Name, '') + "]", "", '', itemSelectIPJ) }}>
                                                <Icons.BsBezier size={18} color='#fff' />
                                            </div>
                                        ) : (null)}
                                        {(parseInt(MenuRoles.All) === 1) && parseInt(Status) > 2 && parseInt(Status) !== 100 ? (
                                            <div className='divbutonH bg-[#8300e0]' title='Bổ sung hàng hóa' onClick={() => { OpenModal(112, "Bổ sung số lượng hàng hóa cho dự án/thầu [" + AccessData.IsDBNULL(No, '') + "]", "", '', itemSelect) }}>
                                                <Icons.BsNodePlus size={18} color='#fff' />
                                            </div>
                                        ) : (null)}
                                        <div className='flex ml-auto'>
                                            <div className='divSearchH'>
                                                <input type="text" id="txtsearch" value={textSearchIPJ} onChange={(e) => { searchListIPJ(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="h-[200px] w-screen overflow-auto my-1">
                                        <table className="table-auto w-full">
                                            <thead className="sticky -top-[1px]">
                                                <tr>
                                                    <th className='w-11 max-w-11'></th>
                                                    <th>{"Hàng hóa"}</th>
                                                    <th className='text-center'>{"Quota"}<br />{sumQuota}</th>
                                                    <th>{"ĐVT"}</th>
                                                    <th>{"Giá trúng thầu"}</th>
                                                    <th className='text-center'>{"Slg bổ sung"}<br />{sumRQTYA}</th>
                                                    <th className='text-center'>{"% bổ sung"}</th>
                                                    <th className='text-center'>{"Tiền VAT"}<br />{sumVA}</th>
                                                    <th className='text-center'>{"Thanh toán"}<br />{sumAIV}</th>
                                                    <th>{"Nhóm VAT"}</th>
                                                    <th>{"Loại VAT"}</th>
                                                    <th className='text-center'>{"Slg còn lại"}<br />{sumRQTY}</th>
                                                    <th>{"NCC"}</th>
                                                    <th>{"Số Visa"}</th>
                                                    <th>{"Ngày Visa"}</th>
                                        <th>{"Ngày hết hạn visa"}</th>
                                                    <th>{"Slg dự xuất"}<br />{sumQtyShip}</th>
                                        <th>{"Slg đã xuất"}<br />{sumQShipped}</th>
                                                    <th>{"Trạng thái"}</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {listItemPJFilter && listItemPJFilter.map((item, i) => {
                                                    let cs = "";
                                                    let st = parseInt(Status);
                                                    if (st === 2) { cs = "trSt2"; } else if (st === 3 || st === 4) { cs = "trSt3"; } else if (st === 5) { cs = "trSt5"; } else if (st === 100) { cs = "trSt100"; } else if (st === 404) { cs = "trDeleted"; }
                                                    if (item.RowID === itemSelectIPJ.RowID) { cs = "trSelect"; }
                                                    return (
                                                        <tr className={`${cs}`} key={i} onClick={() => { ClickRow(item, 1) }}>
                                                            <td className='w-11 max-w-11'>{i + 1}</td>
                                                            <td>{AccessData.IsDBNULL(item.ItemNo, "") + " " + AccessData.IsDBNULL(item.Name, "")}</td>
                                                            <td className='text-right font-semibold text-xs'>{AccessData.FormatCurrency(item.Quota, 2, ',')}</td>
                                                            <td>{AccessData.IsDBNULL(item.UOMName, "")}</td>
                                                            <td className='tdYellowRed text-right font-semibold text-xs'>{AccessData.FormatCurrency(item.WinningBidPrice, 2, ',')}</td>
                                                            <td className='text-right'>{AccessData.FormatCurrency(item.AddadQuantity, 2, ',')}</td>
                                                            <td className='text-right'>{AccessData.FormatCurrency(item.Additional, 2, ',')}</td>
                                                            <td className='tdYellowRed text-right font-semibold text-xs'>{AccessData.FormatCurrency(item.VATAmount, 2, ',')}</td>
                                                            <td className='tdYellowRed text-right font-semibold text-xs'>{AccessData.FormatCurrency(item.AmountIncludingVAT, 2, ',')}</td>
                                                            <td>{AccessData.IsDBNULL(item.VATBusPostingGroup, "")}</td>
                                                            <td>{AccessData.IsDBNULL(item.VATProdPostingGroup, "")}</td>
                                                            <td className='text-right'>{AccessData.FormatCurrency(item.RemainingQuantity, 2, ',')}</td>
                                                            <td>{AccessData.IsDBNULL(item.VendorNo, "")}</td>
                                                            <td>{AccessData.IsDBNULL(item.VISANo, "")}</td>
                                                            <td>{moment(item.VISADate).format("DD/MM/yyyy")}</td>
                                                <td>{moment(item.VISAExpirationDate).format("DD/MM/yyyy")}</td>
                                                            <td>{AccessData.FormatCurrency(item.EstimatedQuantity, 2, ',')}</td>
                                                <td>{AccessData.FormatCurrency(item.ExportQuality, 2, ',')}</td>
                                                            <td>{AccessData.IsDBNULL(item.IStatusname, "")}</td>
                                                        </tr>
                                                    );
                                                })}
                                            </tbody>
                                        </table>
                                    </div>
                                    <div className="flex flex-wrap w-screen items-center py-1">
                                        <div className='flex ml-auto'>
                                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 1, List: listItemPJ, ListRecord: ListRecordIPJ, frRecord: frRecordIPJ, toRecord: toRecordIPJ, PageF: PageIPJF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />

                                        </div>
                                    </div>
                                </div>
                            }
                        />
                    </div>
                    <div className="flex flex-wrap w-full items-center mb-1">
                        <TabContent type={0} title={"Danh sách khách hàng"} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                            Content={
                                <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                    <div className="flex flex-wrap w-screen items-center cursor-pointer py-1">
                                        <div className='divbutonH bg-[#0F3ED5]' title='Reload dữ liệu' onClick={debounce(() => { GetListCPJ(1, No); }, 500)}>
                                            <Icons.BsArrowClockwise size={18} color='#fff' />
                                        </div>
                                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) && parseInt(Status) < 2 ? (
                                            <div className='divbutonH bg-[#02c41c]' title='Thêm khách hàng' onClick={() => { OpenModal(4, "Thêm khách hàng " + No, "", '', null) }}>
                                                <FaPlus size={18} color='#fff' />
                                            </div>
                                        ) : (null)}
                                        {parseInt(itemSelectCPJ.cRowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && parseInt(Status) < 2 ? (
                                            <div className='divbutonH bg-[#ffb854]' title='Chỉnh sửa dữ liệu' onClick={() => { OpenModal(44, "Chỉnh sửa dữ liệu " + itemSelectCPJ.cBilltoCustomerNo, "", '', itemSelectCPJ) }}>
                                                <RiEdit2Line size={18} color='#fff' />
                                            </div>
                                        ) : (null)}
                                        {parseInt(itemSelectCPJ.cRowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) && (parseInt(Status) === 1 || parseInt(Status) === 0) && parseInt(Status) < 2 ? (
                                            <div className='divbutonH bg-[#ff0d00]' title='Xóa dữ liệu' onClick={() => { OpenModal(304, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelectCPJ.cBilltoCustomerNo, '') + " - " + AccessData.IsDBNULL(itemSelectCPJ.cCustomerName, ''), 'w', null) }}>
                                                <IoIosTrash size={18} color='#fff' />
                                            </div>
                                        ) : (null)}
                                        {parseInt(itemSelect.cRowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                                            <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin' onClick={() => { OpenModal(22, "Xem thông tin dữ liệu " + itemSelectCPJ.cBilltoCustomerNo, "", '', itemSelectCPJ) }}>
                                                <Icons.BsInfo size={20} color='#fff' />
                                            </div>
                                        ) : (null)}
                                        {parseInt(itemSelectCPJ.cRowID) > 0 && parseInt(itemSelectCPJ.cJoin) === 0 && (parseInt(MenuRoles.All) === 1) && parseInt(Status) !== 100 ? (
                                            <div className='divbutonH bg-[#0F3ED5]' title='Phân bổ hàng hóa đến khách hàng' onClick={() => { OpenModal(111, "Phân bổ hàng hóa đến [" + AccessData.IsDBNULL(itemSelectCPJ.cBilltoCustomerNo, '') + " " + AccessData.IsDBNULL(itemSelectCPJ.cCustomerName, '') + "]", "", '', itemSelectCPJ) }}>
                                                <Icons.BsBezier size={18} color='#fff' />
                                            </div>
                                        ) : (null)}
                                        {(parseInt(MenuRoles.All) === 1) && parseInt(Status) > 2 && parseInt(Status) !== 100 && parseInt(itemSelectCPJ.cRowID) > 0 ? (
                                            <div className='divbutonH bg-[#8300e0]' title='Bổ sung hàng hóa' onClick={() => { OpenModal(122, "Bổ sung số lượng hàng hóa cho khách hàng " + AccessData.IsDBNULL(itemSelectCPJ.cBilltoCustomerNo, '') + " " + AccessData.IsDBNULL(itemSelectCPJ.cCustomerName, '') + " dự án/thầu [" + AccessData.IsDBNULL(No, '') + "]", "", '', itemSelectCPJ) }}>
                                                <Icons.BsNodePlus size={18} color='#fff' />
                                            </div>
                                        ) : (null)}
                                        <div className='flex ml-auto'>
                                            <div className='divSearchH22'>
                                                <input type="text" id="txtsearch" value={textSearchCPJ} onChange={(e) => { searchListCPJ(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="h-[200px] w-screen overflow-auto my-1">
                                        <table className="table-auto w-full">
                                            <thead className="sticky -top-[1px]">
                                                <tr>
                                                    <th className='w-11 max-w-11'></th>
                                                    <th>{"Khách hàng"}</th>
                                                    <th>{"Áp thầu"}</th>
                                                    <th>{"Loại khách hàng"}</th>
                                                    <th>{"Trạng thái"}</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {listCPJFilter && listCPJFilter.map((item, i) => {
                                                    let cs = "";
                                                    let st = parseInt(Status);
                                                    let join = parseInt(item.cJoin);
                                                    if (st === 2) { cs = "trSt2"; } else if (st === 3 || st === 4) { cs = "trSt3"; } else if (st === 5) { cs = "trSt5"; } else if (st === 100) { cs = "trSt100"; } else if (st === 404) { cs = "trDeleted"; }
                                                    let clo = '#1c00d4';
                                                    if (item.cRowID === itemSelectCPJ.cRowID) { cs = "trSelect"; clo = "#ffffff"; }
                                                    return (
                                                        <tr className={`${cs}`} key={i} onClick={() => { ClickRow(item, 2) }}>
                                                            <td className='w-11 max-w-11'>{i + 1}</td>
                                                            <td>{item.cBilltoCustomerNo + " " + item.cCustomerName}</td>
                                                            <td>{join === 1 ? (<IconsMd.MdCheckBox size={16} color={clo} />) : (null)}</td>
                                                            <td>{item.cAccountTypeName}</td>
                                                            <td>{item.cStatusname}</td>
                                                        </tr>
                                                    );
                                                })}
                                            </tbody>
                                        </table>
                                    </div>
                                    <div className="flex flex-wrap w-screen items-center py-1">
                                        <div className='flex ml-auto'>
                                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 2, List: listCPJ, ListRecord: ListRecordCPJ, frRecord: frRecordCPJ, toRecord: toRecordCPJ, PageF: PageCPJF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                                        </div>
                                    </div>
                                </div>
                            }
                        />
                    </div>
                    {parseInt(itemSelectCPJ.cRowID) > 0 && listCIPJFilter.length > 0 ? (
                        <div className="flex flex-wrap w-full items-center mb-1">
                            <TabContent type={0} title={"Danh sách khách hàng mã hàng"} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                Content={
                                    <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                        <div className="flex flex-wrap w-screen items-center cursor-pointer py-1">
                                            <div className='divbutonH bg-[#0F3ED5]' title='Reload dữ liệu' onClick={debounce(() => { GetListCIPJ(1, No, itemSelectCPJ.cBilltoCustomerNo); }, 500)}>
                                                <Icons.BsArrowClockwise size={18} color='#fff' />
                                            </div>
                                            {parseInt(itemSelectCIPJ.ciRowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && parseInt(Status) < 2 ? (
                                                <div className='divbutonH bg-[#ffb854]' title='Chỉnh sửa dữ liệu' onClick={() => { OpenModal(314, "Chỉnh sửa " + AccessData.IsDBNULL(itemSelectCIPJ.ciItemNo, '') + " - " + AccessData.IsDBNULL(itemSelectCIPJ.ciItemName, ''), "", '', itemSelectCIPJ) }}>
                                                    <RiEdit2Line size={18} color='#fff' />
                                                </div>
                                            ) : (null)}
                                            {parseInt(itemSelectCIPJ.ciRowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) && parseInt(Status) < 2 ? (
                                                <div className='divbutonH bg-[#ff0d00]' title='Xóa dữ liệu' onClick={() => { OpenModal(324, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelectCIPJ.ciItemNo, '') + " - " + AccessData.IsDBNULL(itemSelectCIPJ.ciItemName, ''), 'w', itemSelectCIPJ) }}>
                                                    <IoIosTrash size={18} color='#fff' />
                                                </div>
                                            ) : (null)}
                                            {parseInt(itemSelectCIPJ.ciRowID) > 0 && (parseInt(MenuRoles.All) === 1) && parseInt(Status) > 1 && parseInt(Status) !== 100 ? (
                                                <div className='divbutonH bg-[#6d8f00]' title='Điều chuyển hàng hóa' onClick={() => { OpenModal(334, "Điều chuyển hàng hóa " + AccessData.IsDBNULL(itemSelectCIPJ.ciItemNo, '') + " - " + AccessData.IsDBNULL(itemSelectCIPJ.ciItemName, ''), "", '', itemSelectCIPJ) }}>
                                                    <Icons.BsNodeMinus size={18} color='#fff' />
                                                </div>
                                            ) : (null)}
                                            <div className='flex ml-auto'>
                                                <div className='divSearchH22'>
                                                    <input type="text" id="txtsearch" value={textSearchCIPJ} onChange={(e) => { searchListCIPJ(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="h-[200px] w-screen overflow-auto my-1">
                                            <table className="table-auto w-full">
                                                <thead className="sticky -top-[1px]">
                                                    <tr>
                                                        <th className='w-11 max-w-11'></th>
                                                        <th>{"Mã"}</th>
                                                        <th>{"Hàng hóa"}</th>
                                                        <th className='text-center'>{"Quota"}<br />{sumCIQuota}</th>
                                                        <th>{"ĐVT"}</th>
                                                        <th>{"Giá trúng thầu"}</th>
                                                        <th className='text-center'>{"Slg bổ sung"}<br />{sumCIRQTYA}</th>
                                                        <th className='text-center'>{"% bổ sung"}</th>
                                                        <th className='text-center'>{"Tiền VAT"}<br />{sumCIVA}</th>
                                                        <th className='text-center'>{"Thanh toán"}<br />{sumCIAIV}</th>
                                                        <th>{"Nhóm VAT"}</th>
                                                        <th>{"Loại VAT"}</th>
                                                        <th>{"Số Visa"}</th>
                                                        <th>{"Ngày Visa"}</th>
                                            <th>{"Ngày hết hạn visa"}</th>
                                                        <th>{"Slg còn lại"}<br />{sumCIRQTY}</th>
                                                        <th>{"Slg dự xuất"}<br />{sumCIQtyShip}</th>
                                            <th>{"Slg đã xuất"}<br />{sumCIQShipped}</th>
                                                        <th>{"Áp thầu"}</th>
                                                        <th>{"Trạng thái"}</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {listCIPJFilter && listCIPJFilter.map((item, i) => {
                                                        let cs = "";
                                                        let st = parseInt(Status);
                                                        let join = parseInt(item.ciJoin);
                                                        if (st === 2) { cs = "trSt2"; } else if (st === 3 || st === 4) { cs = "trSt3"; } else if (st === 5) { cs = "trSt5"; } else if (st === 100) { cs = "trSt100"; } else if (st === 404) { cs = "trDeleted"; }
                                                        let clo = '#1c00d4';
                                                        if (item.ciRowID === itemSelectCIPJ.ciRowID) { cs = "trSelect"; clo = "#ffffff"; }
                                                        return (
                                                            <tr className={`${cs}`} key={i} onClick={() => { ClickRow(item, 3) }}>
                                                                <td className='w-11 max-w-11'>{i + 1}</td>
                                                                <td>{AccessData.IsDBNULL(item.ciItemNo, "") + " " + AccessData.IsDBNULL(item.ciItemName, "")}</td>
                                                                <td>{AccessData.IsDBNULL(item.ciItemName, "")}</td>
                                                                <td className='text-right font-semibold text-xs'>{AccessData.FormatCurrency(item.ciQuota, 2, ',')}</td>
                                                                <td>{AccessData.IsDBNULL(item.ciUnitName, "")}</td>
                                                                <td className='tdYellowRed text-right font-semibold text-xs'>{AccessData.FormatCurrency(item.ciWinningBidPrice, 2, ',')}</td>
                                                                <td className='text-right'>{AccessData.FormatCurrency(item.ciAddadQuantity, 2, ',')}</td>
                                                                <td className='text-right'>{AccessData.FormatCurrency(item.ciAdditional, 2, ',')}</td>
                                                                <td className='tdYellowRed text-right font-semibold text-xs'>{AccessData.FormatCurrency(item.ciVATAmount, 2, ',')}</td>
                                                                <td className='tdYellowRed text-right font-semibold text-xs'>{AccessData.FormatCurrency(item.ciAmountIncludingVAT, 2, ',')}</td>
                                                                <td>{AccessData.IsDBNULL(item.ciVATBusPostingGroup, "")}</td>
                                                                <td>{AccessData.IsDBNULL(item.ciVATProdPostingGroup, "")}</td>
                                                                <td>{AccessData.IsDBNULL(item.ciVISANo, "")}</td>
                                                                <td>{moment(item.ciVISADate).format("DD/MM/yyyy")}</td>
                                                    <td>{moment(item.ciVISAExpirationDate).format("DD/MM/yyyy")}</td>
                                                                <td className='text-right'>{AccessData.FormatCurrency(item.ciRemainingQuantity, 2, ',')}</td>
                                                                <td>{AccessData.FormatCurrency(item.ciEstimatedQuantity, 2, ',')}</td>
                                                    <td>{AccessData.FormatCurrency(item.ciExportQuality, 2, ',')}</td>
                                                                <td>{join === 1 ? (<IconsMd.MdCheckBox size={16} color={clo} />) : (null)}</td>
                                                                <td>{AccessData.IsDBNULL(item.ciStatusname, "")}</td>
                                                            </tr>
                                                        );
                                                    })}
                                                </tbody>
                                            </table>
                                        </div>
                                        <div className="flex flex-wrap w-screen items-center py-1">
                                            <div className='flex ml-auto'>
                                                <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 3, List: listCIPJ, ListRecord: ListRecordCIPJ, frRecord: frRecordCIPJ, toRecord: toRecordCIPJ, PageF: PageCIPJF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                                            </div>
                                        </div>
                                    </div>
                                }
                            />
                        </div>
                    ) : (<></>)}
                </div>            
            ) : (null)} */}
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
            {loading === true && showModal === false  ? (
                <>
                    <Loading />
                </>
            ) : (null)}
        </div>
    );
}

