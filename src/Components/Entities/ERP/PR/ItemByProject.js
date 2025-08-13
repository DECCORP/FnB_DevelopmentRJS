import { useState, useEffect } from "react";
import AccessData from '../../../../AccessData/AccessData';
// import logocmp from '../../Assets/Logo.png';
// import { TfiMenu } from "react-icons/tfi";
// import {MdOutlineCheckBox} from "react-icons/md";
// import { GrClose } from "react-icons/gr";
//import {TfiFilter} from "react-icons/tfi";
// import { FaPlus } from "react-icons/fa";
// import { MdOutlineLockReset } from "react-icons/md";
// import { MdKeyboardDoubleArrowUp } from "react-icons/md";
// import { MdKeyboardDoubleArrowDown } from "react-icons/md";
// import {BsSearch} from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsInfo } from "react-icons/bs";
// import {RiEdit2Line} from "react-icons/ri";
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
import AddNew from "../../../Features/ERP/PR/ItemByProject/AddNew";
import Update from "../../../Features/ERP/PR/ItemByProject/Update";
import Delete from "../../../Features/ERP/PR/ItemByProject/Delete";

export default function ItemByProject(props) {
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
    const GetListDef = async (p) =>{
        setLoading(true);
        setListDef([]);
        setListDefFilter([]);
        let strSQL = `SELECT a.[RowID] [RowID],a.[Item No_] [ItemNo],a.[Project No_] [ProjectNo],a.[Vendor No_] [VendorNo],a.[Description] [Description],a.[Document No_] [DocumentNo],
            a.[QAQC Document] [QAQCDocument],a.[VISA] [VISANo],a.[Unit Price] [UnitPrice],a.[Total Amount] [TotalAmount],a.[Quantity] [Quantity],a.[Status] [Status],isnull(t.[Description],a.[Status]) [IStatusname],
            a.[Expiration Date] [ExpirationDate],a.[Certicate No_] [CerticateNo],a.[Estimated Quantity] [EstimatedQuantity],a.[Remaining Quantity] [RemainingQuantity],
            a.[Purchased Quantity] [PurchasedQuantity],a.[Unit of Measure Code][UnitofMeasureCode],a.[Unit Cost] [UnitCost],a.[Profit %] [Profit],a.[Sales Currency Code] [SalesCurrencyCode],
            a.[Purchase Currency Code] [PurchaseCurrencyCode],a.[Currentcy Factor] [CurrentcyFactor],a.[Location Code] [LocationCode],a.[Customer No_] [CustomerNo],a.[VAT],
            a.[Winning Bid Price] [WinningBidPrice],a.[Quota] [Quota],a.[Export Quality] [ExportQuality],a.[Addad Quantity] [AddadQuantity],a.[VISA Date][VISADate],u.[Description] [UOMName],
            a.[VISA Expiration Date] [VISAExpirationDate],a.[Responsibility Center] [ResponsibilityCenter],a.[Source Code] [SourceCode],a.[Currency Factor] [CurrencyFactor],
            a.[Item Type] [ItemType],a.[Line No_] [LineNo],a.[Document Type] [DocumentType],a.[Declaration Price] [DeclarationPrice],a.[List Price] [ListPrice],a.[Lot No_] [LotNo],
            a.[Production Date] [ProductionDate],a.[Qty_ per Unit of Measure] [QtyperUnitofMeasure],a.[Additional %] [Additional],
            a.[VAT Bus_ Posting Group] [VATBusPostingGroup],a.[VAT Prod_ Posting Group] [VATProdPostingGroup],a.[VAT Amount] [VATAmount],a.[Amount Including VAT] [AmountIncludingVAT],i.[Name] [Name]
            FROM [Item By Project] a WITH(Nolock) LEFT JOIN [Item] i WITH(Nolock) ON a.[Item No_] = i.[No_]
            LEFT JOIN [Unit of Measure] u WITH(Nolock) ON a.[Unit of Measure Code] = u.[Code]
            LEFT JOIN [DataIntLookup] t WITH(Nolock) ON convert(nvarchar,a.[Status]) = t.[Code] AND t.[Type] =0 AND t.[YourReference] = 'PRJ'
            WHERE a.[Project No_] = N'${AccessData.IsDBNULL(header.No,"")}' 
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
            await GetListDef(1);  
            setHeader(props.header);        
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
                                listItemPJ={listDef}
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
                                setItemSelect={setItemSelect}
                                GetListDef={GetListDef}
                                PageF={PageF}
                                itemSelect={itemSelect}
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
                                Column: ['ItemNo','Name','Quota','UOMName','WinningBidPrice','AddadQuantity','Additional','VATAmount','AmountIncludingVAT','VATProdPostingGroup','VendorNo','VISANo'],
                                ColumnType: ['','','n|2','','n|2','n|2','n|2','n|2','n|2','','',''],
                                ColumnClass: ['left-0 min-w-24 max-w-24','left-24','font-bold','','font-bold','','','','bg2Light2 font-bold','','',''],
                                ColumnFormat: ['','','','','','','','','','','',''],
                                ReturnSumColumn: ['','','Quota','','WinningBidPrice','AddadQuantity','','VATAmount','AmountIncludingVAT','','',''],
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
