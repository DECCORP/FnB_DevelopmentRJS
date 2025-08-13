import { useState, useEffect } from "react";
import AccessData from '../../../../AccessData/AccessData';
import { GrClose } from "react-icons/gr";
import Pagination from "../../../Views/Pagination/Pagination";
import IVShowBufferItemQuantity from './IVShowBufferItemQuantity';
import { Loading } from "../../../Common";
import InputSearchList from "../../../Views/RowInput/InputSearchList";
import { TableAutomatic } from "../../../Common/TableAutomatic";
// import Button from "../../../Views/Button/Button";

export default function WHShipmentLine10(props) {
    // const nagative = useNavigate(); 
    //const codemenu =  useState(props.codemenu);   
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    //const [userID] = useState(props.data.tb[0].UserID);
    //const [UserRoles] = useState(props.data.UserRoles);
    //const [MenuRoles, setMenuRoles] = useState([]);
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
    const [ffDocumentType] = useState(10);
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
        //setTextSearch('');
        let n = AccessData.IsDBNULL(header.DocumentNo,"");
        if(n===""){            
            n = AccessData.IsDBNULL(header.No,"");
        }
       let strSQL = `SELECT a.[Journal Template Name] JournalTemplateName,a.[Journal Batch Name] JournalBatchName,a.[Line No_] [LineNo],a.[Item No_] ItemNo,a.[Variant Code] VariantCode,
        a.[Posting Date] PostingDate,a.[Document Type] DocumentType,a.[Source No_] SourceNo,a.[Document No_] DocumentNo,a.[Description],a.[Location Code] LocationCode,
        a.[Inventory Posting Group] InventoryPostingGroup,a.[Currency Code] CurrencyCode,a.[Quantity] Quantity,a.[Invoiced Quantity] InvoicedQuantity,a.[Unit Amount] UnitAmount,
        a.[Unit Cost] UnitCost,a.[Unit Cost (LCY)] UnitCostLCY,a.[Amount] Amount,a.[Amount (LCY)] AmountLCY,a.[Discount Amount] DiscountAmount,a.[Source Code] SourceCode,
        a.[Expiration Date] ExpirationDate,a.[Responsibility Center] ResponsibilityCenter,a.[Gen_ Prod_ Posting Group] GenProdPostingGroup,a.[Document Date] DocumentDate,
        a.[External Document No_] ExternalDocumentNo,a.[Posting No_ Series] PostingNoSeries,a.[Qty_ per Unit of Measure] QtyperUnitofMeasure,a.[Unit of Measure Code] UnitofMeasureCode,
        a.[Cross-Reference No_] CrossReferenceNo,a.[Originally Ordered No_] OriginallyOrderedNo,a.[Item Category Code] ItemCategoryCode,a.[Nonstock],
        a.[Purchasing Code] PurchasingCode,a.[Order Date] OrderDate,a.[Type],a.[No_] No,a.[Output Quantity] OutputQuantity,a.[Scrap Quantity] ScrapQuantity,
        a.[Output Quantity (Base)] OutputQuantityBase,a.[Scrap Quantity (Base)] ScrapQuantityBase,a.[Status] Status,a.[Lot No_] LotNo,a.[Overhead Rate] OverheadRate, 
        a.[VAT Base Amount] VATBaseAmount,a.[VAT Amount] VATAmount,a.[Line Discount %] LineDiscountPer,a.[Tax %] TaxPer,a.[Tax Base Amount] TaxBaseAmount,a.[Tax Amount] TaxAmount,
        a.[VAT %] VATPer,a.[Description 2] Description2,a.[VAT Prod_ Posting Group] VATProdPostingGroup,a.[VAT Bus_ Posting Group] VATBusPostingGroup,a.[Currency Factor] CurrencyFactor,
        a.[User ID] UserID,a.[Gen_ Bus_ Posting Group] GenBusPostingGroup,a.[Login ID] LoginID,a.[System Date] SystemDate, 
        a.[RowID],a.[Job No_] JobNo,i.[Name] [ItemName],u.[Description] UOMName
        FROM [Item Journal Line] a LEFT JOIN [Item] i ON a.[Item No_]=i.[No_] LEFT JOIN [Unit of Measure] u ON a.[Unit of Measure Code]=u.[Code] 
        
        WHERE a.[Document No_] =N'${n}' AND a.[Document Type] = ${ffDocumentType}
        ORDER BY a.[RowID] `;
        //console.log(strSQL);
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
            // let t = AccessData.CheckRolesUser(props.data.UserRoles, props.codemenu);
            // setMenuRoles(t[0]);
        })();
    }, []);

    return (
        type === 0 ? (
            <div className={`flex flex-wrap w-full py-1 px-1`}>
                <div className='flex flex-wrap w-full bg-[#fff] overflow-x-hidden py-1'>
                    <div className="flex flex-wrap w-full items-center min-h-8">
                        <div className='flex ml-auto flex-row flex-wrap'>
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                        </div>
                    </div>
                    <div className='h-[300px] max-[500px]:h-[200px] w-screen overflow-auto my-1'>
                        <TableAutomatic
                            List={listDef}
                            ListFilter={listDefFilter}
                            ClickRow={ClickRow}
                            RowSelect={itemSelect}
                            ColumnKey={"RowID"}
                            SumColumn={true}
                            indexCol={false}
                            FixColumn={0}
                            ArrayColumn={{
                                Title: ['Mã','Tên, quy cách','ĐVT','Số lượng','Số lô','Hạn sử dụng','Mã NCC','Kho hàng hóa'],
                                Column: ['ItemNo','ItemName','UOMName','Quantity','LotNo','ExpirationDate','VariantCode','LocationCode'],
                                ColumnType: ['','','','n|2','','d','',''],
                                ColumnClass: ['','','','bg2Light2 font-bold','','','',''],
                                ColumnFormat: ['','','','','','','',''],
                                ReturnSumColumn: ['','','','Quantity','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status],
                                Logic: ['=','=','=','=','=','=','=','=','=','=','='],
                                ValueLogic: [2,3,4,5,6,7,8,9,104,404,100],
                                Style: ['trSt2','trSt3','trSt2','trSt100','trSt2','trSt2','trSt2','trSt2','trDeleted','trDeleted','trSt100']
                            }}
                        />                        
                    </div>
                    <div className="flex flex-wrap w-full items-center">
                        <div className='flex ml-auto flex-row flex-wrap'>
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
