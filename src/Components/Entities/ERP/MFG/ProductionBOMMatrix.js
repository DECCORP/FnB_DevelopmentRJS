import { useState, useEffect } from "react";
import AccessData from '../../../../AccessData/AccessData';
// import logocmp from '../../Assets/Logo.png';
// import { TfiMenu } from "react-icons/tfi";
// import {MdOutlineCheckBox} from "react-icons/md";
// import { GrClose } from "react-icons/gr";
// import {TfiFilter} from "react-icons/tfi";
// import { FaPlus } from "react-icons/fa";
// import { MdOutlineLockReset } from "react-icons/md";
// import { MdKeyboardDoubleArrowUp } from "react-icons/md";
// import { MdKeyboardDoubleArrowDown } from "react-icons/md";
// import {BsArrowClockwise} from "react-icons/bs";//, BsSearch,BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsInfo } from "react-icons/bs";
//import {RiEdit2Line} from "react-icons/ri";
// import { FaPlus } from "react-icons/fa";
//import { IoIosTrash } from "react-icons/io";
// import moment from "moment";
import { BsArrowsFullscreen,BsFullscreenExit  } from "react-icons/bs";
import Pagination from "../../../Views/Pagination/Pagination";
// import { BsFillFlagFill } from "react-icons/bs";
// import AccessData from "../../../AccessData/AccessData";
// import { useNavigate} from "react-router-dom";
// import { debounce } from "lodash";
// import Loading2 from '../../../Assets/Loading2.gif';
//import { debounce } from "lodash";
//import RowInput from "../../../Views/RowInput/RowInput";
import Button from "../../../Views/Button/Button";
import { Loading } from "../../../Common";
import InputSearchList from "../../../Views/RowInput/InputSearchList";
import { TableAutomatic } from "../../../Common/TableAutomatic";

export default function ProductionBOMMatrix(props) {
    // const nagative = useNavigate(); 
    //const codemenu =  useState(props.codemenu);   
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    //const [userID] = useState(props.data.tb[0].UserID);
    //const [UserRoles] = useState(props.data.UserRoles);
    // const [MenuRoles, setMenuRoles] = useState([]);
    const [PageRecord] = useState(9999999999);//props.data.tb[0].PageRecord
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
    //     // if (type === 1) {  
    //     //     ResetValueColumn();
    //     // } else if (type === 2||type === 22) {
    //     //     if(item){              
    //     //         (async () => {
    //     //         })();
    //     //     }
    //     // }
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
    //                 {/* <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                  <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap px-1">
                        
    //                 </div>
    //                 <div className="footerModal">                        
    //                     {parseInt(No.length) > 0 && parseInt(RowID) < 1 && typeModal === 1 ? (
    //                         <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                             type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
    //                             Thêm mới
    //                         </button>
    //                     ) : (null)} 
    //                     {parseInt(No.length) > 0 && parseInt(RowID) > 0 && typeModal === 2 ? (
    //                         <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                             type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
    //                             Cập nhật
    //                         </button>
    //                     ) : (null)}
    //                 </div> */}
    //             </div>
    //         );
    //     }
    //     else if(typeModal===104){
    //         return(
    //             <div className="modaldiv3">
    //                 {/* <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                 <div className="bodyModal">
    //                     <p className="leading-relaxed text-wrap">
    //                         {contentModal}
    //                     </p>
    //                 </div>
    //                 <div className="footerModal">
    //                     <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={debounce(() => {Delete(itemSelect)},500)}>
    //                         Yes
    //                     </button>
    //                     <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={() => {CloseModal();ResetValueColumn();}}>
    //                         No
    //                     </button>
    //                 </div> */}
    //             </div>
    //         );
    //     }
    //     else if(typeModal===500){//Form filter
    //         return(
    //             <div className="modaldiv3">
    //                 {/* <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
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
    //                 </div> */}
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
    //                     <h3 className={`text-lg font-bold ${typeWNotic !== '' ? ("text-[#fff]") : (null)}`}>{titleNotic}</h3>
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
    //     //let now = moment(new Date()).format('yyyy-MM-DD');
        
        
    //     setItemSelect([]);
    // }
    const [loading, setLoading] = useState(false);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);    
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]); 
    const GetListDef = async (p) =>{
        setLoading(true);
        setListDef([]);
        setListDefFilter([]);
        //setTextSearch('');
        let strSQL = ` SELECT * FROM [ViewProductionBOMMatrix] a 
                WHERE a.[ProductionBOMNo]=N'${AccessData.IsDBNULL(header.No,"")}' AND a.[VersionCode] = ${AccessData.IsDBNULL(header.Version,0)}
                ORDER BY a.RowID;`;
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
    const [vShowALL, setVShowALL] = useState(false);
    const ShowALL = async () =>{
        setVShowALL(!vShowALL);
    }


    // const HandlerRowInputChange = (value,type,item) => {     
        

    // }
   
    // const AddNewRow = async () => { 
    //     setLoading(true);       
    //     let check = 0;
    //     let error = ''; 
    //     if(parseInt(ProductionBOMNo.length) < 1 || parseInt(VersionCode) < 1 ){
    //         check = 1;
    //         error += 'Chưa chọn mã hoặc phiên bản BOM\r\n';
    //     }       
    //     if(parseInt(header.Status) > 1){
    //         check = 1;
    //         error += 'Trạng thái dữ liệu không thể thêm vào???\r\n';
    //     }  
    //     if(parseInt(No.length) < 1 ){
    //         check = 1;
    //         error += 'Chưa chọn mã vật tư/tồn kho\r\n';
    //     }else{
    //         if(listDef){
    //             const dt = listDef.filter((item) => {return item.No===No});
    //             if(dt.length>0){
    //                 check = 1;
    //                 error += "Dữ liệu "+No+" đã tồn tại trong danh sách, không thể thêm tiếp.\r\n";
    //             }
    //         }
    //     }  
    //     if(parseInt(Description.length)>100){
    //         check = 1;
    //         error += "Ghi chú đã vượt quá 100 ký tự.\r\n";
    //     } 
    //     if(parseInt(UnitofMeasureCode.length) < 1 ){
    //         check = 1;
    //         error += 'Chưa chọn đơn vị tính\r\n';
    //     }
    //     if(parseInt(QtyPerUnitofMeasure) < 1 ){
    //         check = 1;
    //         error += 'Chưa chọn khai báo số lượng quy đổi đơn vị tính\r\n';
    //     }
    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{
    //         let sql = colI.value[0];
    //         sql = sql.replaceAll('_0Production BOM No_0_',AccessData.IsDBNULL(ProductionBOMNo,''));
    //         sql = sql.replaceAll('_0Version Code0_',AccessData.IsDBNULL(VersionCode,0));
    //         sql = sql.replaceAll('_0No_0_',AccessData.IsDBNULL(No,''));
    //         sql = sql.replaceAll('_0Description0_',AccessData.IsDBNULL(Description,''));
    //         sql = sql.replaceAll('_0Unit of Measure Code0_',AccessData.IsDBNULL(UnitofMeasureCode,''));
    //         sql = sql.replaceAll('_0Scrap %0_',AccessData.IsDBNULL(ScrapPer,0));
    //         sql = sql.replaceAll('_0Quantity0_',AccessData.IsDBNULL(Quantity,0));
    //         sql = sql.replaceAll('_0BOM No_0_',AccessData.IsDBNULL(BOMNo,''));
    //         sql = sql.replaceAll('_0Qty_ Per Unit of Measure0_',AccessData.IsDBNULL(QtyPerUnitofMeasure,0));
    //         sql = sql.replaceAll('_0Item BOM Version Code0_',AccessData.IsDBNULL(ItemBOMVersionCode,0));
    //         sql = sql.replaceAll('_0Login ID0_', AccessData.IsDBNULL(userID, ''));    
    //         sql = sql.replaceAll('_0Starting Date0_', moment(header.FromDate).format('yyyy-MM-DD'));
    //         sql = sql.replaceAll('_0Ending Date0_', moment(header.ToDate).format('yyyy-MM-DD'));

    //         // sql = sql.replaceAll('_0RowID0_', AccessData.IsDBNULL(RowID, 0));
    //         // sql = sql.replaceAll('_0Status0_', AccessData.IsDBNULL(Status, 0));
    //         // sql = sql.replaceAll('_0Type0_', AccessData.IsDBNULL(Type, 0));
    //         // sql = sql.replaceAll('_0Variant Code0_', AccessData.IsDBNULL(VariantCode, ''));
    //         // sql = sql.replaceAll('_0Position0_', AccessData.IsDBNULL(Position, ''));
    //         // sql = sql.replaceAll('_0Position 20_', AccessData.IsDBNULL(Position2, ''));
    //         // sql = sql.replaceAll('_0Position 30_', AccessData.IsDBNULL(Position3, ''));
    //         // sql = sql.replaceAll('_0Production Lead Time0_', AccessData.IsDBNULL(ProductionLeadTime, ''));
    //         // sql = sql.replaceAll('_0Routing Link Code0_', AccessData.IsDBNULL(RoutingLinkCode, ''));
    //         // sql = sql.replaceAll('_0Length0_', AccessData.IsDBNULL(Length, 0));
    //         // sql = sql.replaceAll('_0Width0_', AccessData.IsDBNULL(Width, 0));
    //         // sql = sql.replaceAll('_0Weight0_', AccessData.IsDBNULL(Weight, 0));
    //         // sql = sql.replaceAll('_0Depth0_', AccessData.IsDBNULL(Depth, 0));
    //         // sql = sql.replaceAll('_0Usage %0_', AccessData.IsDBNULL(UsagePer, 0));
    //         // sql = sql.replaceAll('_0Routing Version Code0_', AccessData.IsDBNULL(RoutingVersionCode, 0));
    //         // sql = sql.replaceAll('_0Capacity0_', AccessData.IsDBNULL(Capacity, 0));
    //         // sql = sql.replaceAll('_0Capacity Quantity0_', AccessData.IsDBNULL(CapacityQuantity, 0));
    //         // sql = sql.replaceAll('_0Document Type0_', AccessData.IsDBNULL(DocumentType, 0));
    //         // sql = sql.replaceAll('_0OfColor0_', AccessData.IsDBNULL(OfColor, ''));
    //         // sql = sql.replaceAll('_0Operation No_0_', AccessData.IsDBNULL(OperationNo, ''));
    //         // sql = sql.replaceAll('_0Routing No_0_', AccessData.IsDBNULL(RoutingNo, ''));
    //         // sql = sql.replaceAll('_0Temperature0_', AccessData.IsDBNULL(Temperature, 0));
    //         // sql = sql.replaceAll('_0Work Center0_', AccessData.IsDBNULL(WorkCenter, ''));
    //         // sql = sql.replaceAll('_0Classification0_', AccessData.IsDBNULL(Classification, 0));
    //         // sql = sql.replaceAll('_0Item Production BOM No_0_', AccessData.IsDBNULL(ItemProductionBOMNo, ''));
    //         // sql = sql.replaceAll('_0Product No_0_', AccessData.IsDBNULL(ProductNo, ''));
    //         // sql = sql.replaceAll('_0Norms Quantity0_', AccessData.IsDBNULL(NormsQuantity, 0));
    //         // sql = sql.replaceAll('_0Item Name0_', AccessData.IsDBNULL(ItemName, ''));
    //         // sql = sql.replaceAll('_0Quantity Scrap0_', AccessData.IsDBNULL(QuantityScrap, 0));
    //         // sql = sql.replaceAll('_0Stage Code0_', AccessData.IsDBNULL(StageCode, ''));
    //         // sql = sql.replaceAll('_0Quantity Grossweight0_', AccessData.IsDBNULL(QuantityGrossweight, 0));
    //         // sql = sql.replaceAll('_0No_ Backup0_', AccessData.IsDBNULL(NoBackup, ''));
    //         // sql = sql.replaceAll('_0Consumption Method0_', AccessData.IsDBNULL(ConsumptionMethod, 0));
    //         // sql = sql.replaceAll('_0Location Code0_', AccessData.IsDBNULL(LocationCode, ''));
    //         // sql = sql.replaceAll('_0Material Type0_', AccessData.IsDBNULL(MaterialType, ''));
    //         // sql = sql.replaceAll('_0Consump Amount per Product0_', AccessData.IsDBNULL(ConsumpAmountperProduct, 0));
    //         // sql = sql.replaceAll('_0Consump Amount per Second0_', AccessData.IsDBNULL(ConsumpAmountperSecond, 0));
    //         // sql = sql.replaceAll('_0Total Material Cost0_', AccessData.IsDBNULL(TotalMaterialCost, 0));
    //         // sql = sql.replaceAll('_0Total Material Amount0_', AccessData.IsDBNULL(TotalMaterialAmount, 0));
    //         // sql = sql.replaceAll('_0Total Material Quantity0_', AccessData.IsDBNULL(TotalMaterialQuantity, 0));
    //         // sql = sql.replaceAll('_0Last Date Modified0_', moment(LastDateModified).format('yyyy-MM-DD HH:mm'));
    //         // sql = sql.replaceAll('_0No_ 20_', AccessData.IsDBNULL(No2, ''));
    //         // sql = sql.replaceAll('_0Variant Code Item0_', AccessData.IsDBNULL(VariantCodeItem, ''));
    //         // sql = sql.replaceAll('_0Item No_0_', AccessData.IsDBNULL(ItemNo, ''));
    //         // sql = sql.replaceAll('_0Vendor Shipment No_0_', AccessData.IsDBNULL(VendorShipmentNo, ''));
    //         // sql = sql.replaceAll('_0Source Code0_', AccessData.IsDBNULL(SourceCode, ''));
    //         // sql = sql.replaceAll('_0Line No_0_', AccessData.IsDBNULL(LineNo, 0));

    //         let pC = await AccessData.SetDatabase(idsql, idsql, sql);
    //         if (pC.value[0].toString() === "success") {
    //             //OpenNotic(0, "Success", "Bạn đã thêm mới " + No + " thành công!!!\r\n", 's', null);
    //             ResetValueColumn();
    //             await GetListDef(PageF);
    //         } else {
    //             console.log(pC.value[0].toString());
    //             OpenNotic(0, "Error", "Lỗi không thể thêm mới??? " + pC.value[0].toString(), 'e', null);
    //         }            
    //     }
    //     setLoading(false);
    // }
    // const UpdateRow = async () => { 
    //     setLoading(true);       
    //     let check = 0;
    //     let error = '';
    //     if(parseInt(ProductionBOMNo.length) < 1 || parseInt(VersionCode) < 1 ){
    //         check = 1;
    //         error += 'Chưa chọn mã hoặc phiên bản BOM\r\n';
    //     }       
    //     if(parseInt(header.Status) > 1){
    //         check = 1;
    //         error += 'Trạng thái dữ liệu không thể cập nhật???\r\n';
    //     }  
    //     if(parseInt(No.length) < 1 ){
    //         check = 1;
    //         error += 'Chưa chọn mã vật tư/tồn kho\r\n';
    //     }else{
    //         if(listDef){
    //             const dt = listDef.filter((item) => {return item.No===No && item.RowID!==RowID});
    //             if(dt.length>0){
    //                 check = 1;
    //                 error += "Dữ liệu "+No+" đã tồn tại trong danh sách, không thể cập nhật.\r\n";
    //             }
    //         }
    //     }  
    //     if(parseInt(Description.length)>100){
    //         check = 1;
    //         error += "Ghi chú đã vượt quá 100 ký tự.\r\n";
    //     } 
    //     if(parseInt(UnitofMeasureCode.length) < 1 ){
    //         check = 1;
    //         error += 'Chưa chọn đơn vị tính\r\n';
    //     }
    //     if(parseInt(QtyPerUnitofMeasure) < 1 ){
    //         check = 1;
    //         error += 'Chưa chọn khai báo số lượng quy đổi đơn vị tính\r\n';
    //     }
    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{
    //         let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Production BOM Line",                
    //                 "[No_]=N'"+AccessData.IsDBNULL(No,'')+"'"+
    //                 ",[Description]=N'"+AccessData.IsDBNULL(Description,'')+"'"+
    //                 ",[Unit of Measure Code]=N'"+AccessData.IsDBNULL(UnitofMeasureCode,'')+"'"+
    //                 ",[Quantity]="+AccessData.IsDBNULL(Quantity,0)+
    //                 ",[Scrap %]="+AccessData.IsDBNULL(ScrapPer,0)+
    //                 ",[Item BOM Version Code]="+AccessData.IsDBNULL(ItemBOMVersionCode,0)+
    //                 ",[BOM No_]=N'"+AccessData.IsDBNULL(BOMNo,'')+"'"+
    //                 ",[Login ID]=N'"+AccessData.IsDBNULL(userID,'')+"'"+
    //                 ",[Last Date Modified]=GETDATE()"
    //                 // ",[RowID]="+AccessData.IsDBNULL(RowID,0)
    //                 // ",[Production BOM No_]=N'"+AccessData.IsDBNULL(ProductionBOMNo,'')+"'"
    //                 // ",[Version Code]="+AccessData.IsDBNULL(VersionCode,0)
    //                 // ",[Status]="+AccessData.IsDBNULL(Status,0)
    //                 // ",[Type]="+AccessData.IsDBNULL(Type,0)
    //                 // ",[Variant Code]=N'"+AccessData.IsDBNULL(VariantCode,'')+"'"
    //                 // ",[Position]=N'"+AccessData.IsDBNULL(Position,'')+"'"
    //                 // ",[Position 2]=N'"+AccessData.IsDBNULL(Position2,'')+"'"
    //                 // ",[Position 3]=N'"+AccessData.IsDBNULL(Position3,'')+"'"
    //                 // ",[Production Lead Time]=N'"+AccessData.IsDBNULL(ProductionLeadTime,'')+"'"
    //                 // ",[Routing Link Code]=N'"+AccessData.IsDBNULL(RoutingLinkCode,'')+"'"
    //                 // ",[Starting Date]='"+moment(StartingDate).format('yyyy-MM-DD HH:mm')+"'"
    //                 // ",[Ending Date]='"+moment(EndingDate).format('yyyy-MM-DD HH:mm')+"'"
    //                 // ",[Length]="+AccessData.IsDBNULL(Length,0)
    //                 // ",[Width]="+AccessData.IsDBNULL(Width,0)
    //                 // ",[Weight]="+AccessData.IsDBNULL(Weight,0)
    //                 // ",[Depth]="+AccessData.IsDBNULL(Depth,0)
    //                 // ",[Usage %]="+AccessData.IsDBNULL(UsagePer,0)
    //                 // ",[Routing Version Code]="+AccessData.IsDBNULL(RoutingVersionCode,0)
    //                 // ",[Capacity]="+AccessData.IsDBNULL(Capacity,0)
    //                 // ",[Capacity Quantity]="+AccessData.IsDBNULL(CapacityQuantity,0)
    //                 // ",[Document Type]="+AccessData.IsDBNULL(DocumentType,0)
    //                 // ",[OfColor]=N'"+AccessData.IsDBNULL(OfColor,'')+"'"
    //                 // ",[Operation No_]=N'"+AccessData.IsDBNULL(OperationNo,'')+"'"
    //                 // ",[Qty_ Per Unit of Measure]="+AccessData.IsDBNULL(QtyPerUnitofMeasure,0)
    //                 // ",[Routing No_]=N'"+AccessData.IsDBNULL(RoutingNo,'')+"'"
    //                 // ",[Temperature]="+AccessData.IsDBNULL(Temperature,0)
    //                 // ",[Work Center]=N'"+AccessData.IsDBNULL(WorkCenter,'')+"'"
    //                 // ",[Classification]="+AccessData.IsDBNULL(Classification,0)
    //                 // ",[Item Production BOM No_]=N'"+AccessData.IsDBNULL(ItemProductionBOMNo,'')+"'"
    //                 // ",[Product No_]=N'"+AccessData.IsDBNULL(ProductNo,'')+"'"
    //                 // ",[Norms Quantity]="+AccessData.IsDBNULL(NormsQuantity,0)
    //                 // ",[Item Name]=N'"+AccessData.IsDBNULL(ItemName,'')+"'"
    //                 // ",[Quantity Scrap]="+AccessData.IsDBNULL(QuantityScrap,0)
    //                 // ",[Stage Code]=N'"+AccessData.IsDBNULL(StageCode,'')+"'"
    //                 // ",[Quantity Grossweight]="+AccessData.IsDBNULL(QuantityGrossweight,0)
    //                 // ",[No_ Backup]=N'"+AccessData.IsDBNULL(NoBackup,'')+"'"
    //                 // ",[Consumption Method]="+AccessData.IsDBNULL(ConsumptionMethod,0)
    //                 // ",[Location Code]=N'"+AccessData.IsDBNULL(LocationCode,'')+"'"
    //                 // ",[Material Type]=N'"+AccessData.IsDBNULL(MaterialType,'')+"'"
    //                 // ",[Consump Amount per Product]="+AccessData.IsDBNULL(ConsumpAmountperProduct,0)
    //                 // ",[Consump Amount per Second]="+AccessData.IsDBNULL(ConsumpAmountperSecond,0)
    //                 // ",[Total Material Cost]="+AccessData.IsDBNULL(TotalMaterialCost,0)
    //                 // ",[Total Material Amount]="+AccessData.IsDBNULL(TotalMaterialAmount,0)
    //                 // ",[Total Material Quantity]="+AccessData.IsDBNULL(TotalMaterialQuantity,0)
    //                 // ",[No_ 2]=N'"+AccessData.IsDBNULL(No2,'')+"'"
    //                 // ",[Variant Code Item]=N'"+AccessData.IsDBNULL(VariantCodeItem,'')+"'"
    //                 // ",[Item No_]=N'"+AccessData.IsDBNULL(ItemNo,'')+"'"
    //                 // ",[Vendor Shipment No_]=N'"+AccessData.IsDBNULL(VendorShipmentNo,'')+"'"
    //                 // ",[Source Code]=N'"+AccessData.IsDBNULL(SourceCode,'')+"'"
    //                 // ",[Line No_]="+AccessData.IsDBNULL(LineNo,0)
    //             ," [RowID]=" + RowID);
            
    //         let pC = await AccessData.SetDatabase(idsql, idsql, sql);
    //         if (pC.value[0].toString() === "success") {
    //             await GetListDef(PageF);
    //             //OpenNotic(0, "Success", "Bạn đã cập nhật " + AccessData.IsDBNULL(itemSelect.ItemNo, '')+" " +AccessData.IsDBNULL(itemSelect.ItemName, '') + " thành công!!!\r\n", 's', null);            
    //             CloseModal();
    //             ResetValueColumn();
    //         } else {
    //             console.log(pC.value[0].toString());
    //             OpenNotic(0, "Error", "Lỗi không thể cập nhật dữ liệu??? " + pC.value[0].toString(), 'e', null);
    //         }            
    //     }
    //     setLoading(false);
    // }
    // const Delete = async (item) => { 
    //     setLoading(true);       
    //     let check = 0;
    //     let error = '';
    //     let rid = 0;
    //     // let eno = "";
    //     // let ename = "";  
    //     if(parseInt(header.Status)>1){
    //         check = 1;
    //         error += "Trạng thái dữ liệu không thể xóa.\r\n";
    //     } 
    //     if(parseInt(item.RowID)<1){
    //         check = 1;
    //         error += "Chưa chọn dữ liệu để xóa.\r\n";
    //     }       
    //     if(!item){
    //         check = 1;
    //         error += "Chưa chọn dữ liệu để xóa!!!.\r\n";
    //     }
    //     else{
    //         rid = AccessData.IsDBNULL(item.RowID,0); 
    //         // eno = AccessData.IsDBNULL(item.No,''); 
    //         // ename = AccessData.IsDBNULL(item.ItemName,'');
    //     }     
    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{
    //         let sql = "";
    //         sql += await AccessData.GetListColumnTableDatabaseDelete(idsql,pwsql,"Production BOM Line"," [RowID]="+rid + ";"); 
    //         let pC = await AccessData.SetDatabase(idsql, idsql, sql);
    //         if (pC.value[0].toString() === "success") {
    //             CloseModal();
    //             //OpenNotic(0, "Success", "Bạn đã xóa [#" + eno + "] " + ename + " thành công!!!\r\n", 's', null);
    //             await GetListDef(PageF);
    //         } else {
    //             console.log(pC.value[0].toString());
    //             OpenNotic(0, "Error", "Lỗi không thể xóa??? " + pC.value[0].toString(), 'e', null);
    //         }             
    //     }
    //     setLoading(false);
    // }
    
    const RollBackMainPage = async () =>{
        //await GetListDef(PageF);
    }
    useEffect(() => {
        (async () => {
            await GetListDef(1); 
            //await GetListItem(); 
            setHeader(props.header);        
            // let t = AccessData.CheckRolesUser(props.data.UserRoles, props.codemenu);
            // setMenuRoles(t[0]);
            // let strI = "[Production BOM No_],[Version Code],[No_],[Description],[Unit of Measure Code],[Quantity],[Scrap %],[Qty_ Per Unit of Measure],[Item BOM Version Code],[BOM No_],[Login ID],[Starting Date],[Ending Date]";
            // let I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "Production BOM Line", strI);
            // setColI(I);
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
                        <table className="table-auto w-full">
                            <thead className="sticky top-0">
                                <tr>                                    
                                    <th className='whitespace-nowrap'>{'Mã tồn kho'}</th>
                                    <th className='whitespace-nowrap'>{'Tên'}</th>
                                    <th className='whitespace-nowrap'>{'Mã BOM'}</th>
                                    <th className='whitespace-nowrap'>{'Version BOM'}</th>
                                    <th className='whitespace-nowrap'>{'Số lượng'}</th>
                                    <th className='whitespace-nowrap'>{'Tổng số lượng'}</th>
                                    <th className='whitespace-nowrap'>{'ĐVT'}</th>
                                    <th className='whitespace-nowrap'>{'% Hao hụt'}</th>
                                    <th className='whitespace-nowrap'>{'Hàm lượng'}</th>
                                    <th className='whitespace-nowrap'>{'Mã sản phẩm cha'}</th>
                                    <th className='whitespace-nowrap'>{'Level'}</th>
                                    <th className='whitespace-nowrap'>{'Indentation'}</th>
                                    <th className='whitespace-nowrap'>{'Ghi chú'}</th>
                                    {/* <th className='whitespace-nowrap'>{'Phiên bản'}</th> */}
                                    <th className='whitespace-nowrap'>{'Biến thể'}</th>

                                    <>
                                        {/* <th className='whitespace-nowrap'>{'RowID'}</th>
                                    <th className='whitespace-nowrap'>{'ProductionBOMNo'}</th>
                                    <th className='whitespace-nowrap'>{'Status'}</th>
                                    <th className='whitespace-nowrap'>{'Circular'}</th>
                                    <th className='whitespace-nowrap'>{'Description'}</th>
                                    <th className='whitespace-nowrap'>{'UnitofMeasureCode'}</th>
                                    <th className='whitespace-nowrap'>{'Position'}</th>
                                    <th className='whitespace-nowrap'>{'Position2'}</th>
                                    <th className='whitespace-nowrap'>{'Position3'}</th>
                                    <th className='whitespace-nowrap'>{'ProductionLeadTime'}</th>
                                    <th className='whitespace-nowrap'>{'RoutingLinkCode'}</th>
                                    <th className='whitespace-nowrap'>{'StartingDate'}</th>
                                    <th className='whitespace-nowrap'>{'EndingDate'}</th>
                                    <th className='whitespace-nowrap'>{'Length'}</th>
                                    <th className='whitespace-nowrap'>{'Width'}</th>
                                    <th className='whitespace-nowrap'>{'Weight'}</th>
                                    <th className='whitespace-nowrap'>{'Depth'}</th>
                                    <th className='whitespace-nowrap'>{'LineNo'}</th>
                                    <th className='whitespace-nowrap'>{'ParentLineNo'}</th>
                                    <th className='whitespace-nowrap'>{'ItemBOMVersionCode'}</th>
                                    <th className='whitespace-nowrap'>{'BatchQuantity'}</th>
                                    <th className='whitespace-nowrap'>{'LocationCode'}</th>
                                    <th className='whitespace-nowrap'>{'MaterialType'}</th>
                                    <th className='whitespace-nowrap'>{'LoginID'}</th>
                                    <th className='whitespace-nowrap'>{'LastDateModified'}</th>
                                    <th className='whitespace-nowrap'>{'ItemNo2'}</th>
                                    <th className='whitespace-nowrap'>{'ParentItemNo2'}</th>
                                    <th className='whitespace-nowrap'>{'OperationNo'}</th>
                                    <th className='whitespace-nowrap'>{'StageCode'}</th>
                                    <th className='whitespace-nowrap'>{'VariantCodeItem'}</th>
                                    <th className='whitespace-nowrap'>{'ProductNo'}</th>
                                    <th className='whitespace-nowrap'>{'SourceCode'}</th> */}
                                    </>
                                </tr>
                            </thead>
                            <tbody>
                                {listDefFilter.length > 0 && listDefFilter.map((item, i) => {
                                    let cs = "";                                    
                                    let st = parseInt(item.Status);
                                    let IBOMNO = AccessData.IsDBNULL(item.ItemProductionBOMNo, '');
                                    let IVBOMLINE = "";
                                    if(parseInt(item.VersionLine)>0){
                                        IVBOMLINE = item.VersionLine;
                                    }
                                    let Ind =AccessData.IsDBNULL(item.Indentation,0);
                                    if(Ind<=0){Ind=1;}
                                    let cntd = "pl-" + parseInt(Ind * 2);
                                    let cntdbold = "";
                                    if(AccessData.IsDBNULL(item.Level,0) > 0){
                                        cs +=  "bg-gray-100 text-orange-700 fill-orange-700 font-bold";
                                        cntdbold +=  " font-bold";
                                    }else{                                        
                                        if(st===404){cs += "bg-gray-400 fill-red-900 text-red-900";}
                                        else if(st===100){cs += "bg-[#c6ffd1] fill-blue-800 text-blue-800";}
                                        else{cs += "bg-[#feffe8] fill-blue-800 text-blue-800";}
                                    }
                                    if(itemSelect && item.RowID === itemSelect.RowID){cs = "trSelect";}
                                    return (
                                        <tr className={`${cs}`} key={i} onClick={() => { ClickRow(item) }}>   
                                            <td className={`colnowrap ${cntd + cntdbold}`}>{AccessData.IsDBNULL(item.ItemNo, '')}</td>
                                            <td className={`colnowrap ${cntd + cntdbold}`}>{AccessData.IsDBNULL(item.ItemName, '')}</td>
                                            <td className={`colnowrap ${cntdbold}`}>{IBOMNO}</td>
                                            <td className={`colnowrap ${cntdbold}`}>{IVBOMLINE}</td>
                                            <td className={`colnowrap text-right ${cntdbold}`}>{AccessData.FormatCurrency(item.Quantity, 2, ',')}</td>
                                            <td className={`colnowrap text-right ${cntdbold}`}>{AccessData.FormatCurrency(item.TotalQuantity, 2, ',')}</td>
                                            <td className={`colnowrap ${cntdbold}`}>{AccessData.IsDBNULL(item.UOMName, '')}</td>
                                            <td className={`colnowrap text-right ${cntdbold}`}>{AccessData.FormatCurrency(item.ScrapPer, 2, ',')}</td>
                                            <td className={`colnowrap text-right ${cntdbold}`}>{AccessData.FormatCurrency(item.UsagePer, 2, ',')}</td>
                                            <td className={`colnowrap ${cntdbold}`}>{AccessData.IsDBNULL(item.ParentItemNo, '')}</td>
                                            <td className={`colnowrap text-right ${cntdbold}`}>{AccessData.FormatCurrency(item.Level, 0, ',')}</td>
                                            <td className={`colnowrap text-right ${cntdbold}`}>{AccessData.FormatCurrency(item.Indentation, 0, ',')}</td>
                                            <td className={`colnowrap ${cntdbold}`}>{AccessData.IsDBNULL(item.Description, '')}</td>
                                            {/* <td className='colnowrap w-28 max-w-28 text-right'>{AccessData.FormatCurrency(item.VersionCode, 0, ',')}</td> */}
                                            <td className={`colnowrap ${cntdbold}`}>{AccessData.IsDBNULL(item.VariantCode, '')}</td>
                                            <>
                                            {/* <td className='colnowrap w-28 max-w-28 text-right'>{AccessData.FormatCurrency(item.RowID, 2, ',')}</td>
                                            <td className='colnowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.ProductionBOMNo, '')}</td>
                                            <td className='colnowrap w-28 max-w-28 text-right'>{AccessData.FormatCurrency(item.Circular, 2, ',')}</td>
                                            <td className='colnowrap w-28 max-w-28 text-right'>{AccessData.FormatCurrency(item.Status, 2, ',')}</td>
                                            <td className='colnowrap w-28 max-w-28'>{moment(item.StartingDate).format('DD/MM/yyyy HH:mm')}</td>
                                            <td className='colnowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.UnitofMeasureCode, '')}</td>
                                            <td className='colnowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.Position, '')}</td>
                                            <td className='colnowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.Position2, '')}</td>
                                            <td className='colnowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.Position3, '')}</td>
                                            <td className='colnowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.ProductionLeadTime, '')}</td>
                                            <td className='colnowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.RoutingLinkCode, '')}</td>
                                             <td className='colnowrap w-28 max-w-28'>{moment(item.EndingDate).format('DD/MM/yyyy HH:mm')}</td>
                                            <td className='colnowrap w-28 max-w-28 text-right'>{AccessData.FormatCurrency(item.Length, 2, ',')}</td>
                                            <td className='colnowrap w-28 max-w-28 text-right'>{AccessData.FormatCurrency(item.Width, 2, ',')}</td>
                                            <td className='colnowrap w-28 max-w-28 text-right'>{AccessData.FormatCurrency(item.Weight, 2, ',')}</td>
                                            <td className='colnowrap w-28 max-w-28 text-right'>{AccessData.FormatCurrency(item.Depth, 2, ',')}</td>
                                            <td className='colnowrap w-28 max-w-28 text-right'>{AccessData.FormatCurrency(item.LineNo, 2, ',')}</td>
                                            <td className='colnowrap w-28 max-w-28 text-right'>{AccessData.FormatCurrency(item.ParentLineNo, 2, ',')}</td>
                                            <td className='colnowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.ItemBOMVersionCode, '')}</td>
                                            <td className='colnowrap w-28 max-w-28 text-right'>{AccessData.FormatCurrency(item.BatchQuantity, 2, ',')}</td>
                                            <td className='colnowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.LocationCode, '')}</td>
                                            <td className='colnowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.MaterialType, '')}</td>
                                            <td className='colnowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.LoginID, '')}</td>
                                            <td className='colnowrap w-28 max-w-28'>{moment(item.LastDateModified).format('DD/MM/yyyy HH:mm')}</td>
                                            <td className='colnowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.ItemNo2, '')}</td>
                                            <td className='colnowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.ParentItemNo2, '')}</td>
                                            <td className='colnowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.OperationNo, '')}</td>
                                            <td className='colnowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.StageCode, '')}</td>
                                            <td className='colnowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.VariantCodeItem, '')}</td>
                                            <td className='colnowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.ProductNo, '')}</td>
                                            <td className='colnowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.SourceCode, '')}</td> */}
                                            </>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                    <div className="flex flex-row flex-wrap w-full items-center">                        
                        <div className='flex ml-auto'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                    </div>
                </div>
                <>
                {/* {showModal === true && showNotic === false && loading === false ? (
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
                ) : (null)} */}
                </>
                {loading === true ? (
                    <Loading />
                ) : (null)}
            </div>
        ) : (<></>)
    )
}
