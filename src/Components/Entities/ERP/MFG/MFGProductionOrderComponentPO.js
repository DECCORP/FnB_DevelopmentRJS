import React, { useState, useEffect } from "react";
import AccessData from '../../../../AccessData/AccessData';
// import logocmp from '../../Assets/Logo.png';
// import { TfiMenu } from "react-icons/tfi";
// import {MdOutlineCheckBox} from "react-icons/md";
//import { GrClose } from "react-icons/gr";
import { BsArrowsFullscreen,BsFullscreenExit  } from "react-icons/bs";
// import { FaPlus } from "react-icons/fa";
// import { MdOutlineLockReset } from "react-icons/md";
// import { MdKeyboardDoubleArrowUp } from "react-icons/md";
// import { MdKeyboardDoubleArrowDown } from "react-icons/md";
import {BsArrowClockwise} from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,BsSearch
// import { BsInfo } from "react-icons/bs";
// import {RiEdit2Line} from "react-icons/ri";
// import { FaPlus } from "react-icons/fa";
// import { IoMdCheckbox } from "react-icons/io";//IoIosTrash,
// import moment from "moment";
import Pagination from "../../../Views/Pagination/Pagination";
// import { BsFillFlagFill } from "react-icons/bs";
// import AccessData from "../../../AccessData/AccessData";
// import { useNavigate} from "react-router-dom";
// import { debounce } from "lodash";
// import Loading2 from '../../../Assets/Loading2.gif';
// import { debounce } from "lodash";
// import RowInput from "../../../Views/RowInput/RowInput";
import Button from "../../../Views/Button/Button";
import { Loading } from "../../../Common";
import InputSearchList from "../../../Views/RowInput/InputSearchList";
import { TableAutomatic } from "../../../Common/TableAutomatic";

export default function ProductionOrderComponentPO(props) {
    // const nagative = useNavigate(); 
    //const codemenu =  useState(props.codemenu);   
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    // const [userID] = useState(props.data.tb[0].UserID);
    // const [UserRoles] = useState(props.data.UserRoles);
    // const [MenuRoles, setMenuRoles] = useState([]);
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
    // const [title] = useState(props.title);
    // const [params] = useState(props.params);
    const [header, setHeader] = useState(props.header);

    // const [showModal, setShowModal] = useState(false);
    // const [typeModal, setTypeModal] = useState('');
    // const [typeWModal, setTypeWModal] = useState('');
    // const [titleModal, setTitleModal] = useState('');
    // const [contentModal, setContentModal] = useState('');
    // const OpenModal = (type,title,content,typeW,item) =>{
    //     setShowModal(true);
    //     setTypeModal(type);
    //     setTitleModal(title);
    //     setContentModal(content);
    //     setTypeWModal(typeW.toLowerCase());
    //     if (type === 1) {  
    //         ResetValueColumn();
    //     } else if (type === 2||type === 22) {
    //         if(item){
    //            // setRowID(AccessData.IsDBNULL(item.RowID,0));
                
    //             (async () => {
                     
    //             })();
    //         }
    //     }
    // }
    // const CloseModal = () =>{
    //     setShowModal(false);
    //     setTypeModal('');
    //     setTitleModal('');
    //     setContentModal('');
    //     setTypeWModal('');
    // }
    // const ReturnModal = () =>{
    //     if(typeModal===0){
    //         return(
    //             <div className="modaldiv3">
    //                 <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                 <div className="bodyModal0">
    //                     <p className="leading-relaxed text-wrap">
    //                         {contentModal}
    //                     </p>
    //                 </div>
    //                 <div className="footerModal0">
    //                     <button className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={() => CloseModal()}>
    //                         Close
    //                     </button>
    //                     {/* <button className="bg-emerald-500 text-white active:bg-emerald-600 font-bold uppercase text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={() => setShowModal(false)}>
    //                         Save Changes
    //                     </button> */}
    //                 </div>
    //             </div>
    //         );
    //     }
    //     else if(typeModal===1 || typeModal===2){
    //         return(
    //             <div className="modaldiv3">
    //                 <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                 <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap px-1"> 
                        
    //                 </div>
    //                 <div className="footerModal">
    //                      {/* {parseInt(RowID) > 0 && typeModal === 2 ? (
    //                         <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                             type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
    //                             Cập nhật
    //                         </button>
    //                     ) : (null)} 
    //                    {parseInt(RowID) < 1 && typeModal === 1 ? (
    //                         <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                             type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
    //                             Thêm mới
    //                         </button>
    //                     ) : (null)} 
    //                     {typeModal !== 22 ? (                      
    //                         <button className="flex bg-[#f56f3f] text-white hover:bg-[#f56f3f] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                             type="button" onClick={() => { CloseModal(); }}>
    //                             Hủy bỏ
    //                         </button>
    //                     ) : (
    //                         <button className="flex font-semibold text-sm px-4 py-4 outline-none mr-1 mb-1 ease-linear transition-all" type="button">
    //                         </button>
    //                     )}  */}
    //                 </div>
    //             </div>
    //         );
    //     }
    //     else if(typeModal===104){
    //         // return(
    //         //     <div className="modaldiv3">
    //         // <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
    //         //     <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //         //     <button className="btnCloseModal"
    //         //         onClick={() => { CloseModal(); ResetValueColumn(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //         //     </button>
    //         // </div>
    //         //         <div className="bodyModal">
    //         //             <p className="leading-relaxed text-wrap">
    //         //                 {contentModal}
    //         //             </p>
    //         //         </div>
    //         //         <div className="footerModal">
    //         //             <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //         //                 type="button" onClick={debounce(() => {Delete(itemSelect)},500)}>
    //         //                 Yes
    //         //             </button>
    //         //             <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //         //                 type="button" onClick={() => {CloseModal();ResetValueColumn();}}>
    //         //                 No
    //         //             </button>
    //         //         </div>
    //         //     </div>
    //         // );
    //     }
    //     else if(typeModal===500){//Form filter
    //         return(
    //             <div className="modaldiv3">
    //                 <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                 <div className="bodyModal2 flex flexjustify-center items-center  max-w-2xl md:w-screen flex-wrap">
                        
    //                 </div>
    //                 <div className="footerModal">
    //                     <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={() => {setShowModal(false);GetListDef(1);}}>
    //                         <BsSearch size={16} color='#fff' className='mr-1'/>
    //                         Tìm kiếm
    //                     </button>
    //                 </div>
    //             </div>
    //         );
    //     }
    // }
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
    // const ReturnNotic = () => {
    //     if (typeNotic === 0 || typeNotic === 1) {
    //         return (
    //             <div className="modaldiv3">
    //                 <div className={`headerModal ${typeWNotic === 'e' ? ("bg-[#ff0000]") : (typeWNotic === 'w' ? ("bg-[#fab237]") : (typeWNotic === 's' ? ("bg-[#02ad24]") : (null)))}`}>
    //                     <h3 className={`text-lg max-[700px]:text-sm font-bold ${typeWNotic !== '' ? ("text-[#fff]") : (null)}`}>{titleNotic}</h3>
    //                     {typeNotic === 1 ? (
    //                         <button className="btnCloseModal"
    //                             onClick={() => { CloseNotic(); props.HandlerWorkingLine(0); }}> <GrClose size={18} color={typeNotic !== '' ? ("#fff") : ("#787878")} />
    //                         </button>
    //                     ) : (
    //                         <button className="btnCloseModal"
    //                             onClick={() => CloseNotic()}> <GrClose size={18} color={typeNotic !== '' ? ("#fff") : ("#787878")} />
    //                         </button>
    //                     )}
    //                 </div>
    //                 <div className="bodyModal">
    //                     <p className="leading-relaxed text-wrap">
    //                         {contentNotic}
    //                     </p>
    //                 </div>
    //                 <div className="footerModal">
    //                     {typeNotic === 1 ? (
    //                         <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                             type="button" onClick={() => { CloseNotic(); props.HandlerWorkingLine(0); }}>
    //                             Close
    //                         </button>
    //                     ) : (
    //                         <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                             type="button" onClick={() => CloseNotic()}>
    //                             Close
    //                         </button>
    //                     )}

    //                 </div>
    //             </div>
    //         );
    //     }
    // }
    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }
    // const ResetValueColumn = () => { 
    //     //let now = moment(new Date()).format('yyyy-MM-DD HH:mm:ss');
    //     //setRowID(0);
               
    //     setItemSelect([]);
    // }
    const [loading, setLoading] = useState(false);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);    
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]); 
    const GetListDef = async (p) =>{
        setLoading(true);
        setListDef([]);
        setListDefFilter([]);
        setTextSearch('');
        let strSQL = `SELECT 
        a.[RowID],
        a.[Status],
        a.[Production BOM No_] AS ProductionBOMNo,
        a.[Prod_ Order No_] AS ProdOrderNo,
        a.[Prod_ Order Line No_] AS ProdOrderLineNo,
        a.[Item No_] AS ItemNo,
        a.[Variant Code] AS VariantCode,
        a.[Description],
        a.[Unit of Measure Code] AS UnitofMeasureCode,
        a.[Quantity],
        a.[Consumed Quantity] AS ConsumedQuantity,
        a.[Remaining Quantity] AS RemainingQuantity,
        a.[Position],
        a.[Position 2] AS Position2,
        a.[Position 3] AS Position3,
        a.[Production Lead Time] AS ProductionLeadTime,
        a.[Routing Link Code] AS RoutingLinkCode,
        a.[Scrap %] AS ScrapPer,
        a.[Usage %] AS UsagePer,
        a.[Flushing Method] AS FlushingMethod,
        a.[Location Code] AS LocationCode,
        a.[Source Code] AS SourceCode,
        a.[Supplied-by Line No_] AS SuppliedbyLineNo,
        a.[Planning Level Code] AS PlanningLevelCode,
        a.[Item Low-Level Code] AS ItemLowLevelCode,
        a.[Length],
        a.[Width],
        a.[Weight],
        a.[Depth],
        a.[Unit Cost] AS UnitCost,
        a.[Cost Amount] AS CostAmount,
        a.[Due Date],
        a.[Parent Item No_] AS ParentItemNo,
        a.[Shipment No_] AS ShipmentNo,
        a.[Direct Unit Cost] AS DirectUnitCost,
        a.[Indirect Cost %] AS IndirectCostPer,
        a.[Overhead Rate] AS OverheadRate,
        a.[Direct Cost Amount] AS DirectCostAmount,
        a.[Overhead Amount] AS OverheadAmount,
        a.[Qty_ per Unit of Measure] AS QtyperUnitofMeasure,
        a.[Lot No_] AS LotNo,
        a.[Indentation],
        a.[Total Quantity] AS TotalQuantity,
        a.[Item Production BOM No_] AS ItemProductionBOMNo,
        a.[Item Substitution] AS ItemSubstitution,
        a.[Item Consumption] AS ItemConsumption,
        a.[Inventory Posting Group] AS InventoryPostingGroup,
        a.[Qty_ to Receive] AS QtytoReceive,
        a.[Qty_ to Use] AS QtytoUse,
        a.[Transfered Quantity] AS TransferedQuantity,
        a.[Shipped Quantity] AS ShippedQuantity,
        a.[Quantity Transfered] AS QuantityTransfered,
        a.[Qty_ to Transfer] AS QtytoTransfer,
        a.[Qty_ Ship] AS QtyShip,
        a.[Quantity Shiped] AS QuantityShiped,
        a.[Lot Size] AS LotSize,
        a.[Work Center] AS WorkCenter,
        a.[Work Center No_] AS WorkCenterNo,
        a.[BOM Version Code] AS BOMVersionCode,
        i.[Name] AS ItemName,
        u.[Description] AS UOMName,
        i.[Item Group 7] AS ItemGroup7
        FROM [Production Order Component] a LEFT JOIN [Item] i ON a.[Item No_]=i.[No_] LEFT JOIN [Unit of Measure] u ON a.[Unit of Measure Code]=u.[Code]
        WHERE a.[Prod_ Order No_]=N'${AccessData.IsDBNULL(header.No)}' 
        ORDER BY a.RowID `;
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
    // const searchListDef2 = (text) => {
    //     setTextSearch(text);  
    //     setListDefFilter([]);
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
    const ClickRow = async (item) =>{
        //if(Tabview==="g"){
            if(itemSelect===item){
                setItemSelect([]);
            }else{
                setItemSelect(item);
            }
        //}
    }

    // const [RowID, setRowID] = useState(0);
    


    // const HandlerRowInputChange = (value,type,item) => {    
        
    // }
   
    // const AddNewRow = async () => { 
    //     setLoading(true);       
    //     // let check = 0;
    //     // let error = '';        
    //     // if (parseInt(EmployeeNo.length) < 1) {
    //     //     check = 1;
    //     //     error += "Nhân viên không được rỗng.\r\n";
    //     // }else{
    //     //     if(listDef){
    //     //         const dt = listDef.filter((item) => {return item.EmployeeNo===EmployeeNo});
    //     //         if(dt.length>0){
    //     //             check = 1;
    //     //             error += "Nhân sự "+EmployeeNo+" đã tồn tại trong nhân sự của công việc, không thể thêm tiếp.\r\n";
    //     //         }
    //     //     }
    //     // }
    //     // if (parseInt(Position) < 1) {
    //     //     check = 1;
    //     //     error += "Bạn chưa chọn vị trí cho nhân sự.\r\n";
    //     // }else if (parseInt(Position) === 5) {
    //     //     if(listDef){
    //     //         const dt = listDef.filter((item) => {return parseInt(item.Position)===5});
    //     //         if(dt.length>0){
    //     //             check = 1;
    //     //             error += "Không thể thêm tiếp vị trí số 5.\r\n";
    //     //         }
    //     //     }
    //     // }
    //     // if(parseInt(Email.length) < 1 || AccessData.ValidateEmail(Email)===false){
    //     //     check = 1;
    //     //     error += "Email không đúng.\r\n";
    //     // }
    //     // if(parseInt(PhoneNo.length) < 1 || AccessData.ValidatePhonenumber(PhoneNo)===false){
    //     //     check = 1;
    //     //     error += "Số điện thoại không đúng.\r\n";
    //     // }              
    //     // if(check>0){
    //     //     OpenNotic(0,"Lỗi",error,'e',null);
    //     // }else{
    //     //     let sql = gsql + " [WorkingLine](" + csql + ") VALUES(";
    //     //     sql += "N'"+AccessData.IsDBNULL(header.No,"")+"',0,N'"+AccessData.IsDBNULL(EmployeeNo,"")+"',"+parseInt(Position)+",N'"+AccessData.IsDBNULL(Email,"")+"',N'"+AccessData.IsDBNULL(PhoneNo,"")+"',"+parseInt(header.Status)+",0,GETDATE(),N'"+AccessData.IsDBNULL(userID,"")+"',N'"+AccessData.IsDBNULL(userID,"")+"'";
    //     //     sql += ");";
    //     //     let pC = await AccessData.SetDatabase(idsql, idsql, sql);
    //     //     if (pC.value[0].toString() === "success") {
    //     //         OpenNotic(0, "Success", "Bạn đã thêm mới nhân sự " + EmployeeNo + " thành công!!!\r\n", 's', null);
    //     //         ResetValueColumn();
    //     //         await GetListDef(PageF);
    //     //     } else {
    //     //         console.log(pC.value[0].toString());
    //     //         OpenNotic(0, "Error", "Lỗi không thể thêm mới??? " + pC.value[0].toString(), 'e', null);
    //     //     }            
    //     // }
    //     setLoading(false);
    // }
    // const UpdateRow = async () => { 
    //     setLoading(true);       
    //     let check = 0;
    //     let error = '';  
    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{
    //         let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Work Order Line",
    //             "[Production BOM No_]=N'" + AccessData.IsDBNULL(ProductionBOMNo, '') + "'"+
    //             ",[Lot No_]=N'" + AccessData.IsDBNULL(LotNo, '') + "'"+
    //             ",[Routing No_]=N'" + AccessData.IsDBNULL(RoutingNo, '') + "'"+
    //             ",[Production BOM Version Code]=N'" + AccessData.IsDBNULL(ProductionBOMVersionCode, '') + "'"+
    //             ",[Lot Size]=" + AccessData.IsDBNULL(LotSize, 0) 
    //             ," [RowID]=" + RowID);
    //         // ",[RowID]=" + AccessData.IsDBNULL(RowID, 0)
    //                 // ",[Status]=" + AccessData.IsDBNULL(Status, 0)
    //                 // ",[Prod_ Order No_]=N'" + AccessData.IsDBNULL(ProdOrderNo, '') + "'"
    //                 // ",[Line No_]=" + AccessData.IsDBNULL(LineNo, 0)
    //                 // ",[Item No_]=N'" + AccessData.IsDBNULL(ItemNo, '') + "'"
    //                 // ",[Work Order No_]=N'" + AccessData.IsDBNULL(WorkOrderNo, '') + "'"
    //                 // ",[Variant Code]=N'" + AccessData.IsDBNULL(VariantCode, '') + "'"
    //                 // ",[Unit of Measure Code]=N'" + AccessData.IsDBNULL(UnitofMeasureCode, '') + "'"
    //                 // ",[Description]=N'" + AccessData.IsDBNULL(Description, '') + "'"
    //                 // ",[Location Code]=N'" + AccessData.IsDBNULL(LocationCode, '') + "'"
    //                 // ",[Source Code]=N'" + AccessData.IsDBNULL(SourceCode, '') + "'"
    //                 // ",[Quantity]=" + AccessData.IsDBNULL(Quantity, 0)
    //                 // ",[Finished Quantity]=" + AccessData.IsDBNULL(FinishedQuantity, 0)
    //                 // ",[Remaining Quantity]=" + AccessData.IsDBNULL(RemainingQuantity, 0)
    //                 // ",[Qty_ per Unit of Measure]=" + AccessData.IsDBNULL(QtyperUnitofMeasure, 0)
    //                 // ",[Scrap %]=" + AccessData.IsDBNULL(ScrapPer, 0)
    //                 // ",[Usage %]=" + AccessData.IsDBNULL(UsagePer, 0)
    //                 // ",[Due Date]='" + moment(DueDate).format('yyyy-MM-DD HH:mm') + "'"
    //                 // ",[Starting Date]='" + moment(StartingDate).format('yyyy-MM-DD HH:mm') + "'"
    //                 // ",[Starting Time]='" + moment(StartingTime).format('yyyy-MM-DD HH:mm') + "'"
    //                 // ",[Ending Date]='" + moment(EndingDate).format('yyyy-MM-DD HH:mm') + "'"
    //                 // ",[Ending Time]='" + moment(EndingTime).format('yyyy-MM-DD HH:mm') + "'"
    //                 // ",[Planning Level Code]=" + AccessData.IsDBNULL(PlanningLevelCode, 0)
    //                 // ",[Priority]=" + AccessData.IsDBNULL(Priority, 0)
    //                 // ",[Receipt No_]=N'" + AccessData.IsDBNULL(ReceiptNo, '') + "'"
    //                 // ",[Unit Cost]=" + AccessData.IsDBNULL(UnitCost, 0)
    //                 // ",[Unit Cost (LCY)]=" + AccessData.IsDBNULL(UnitCostLCY, 0)
    //                 // ",[Cost Amount]=" + AccessData.IsDBNULL(CostAmount, 0)
    //                 // ",[Cost Amount (LCY)]=" + AccessData.IsDBNULL(CostAmountLCY, 0)
    //                 // ",[Completely Invoiced]=" + AccessData.IsDBNULL(CompletelyInvoiced, 0)
    //                 // ",[Currency Code]=N'" + AccessData.IsDBNULL(CurrencyCode, '') + "'"
    //                 // ",[Single-Level Material Cost]=" + AccessData.IsDBNULL(SingleLevelMaterialCost, 0)
    //                 // ",[Single-Level Capacity Cost]=" + AccessData.IsDBNULL(SingleLevelCapacityCost, 0)
    //                 // ",[Single-Level Subcontrd_ Cost]=" + AccessData.IsDBNULL(SingleLevelSubcontrdCost, 0)
    //                 // ",[Single-Level Cap_ Ovhd Cost]=" + AccessData.IsDBNULL(SingleLevelCapOvhdCost, 0)
    //                 // ",[Single-Level Mfg_ Ovhd Cost]=" + AccessData.IsDBNULL(SingleLevelMfgOvhdCost, 0)
    //                 // ",[Starting Date-Time]=" + AccessData.IsDBNULL(StartingDateTime, 0)
    //                 // ",[Ending Date-Time]=" + AccessData.IsDBNULL(EndingDateTime, 0)
    //                 // ",[RM Location Code]=N'" + AccessData.IsDBNULL(RMLocationCode, '') + "'"
    //                 // ",[Routing Type]=" + AccessData.IsDBNULL(RoutingType, 0)
    //                 // ",[MPS Order]=" + AccessData.IsDBNULL(MPSOrder, 0)
    //                 // ",[Planning Flexibility]=" + AccessData.IsDBNULL(PlanningFlexibility, 0)
    //                 // ",[Indirect Cost %]=" + AccessData.IsDBNULL(IndirectCostPer, 0)
    //                 // ",[Overhead Rate]=" + AccessData.IsDBNULL(OverheadRate, 0)
    //                 // ",[Qty_ to Receive]=" + AccessData.IsDBNULL(QtytoReceive, 0)
    //                 // ",[Scrap Location]=N'" + AccessData.IsDBNULL(ScrapLocation, '') + "'"
    //                 // ",[Batch]=" + AccessData.IsDBNULL(Batch, 0)
    //                 // ",[BOR Version Code]=" + AccessData.IsDBNULL(BORVersionCode, 0)
    //                 // ",[Fixed Scrap Quantity]=" + AccessData.IsDBNULL(FixedScrapQuantity, 0)
    //                 // ",[Work Shift Code]=N'" + AccessData.IsDBNULL(WorkShiftCode, '') + "'"
    //                 // ",[Department Code]=N'" + AccessData.IsDBNULL(DepartmentCode, '') + "'"
    //                 // ",[Qty_ Remaining To Receive]=" + AccessData.IsDBNULL(QtyRemainingToReceive, 0)
    //                 // ",[Qty_ To Work Order]=" + AccessData.IsDBNULL(QtyToWorkOrder, 0)
    //                 // ",[Finished Defect Quantity]=" + AccessData.IsDBNULL(FinishedDefectQuantity, 0)
    //                 // ",[Qty_ Defect To Receive]=" + AccessData.IsDBNULL(QtyDefectToReceive, 0)
    //                 // ",[Defect Location Code]=N'" + AccessData.IsDBNULL(DefectLocationCode, '') + "'"
    //                 // ",[Transfer Location]=N'" + AccessData.IsDBNULL(TransferLocation, '') + "'"
    //                 // ",[Expiration Date]='" + moment(ExpirationDate).format('yyyy-MM-DD HH:mm') + "'"
    //                 // ",[Production Date]='" + moment(ProductionDate).format('yyyy-MM-DD HH:mm') + "'"
    //                 // ",[Checked]=" + AccessData.IsDBNULL(Checked, 0)
    //                 // ",[Sales Order No_]=N'" + AccessData.IsDBNULL(SalesOrderNo, '') + "'"
    //                 // ",[Login ID]=N'" + AccessData.IsDBNULL(LoginID, '') + "'"
    //                 // ",[Document No_]=N'" + AccessData.IsDBNULL(DocumentNo, '') + "'"
    //                 // ",[Transfered Quantity]=" + AccessData.IsDBNULL(TransferedQuantity, 0)
    //                 // ",[Qty_ to Transfer]=" + AccessData.IsDBNULL(QtytoTransfer, 0)
    //                 // ",[Item Name]=N'" + AccessData.IsDBNULL(ItemName, '') + "'"
    //                 // ",[Date of Manuf_ Finish]='" + moment(DateofManufFinish).format('yyyy-MM-DD') + "'"
    //                 // ",[Item Specification]=N'" + AccessData.IsDBNULL(ItemSpecification, '') + "'"
    //                 // ",[Quantity to Finish]=" + AccessData.IsDBNULL(QuantitytoFinish, 0)
    //                 // ",[Quantity Finished]=" + AccessData.IsDBNULL(QuantityFinished, 0)
    //                 // ",[Quantity Remaining]=" + AccessData.IsDBNULL(QuantityRemaining, 0)
    //                 // ",[Quantity to Transfer]=" + AccessData.IsDBNULL(QuantitytoTransfer, 0)
    //                 // ",[Quantity Transfered]=" + AccessData.IsDBNULL(QuantityTransfered, 0)
    //                 // ",[Outstanding Quantity]=" + AccessData.IsDBNULL(OutstandingQuantity, 0)
    //                 // ",[Design No_]=N'" + AccessData.IsDBNULL(DesignNo, '') + "'"
    //                 // ",[Join]=" + AccessData.IsDBNULL(Join, 0)
    //                 // ",[Join Item No_]=N'" + AccessData.IsDBNULL(JoinItemNo, '') + "'"
    //                 // ",[Blanket Order No_]=N'" + AccessData.IsDBNULL(BlanketOrderNo, '') + "'"
    //                 // ",[Technical Standards]=N'" + AccessData.IsDBNULL(TechnicalStandards, '') + "'"
    //                 // ",[Technical Docs]=N'" + AccessData.IsDBNULL(TechnicalDocs, '') + "'"
    //                 // ",[Description 2]=N'" + AccessData.IsDBNULL(Description2, '') + "'"
    //                 // ",[WorkShop Code]=N'" + AccessData.IsDBNULL(WorkShopCode, '') + "'"
    //                 // ",[Batch No_]=N'" + AccessData.IsDBNULL(BatchNo, '') + "'"
    //                 // ",[BOM No_]=N'" + AccessData.IsDBNULL(BOMNo, '') + "'"
    //                 // ",[Item Status]=" + AccessData.IsDBNULL(ItemStatus, 0)
    //                 // ",[Released Date]='" + moment(ReleasedDate).format('yyyy-MM-DD') + "'"
    //                 // ",[Stage Code]=N'" + AccessData.IsDBNULL(StageCode, '') + "'"
    //                 // ",[Working Step]=" + AccessData.IsDBNULL(WorkingStep, 0)
    //                 // ",[Technical Standards 2]=N'" + AccessData.IsDBNULL(TechnicalStandards2, '') + "'"
    //                 // ",[Technical Docs 2]=N'" + AccessData.IsDBNULL(TechnicalDocs2, '') + "'"
    //                 // ",[End Working Step]=" + AccessData.IsDBNULL(EndWorkingStep, 0)
    //                 // ",[Des 1]=N'" + AccessData.IsDBNULL(Des1, '') + "'"
    //                 // ",[Des 2]=N'" + AccessData.IsDBNULL(Des2, '') + "'"
    //                 // ",[Des 3]=N'" + AccessData.IsDBNULL(Des3, '') + "'"

    //         let pC = await AccessData.SetDatabase(idsql, idsql, sql);
    //         if (pC.value[0].toString() === "success") {
    //             await GetListDef(PageF);
    //             OpenNotic(0, "Success", "Bạn đã cập nhật " + AccessData.IsDBNULL(itemSelect.ItemNo, '')+" " +AccessData.IsDBNULL(itemSelect.ItemName, '') + " thành công!!!\r\n", 's', null);            
    //         } else {
    //             console.log(pC.value[0].toString());
    //             OpenNotic(0, "Error", "Lỗi không thể cập nhật dữ liệu??? " + pC.value[0].toString(), 'e', null);
    //         }            
    //     }
    //     setLoading(false);
    // }
    // const Delete = async (item) => { 
    //     setLoading(true);       
    //     // let check = 0;
    //     // let error = '';
    //     // let rid = 0;
    //     // let eno = "";
    //     // let ename = "";        
    //     // if(!item){
    //     //     check = 1;
    //     //     error += "Chưa chọn nhân sự để xóa!!!.\r\n";
    //     // }
    //     // else{
    //     //     rid = AccessData.IsDBNULL(item.RowID,0); 
    //     //     eno = AccessData.IsDBNULL(item.EmployeeNo,''); 
    //     //     ename = AccessData.IsDBNULL(item.EmployeeName,'');
    //     // }
    //     // if (parseInt(item.Position) === 5) {
    //     //     check = 1;
    //     //     error += "Không thể xóa nhân sự vị trí số 5, chỉ được điều chỉnh.\r\n";
    //     // }
    //     // if (parseInt(Status) === 5 || parseInt(Status) === 100 || parseInt(Status) === 404) {
    //     //     check = 1;
    //     //     error += "Trạng thái công việc đã hoàn thành không thể xóa!!!.\r\n";
    //     // }       
    //     // if(check>0){
    //     //     OpenNotic(0,"Lỗi",error,'e',null);
    //     // }else{
    //     //     let sql = "";
    //     //     sql += await AccessData.GetListColumnTableDatabaseDelete(idsql,pwsql,"WorkingLine"," [DocumentNo]=N'"+AccessData.IsDBNULL(item.DocumentNo,'')+"' AND [RowID]="+rid + ";"); 
    //     //     let pC = await AccessData.SetDatabase(idsql, idsql, sql);
    //     //     if (pC.value[0].toString() === "success") {
    //     //         CloseModal();
    //     //         OpenNotic(0, "Success", "Bạn đã xóa nhân sự [#" + eno + "] " + ename + " thành công!!!\r\n", 's', null);
    //     //         await GetListDef(PageF);
    //     //     } else {
    //     //         console.log(pC.value[0].toString());
    //     //         OpenNotic(0, "Error", "Lỗi không thể xóa??? " + pC.value[0].toString(), 'e', null);
    //     //     }             
    //     // }
    //     setLoading(false);
    // }
    
    const RollBackMainPage = async () =>{
        //await GetListDef(PageF);
    }
    // const OpenModalAdd = async () =>{
    //     OpenModal(1,"Thêm mới dữ liệu","",'',null);
    // }
    // const OpenModalEdit = async () =>{
    //     OpenModal(2, "Chỉnh sửa [#" + AccessData.IsDBNULL(itemSelect.ItemNo, '')+"] " +AccessData.IsDBNULL(itemSelect.ItemName, ''), "", '', itemSelect);
    // }
    // const OpenModalDelete = async () =>{
    //     OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.EmployeeNo, '') + " " + AccessData.IsDBNULL(itemSelect.EmployeeName, ''), 'w', null);
    // }


    const [vShowALL, setVShowALL] = useState(false);
    const ShowALL = async () =>{
        setVShowALL(!vShowALL);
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
                    <div className='flex w-full justify-between'>
                        <div className='flex flex-wrap'>
                            <Button type={5} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}}/>
                        </div>
                        {listDef && parseInt(listDef.length) > 0 ?
                            <div className='flex flex-wrap justify-end items-center'>
                                <Button type={0} {...props} item={null} hide={false} title={"ShowAll"} HandleButtonClick={ShowALL} params={{ bgstyle1: "border border-black rounded-sm bg-transparent", wh: "w-7 h-7" }}
                                    icon={vShowALL === true ? (<BsFullscreenExit size={18} className="text-black font-bold" />) : (<BsArrowsFullscreen size={18} className="text-black font-bold" />)} />
                            </div>
                            : <></>}
                        <div className='flex flex-wrap'>
                            {/* <div className='divSearchH'>
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e) => { searchListDef(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                            </div> */}
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            {/* <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                                <TfiFilter size={16} color='#000' />
                            </div> */}
                        </div>
                    </div>
                    <div className={`w-screen overflow-auto my-1 ${vShowALL===true?`${AccessData.TableHO}`:"h-[200px]"}`}>                        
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
                                Title: ['Mã','Tên, quy cách','Công đoạn','ĐVT','Số lượng','Slg dự cấp VT','Slg đã cấp VT','Slg dự lĩnh','Slg thực lĩnh','% hao hụt','Slg đã tiêu hao','Slg còn lại','Mã kho','Mã BOM','BOM version'],
                                Column: ['ItemNo','ItemName','ItemGroup7','UOMName','Quantity','QtytoTransfer','TransferedQuantity','QtyShip','QuantityShiped','ScrapPer','ConsumedQuantity','RemainingQuantity','LocationCode','ProductionBOMNo','BOMVersionCode'],
                                ColumnType: ['','','','','n|2','n|2','n|2','n|2','n|2','n|2','n|2','n|2','','',''],
                                ColumnClass: ['','','','','','','','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','','','','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Status','Status','Status','Status','Status','Status','Status','Status','Status','Status','Status',`>${props.headerOpen?props.headerOpen:"1"}`],
                                Logic: ['=','=','=','=','=','=','=','=','=','=','=','!='],
                                ValueLogic: [2,3,4,5,6,7,8,9,104,404,100,0],
                                Style: ['trSt2','trSt2','trSt100','trSt2','trSt2','trSt2','trSt2','trSt2','trDeleted','trDeleted','trSt100','trSt100']
                            }}
                        />
                    </div>
                    <div className="flex flex-wrap w-full items-center">
                        <div className='flex ml-auto'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                    </div>
                </div>
                <>
                {/* {showModal === true && loading === false ? (
                <>
                    <div className="modal py-2" id="md1">
                        <div className="modaldiv2">
                            {ReturnModal()}
                        </div>
                    </div>
                    <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
                ) : (null)}
                {showNotic === true && loading === false ? (
                    <>
                        <div className="modal" id="md2">
                            <div className="modaldiv2">
                                {ReturnNotic()}
                            </div>
                        </div>
                        <div className="opacity-80 fixed inset-0 z-40 bg-black"></div>
                    </>
                ) : (null)} */}</>
                {loading === true ? (
                                       <Loading />

                ) : (null)}
            </div>
        ) : (<></>)
    )
}
