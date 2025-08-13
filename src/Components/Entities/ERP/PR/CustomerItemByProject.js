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
//import { IoIosTrash } from "react-icons/io";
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
import Update from "../../../Features/ERP/PR/CustomerItemByProject/Update";
import Delete from "../../../Features/ERP/PR/CustomerItemByProject/Delete";

export default function CustomerItemByProject(props) {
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
    //const [params] = useState(props.params);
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
    const GetListDef = async (p,docno,custno) =>{
        setLoading(true);
        setListDef([]);
        setListDefFilter([]);
        let strSQL = `SELECT a.[Customer No_] ciCustomerNo,a.[RowID] RowID,a.[Item No_] ciItemNo,a.[Project No_] ciProjectNo,a.[Vendor No_] ciVendorNo,a.[Description] ciDescription,a.[Document No_] ciDocumentNo,
            a.[QAQC Document] ciQAQCDocument,a.[VISA] ciVISA,a.[Unit Price] ciUnitPrice,a.[Total Amount] ciTotalAmount,a.[Quantity] ciQuantity,a.[Status] ciStatus,
            a.[Expiration Date] ciExpirationDate,a.[Certicate No_] ciCerticateNo,
            a.[Estimated Quantity] ciEstimatedQuantity,a.[Remaining Quantity] ciRemainingQuantity,a.[Purchased Quantity] ciPurchasedQuantity,
            a.[Unit of Measure Code] ciUnitofMeasureCode,a.[Unit Cost] ciUnitCost,a.[Profit %] ciProfit,a.[Sales Currency Code] ciSalesCurrencyCode,a.[Purchase Currency Code] ciPurchaseCurrencyCode,a.[Currentcy Factor] ciCurrentcyFactor,
            a.[Location Code] ciLocationCode,a.[Winning Bid Price] ciWinningBidPrice,a.[Quota] ciQuota,a.[Export Quality] ciExportQuality,a.[Addad Quantity] ciAddadQuantity,a.[VISA Date] ciVISADate,a.[VISA Expiration Date] ciVISAExpirationDate,
            a.[Responsibility Center] ciResponsibilityCenter,a.[Source Code] ciSourceCode,a.[Currency Factor] ciCurrencyFactor,a.[Item Type] ciItemType,a.[Line No_] ciLineNo,a.[Document Type] ciDocumentType,
            a.[Lot No_] ciLotNo,a.[Production Date] ciProductionDate,a.[Additional %] ciAdditional,a.[Received Quantity] ciReceivedQuantity,
            a.[Transfer Quantity] ciTransferQuantity,a.[Transfer Customer] ciTransferCustomer,a.[Bid] ciBid,a.[VAT Bus_ Posting Group] ciVATBusPostingGroup,a.[VAT Prod_ Posting Group] ciVATProdPostingGroup,a.[VAT Amount] ciVATAmount,a.[Amount Including VAT] ciAmountIncludingVAT,a.[VAT] [ciVAT] 
            ,i.[Name] ciItemName,u.[Description] ciUnitName,isnull(t.[Description],a.[Status]) ciStatusname,c.[Join] ciJoin 
            FROM [Customer Item By Project] a LEFT JOIN [Item] i ON a.[Item No_]=i.[No_] LEFT JOIN [Item Unit of Measure] u ON a.[Item No_]=u.[Item No_] AND a.[Unit of Measure Code]=u.[Code] 
            LEFT JOIN [DataIntLookup] t WITH(Nolock) ON convert(nvarchar,a.[Status]) = t.[Code] AND t.[Type] =0 AND t.[YourReference] = 'PRJ' 
            LEFT JOIN [Customer By Project] c WITH(Nolock) ON a.[Project No_]=c.[No_] AND a.[Customer No_]=c.[Bill-to Customer No_] 
            WHERE a.[Project No_]=N'${docno}' AND a.[Customer No_]=N'${custno}'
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
        //if(Tabview==="g"){
            if(itemSelect===item){
                setItemSelect([]);
            }else{
                setItemSelect(item);
            }
        //}
    }

      

    
    useEffect(() => {
        (async () => {
            await GetListDef(1,props.header.No,props.customerSelect.cBilltoCustomerNo);  
            setHeader(props.header);          
            let t = AccessData.CheckRolesUser(props.data.UserRoles, props.codemenu);
            setMenuRoles(t[0]);   
            setItemSelect([]);         
        })();
    }, [props.header.No,props.customerSelect.RowID,props.reloadCustomerItemFlag]);

    return (
        type === 0 ? (
            <div className={`flex flex-wrap w-full py-1 px-1`}>
                <div className='flex flex-wrap w-full bg-[#fff] overflow-x-hidden py-1'>
                    <div className="flex flex-wrap w-full items-center">
                        {header?.Status < 2 && itemSelect && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                            <Update
                                listDef={listDef}
                                GetListDef={GetListDef}
                                PageF={PageF}
                                header={props.header}
                                parentRow={props.customerSelect}
                                itemSelect={itemSelect}
                            />
                        ) : (null)} 
                        {header?.Status < 2 && itemSelect && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                            <Delete
                                GetListDef={GetListDef}
                                PageF={PageF}
                                header={props.header}
                                itemSelect={itemSelect}
                                setItemSelect={setItemSelect}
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
                            SumColumn={true}
                            indexCol={false}
                            FixColumn={2}
                            ArrayColumn={{
                                Title: ['Mã','Tên','Quota','ĐVT','Giá trúng thầu','Slg bổ sung','Bổ sung(%)','Tiền VAT','Thanh toán','Loại VAT','NCC','Số Visa'],
                                Column: ['ciItemNo','ciItemName','ciQuota','ciUOMName','ciWinningBidPrice','ciAddadQuantity','ciAdditional','ciVATAmount','ciAmountIncludingVAT','ciVATProdPostingGroup','ciVendorNo','ciVISANo'],
                                ColumnType: ['','','n|2','','n|2','n|2','n|2','n|2','n|2','','',''],
                                ColumnClass: ['left-0 min-w-24 max-w-24','left-24','font-bold','','font-bold','','','','bg2Light2 font-bold','','',''],
                                ColumnFormat: ['','','','','','','','','','','',''],
                                ReturnSumColumn: ['','','ciQuota','','ciWinningBidPrice','ciAddadQuantity','','ciVATAmount','ciAmountIncludingVAT','','',''],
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
