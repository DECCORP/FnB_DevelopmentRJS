import { useState, useEffect } from "react";
import AccessData from '../../../../AccessData/AccessData';
// import logocmp from '../../Assets/Logo.png';
// import { TfiMenu } from "react-icons/tfi";
// import {MdOutlineCheckBox} from "react-icons/md";
//import { GrClose } from "react-icons/gr";
//import {TfiFilter} from "react-icons/tfi";
// import { FaPlus } from "react-icons/fa";
// import { MdOutlineLockReset } from "react-icons/md";
// import { MdKeyboardDoubleArrowUp } from "react-icons/md";
// import { MdKeyboardDoubleArrowDown } from "react-icons/md";
//import {BsSearch} from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsInfo } from "react-icons/bs";
//import {RiEdit2Line} from "react-icons/ri";
// import { FaPlus } from "react-icons/fa";
// import { IoIosTrash } from "react-icons/io";
//import moment from "moment";
import Pagination from "../../../Views/Pagination/Pagination";
// import { BsFillFlagFill } from "react-icons/bs";
// import AccessData from "../../../AccessData/AccessData";
// import { useNavigate} from "react-router-dom";
// import { debounce } from "lodash";
// import Loading2 from '../../../Assets/Loading2.gif';
// import { debounce, head } from "lodash";
// import RowInput from "../../../Views/RowInput/RowInput";
// import Button from "../../../Views/Button/Button";
import { Loading } from "../../../Common";
import InputSearchList from "../../../Views/RowInput/InputSearchList";
import { TableAutomatic } from "../../../Common/TableAutomatic";
import AddNew from "../../../Features/ERP/PR/CustomerByProject/AddNew";
import Update from "../../../Features/ERP/PR/CustomerByProject/Update";
import Delete from "../../../Features/ERP/PR/CustomerByProject/Delete";
import DistributeItemtoCustomer from "../../../Features/ERP/PR/CustomerByProject/DistributeItemtoCustomer";

export default function CustomerByProject(props) {
    // const nagative = useNavigate(); 
    //const codemenu =  useState(props.codemenu);   
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    //const [userID] = useState(props.data.tb[0].UserID);
    //const [UserRoles] = useState(props.data.UserRoles);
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
    //const [title] = useState(props.title);
    //const [params] = useState(props.params);//customerSelect
    const [header, setHeader] = useState(props.header);

    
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
    const GetListDef = async (p,docno) =>{
        setLoading(true);
        setListDef([]);
        setListDefFilter([]);
        let strSQL = `SELECT a.[RowID] RowID,a.[Project Posting Group] cProjectPostingGroup,a.[No_] cNo,a.[Name] cName,a.[Account Type] cAccountType,a.[Totaling] cTotaling,a.[Description] cDescription,a.[Search Description] cSearchDescription,a.[Bill-to Customer No_] cBilltoCustomerNo,a.[Creation Date] cCreationDate,a.[Starting Date] cStartingDate,a.[Ending Date] cEndingDate,a.[Completion Date] cCompletionDate,a.[Deadline] cDeadline,a.[Recognition Date] cRecognitionDate,a.[Completion %] cCompletion,a.[Status] cStatus,a.[Person Responsible] cPersonResponsible,a.[Blocked] cBlocked,a.[Recognition Method] cRecognitionMethod,a.[Last Date Modified] cLastDateModified,a.[Application Method] cApplicationMethod,a.[Project Usage Posting] cProjectUsagePosting,a.[Vendor No_] cVendorNo,a.[Address] cAddress,a.[Street] cStreet,a.[Ward] cWard,a.[District] cDistrict,a.[LYTRINH_DAU] cLYTRINHDAU,a.[LYTRINH_CUOI] cLYTRINHCUOI,a.[Project Level] cProjectLevel,a.[Project Kind] cProjectKind,a.[Investor] cInvestor,a.[Design Consulting No_] cDesignConsultingNo,a.[Monitor Consulting No_] cMonitorConsultingNo,a.[Executing No_] cExecutingNo,a.[Managing No_] cManagingNo,a.[Project Scoping] cProjectScoping,a.[Storage Date] cStorageDate,a.[Storage Place] cStoragePlace,a.[Storage Document No_] cStorageDocumentNo,a.[Level Assigment] cLevelAssigment,a.[Marked] cMarked,a.[Critical] cCritical,a.[Milestone] cMilestone,a.[Budgeting Cost] cBudgetingCost,a.[Priority] cPriority,a.[Predecessors] cPredecessors,a.[WBS] cWBS,a.[Indentation] cIndentation,a.[Duration] cDuration,a.[Contraint Type] cContraintType,a.[Contraint Date] cContraintDate,a.[Contact] cContact,a.[Picture] cPicture,a.[Design Image] cDesignImage,a.[Complete Image] cCompleteImage,a.[Cube Weight Image] cCubeWeightImage,a.[Reminder] cReminder,a.[Recurring] cRecurring,a.[Sent Sales Order] cSentSalesOrder,a.[Sent Purchase Order] cSentPurchaseOrder,a.[Source Code] cSourceCode,a.[Responsibility Center] cResponsibilityCenter,a.[No_ 2] cNo2,a.[Login ID] cLoginID,a.[Type] cType,a.[Bill-to Name] cBilltoName,a.[Profile Amount] cProfileAmount,a.[Comments] cComments,a.[Departments Joined] cDepartmentsJoined,a.[System Date] cSystemDate,a.[Open Date] cOpenDate,a.[Check1] cCheck1,a.[Check2] cCheck2,a.[Join] cJoin,a.[Reason] cReason,a.[Not Win Doc No_] cNotWinDocNo,a.[Not Win Date] cNotWinDate,a.[Win Doc No_] cWinDocNo,a.[Win Date] cWinDate
            ,c.[Name] cCustomerName,isnull(t.[Description],a.[Status]) cStatusname,isnull(p.[Description],a.[Account Type]) cAccountTypeName 
            FROM [Customer By Project] a LEFT JOIN [Customer] c ON a.[Bill-to Customer No_]=c.[No_] 
            LEFT JOIN [DataIntLookup] t WITH(Nolock) ON convert(nvarchar,a.[Status]) = t.[Code] AND t.[Type] =0 AND t.[YourReference] = 'PRJ' 
            LEFT JOIN [DataIntLookup] p WITH(Nolock) ON convert(nvarchar,a.[Account Type]) = p.[Code] AND p.[Type] =2 AND p.[YourReference] = 'PRJ' 
            WHERE a.[No_] = N'${docno}'  
            ORDER BY a.[RowID]`;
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
        if (itemSelect === item) {
            setItemSelect([]);
            props.setCustomerSelect(null);
        } else {
            setItemSelect(item);
            props.setCustomerSelect(item);
        }
    }
      

    
    useEffect(() => {
        (async () => {
            setHeader(props.header);
            await GetListDef(1,props.header.No);     
            let t = AccessData.CheckRolesUser(props.data.UserRoles, props.codemenu);
            setMenuRoles(t[0]);            
        })();
    }, [props.header.No]);

    return (
        type === 0 ? (
            <div className={`flex flex-wrap w-full py-1 px-1`}>
                <div className='flex flex-wrap w-full bg-[#fff] overflow-x-hidden py-1'>
                    <div className="flex flex-wrap w-full items-center">
                        {header?.Status < 2 ?
                            <AddNew
                                listDef={listDef}
                                GetListDef={GetListDef}
                                PageF={PageF}
                                parentRow={header}
                            />
                            : (null)}   
                        {header?.Status < 2 && itemSelect && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                            <Update
                                listItemPJ={listDef}
                                GetListDef={GetListDef}
                                PageF={PageF}
                                parentRow={header}
                                itemSelect={itemSelect}
                            />
                        ) : (null)}
                        {header?.Status < 2 && itemSelect && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                            <Delete
                                ClickRow={ClickRow}
                                GetListDef={GetListDef}
                                PageF={PageF}
                                itemSelect={itemSelect}
                            />
                        ) : (null)} 
                        {header?.Status < 2 && itemSelect && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                            <DistributeItemtoCustomer
                                itemSelect={itemSelect}
                                parentRow={header}
                                onReloadCustomerItem={props.onReloadCustomerItem}
                            />
                        ) : (null)} 
                        <div className='flex ml-auto'>                            
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                             </div>
                    </div>
                    <div className='h-[200px] w-screen overflow-auto my-1'>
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
                                Title: ['Mã','Tên','Áp thầu','Loại khách hàng'],
                                Column: ['cBilltoCustomerNo','cCustomerName','cJoin','cAccountTypeName'],
                                ColumnType: ['','','checkbox|1',''],
                                ColumnClass: ['','','',''],
                                ColumnFormat: ['','','',''],
                                ReturnSumColumn: ['','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status],
                                Logic: ['=','=','=','=','=','='],
                                ValueLogic: [2,3,5,100,104,404],
                                Style: ['trSt2','trSt3','trSt5','trSt100','trDeleted','trDeleted']
                            }}
                        />
                    </div>
                    <div className="flex flex-wrap w-full items-center">
                        <div className='flex ml-auto'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                    </div>
                </div>
                {loading === true ? (
                    <Loading />
                ) : (null)}
            </div>
        ) : (<></>)
    )
}
