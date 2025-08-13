import React, { useState, useEffect } from "react";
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
//import {BsArrowClockwise, BsSearch} from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsInfo } from "react-icons/bs";
//import {RiEdit2Line} from "react-icons/ri";
// import { FaPlus } from "react-icons/fa";
//import { IoMdCheckbox } from "react-icons/io";//IoIosTrash,
//import moment from "moment";
import Pagination from "../../../Views/Pagination/Pagination";
// import { BsFillFlagFill } from "react-icons/bs";
// import AccessData from "../../../AccessData/AccessData";
// import { useNavigate} from "react-router-dom";
// import { debounce } from "lodash";
// import Loading2 from '../../../Assets/Loading2.gif';
import { Loading } from "../../../Common";
import InputSearchList from "../../../Views/RowInput/InputSearchList";
import { TableAutomatic } from "../../../Common/TableAutomatic";
// import { debounce } from "lodash";
// import RowInput from "../../../Views/RowInput/RowInput";
// import Button from "../../../Views/Button/Button";

export default function IVShowBufferItemQuantity(props) {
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
    //const [header, setHeader] = useState(props.header);
    const [headerUOMName] = useState(() => {
        if (props.params.UOMName) {
            return AccessData.IsDBNULL(props.params.UOMName, "");
        } else {
            return "";
        }
    });
    // const [headerQtyperUnitofMeasure] = useState(() => {
    //     if (props.params.QtyperUnitofMeasure) {
    //         return AccessData.IsDBNULL(props.params.QtyperUnitofMeasure, 1);
    //     } else {
    //         return 1;
    //     }
    // });
    //const [Doctype, setDoctype] = useState(props.Doctype);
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
    //                     {/* {parseInt(RowID) > 0 && typeModal === 2 ? (
    //                         <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                             type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
    //                             Cập nhật
    //                         </button>
    //                     ) : (null)} 
    //                     {parseInt(RowID) < 1 && typeModal === 1 ? (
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
    //const [sumC, setSumC] = useState(null);
    const GetListDef = async (p) =>{
        setLoading(true);
        setListDef([]);
        setListDefFilter([]);
        //setTextSearch('');
        let dt = AccessData.IsDBNULL(props.Doctype,0);
        //let rid = AccessData.IsDBNULL(header.RowID,0);
        let ItemNo="";
        let LocationCode="";
        let LotNo="";
        let VariantCode="";
        let ResponsibilityCenter="";
        let SourceCode="";
        if(props.params.ItemNo){
            ItemNo=AccessData.IsDBNULL(props.params.ItemNo,"");
        }
        if(props.params.ResponsibilityCenter){
            ResponsibilityCenter=AccessData.IsDBNULL(props.params.ResponsibilityCenter,"");
        }
        if(props.params.SourceCode){
            SourceCode=AccessData.IsDBNULL(props.params.SourceCode,"");
        }
        if(props.params.LocationCode){
            LocationCode=AccessData.IsDBNULL(props.params.LocationCode,"");
        }
        if(props.params.LotNo){
            LotNo=AccessData.IsDBNULL(props.params.LotNo,"");
        }
        if(props.params.VariantCode){
            VariantCode=AccessData.IsDBNULL(props.params.VariantCode,"");
        }

        let typegroupby = ",.[Location Code],.[Source Code],.[Responsibility Center],.[Document No_],.[DocumentType]";
        let sqlBuff = await AccessData.ReturnSQLTableQuantityInOrder(idsql,pwsql,1,typegroupby,"",ItemNo,LocationCode,ResponsibilityCenter,SourceCode,LotNo,VariantCode,"RemoveVE",0,dt,"",0);//Không loại trừ đơn hiện tại để Sum và group by
        let strSQL = `
            SELECT a.[Location Code] LocationCode,a.[Source Code] SourceCode,a.[Responsibility Center] ResponsibilityCenter,a.[Document No_] DocumentNo,a.[DocumentType],a.[ItemNo],a.[OrderQuantity],a.[Stock],i.[Name] ItemName,b.[Description] UOMName
            FROM (
                    ${sqlBuff}
            ) a LEFT JOIN [Item] i ON a.[ItemNo]=i.[No_]
            LEFT JOIN (
                SELECT u.[Item No_],u.[Code],m.[Description] FROM [Item Unit of Measure] u LEFT JOIN [Unit of Measure] m ON u.[Code]=m.[Code] WHERE u.[Qty_ per Unit of Measure]=1
            ) b ON a.[ItemNo]=b.[Item No_]
        `;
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
                // let res = ({ Sum1: [],UOMName:[] }); 
                // let s1 = 0;
                let UOM = "";
                let qtyUOM = 1;
                if (props.params.UOMName && AccessData.IsDBNULL(props.params.UOMName,"")!== "") {
                    if (props.params.QtyperUnitofMeasure && AccessData.IsDBNULL(props.params.QtyperUnitofMeasure,0) !== 0) {
                        qtyUOM = AccessData.IsDBNULL(props.params.QtyperUnitofMeasure,0);
                        UOM = AccessData.IsDBNULL(props.params.UOMName,"");
                    }
                }
                // for (let i = 0; i < list.length; i++) {
                //     let item = list[i];
                //     if(i===0 && UOM ===""){
                //         UOM = AccessData.IsDBNULL(item.UOMName, '');
                //     }
                //     s1 += parseInt(AccessData.IsDBNULL(item.OrderQuantity, 0));
                // }
                // if (s1 !== 0) { res.Sum1.push(AccessData.FormatCurrency(parseFloat(s1/qtyUOM), 2, ',')); }else{ res.Sum1.push(''); } 
                // res.UOMName.push(UOM); 
                // setSumC(res);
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
    
const ListDocType = [{value:1,label:"Phiếu xuất kho bán hàng"},{value:3,label:"Phiếu điều chỉnh giảm"},{value:4,label:"Phiếu cấp vật tư sản xuất"},
        {value:111,label:"Đơn hàng bán"},{value:50,label:"Đơn dự trù hàng"},{value:51,label:"Đơn dự trù hàng trả lại"},
        {value:52,label:"Đơn ĐNB chờ xuất kho"},{value:53,label:"PXK đơn hàng mua trả lại"},{value:54,label:"Đơn hàng mua trả lại"}];
    useEffect(() => {
        (async () => {
            await GetListDef(1);  
            //setHeader(props.header);        
            // let t = AccessData.CheckRolesUser(props.data.UserRoles, props.codemenu);
            // setMenuRoles(t[0]);
        })();
    }, []);

    return (
        type === 0 ? (
            <div className={`flex flex-wrap w-full py-1`}>
                <div className='flex flex-wrap w-full bg-[#fff] overflow-x-hidden py-1'>
                    <div className="flex flex-wrap w-full items-center">
                        <div className='flex ml-auto flex-row flex-wrap'>
                        <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                {/* <div className='divSearchH'>
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e) => { searchListDef(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                            </div> */}
                        </div>
                    </div>
                    <div className='h-[calc(100vh-200px)] w-full overflow-auto my-1 px-1'>
                        <TableAutomatic
                            List={listDef}
                            ListFilter={listDefFilter}
                            ClickRow={ClickRow}
                            RowSelect={itemSelect}
                            ColumnKey={"DocumentNo"}
                            SumColumn={true}
                            indexCol={true}
                            FixColumn={0}
                            ArrayColumn={{
                                Title: ['Loại','Số đơn hàng','Mã kho','Mã tồn kho','Tên, quy cách','ĐVT','Số lượng'],
                                Column: ['DocumentType','DocumentNo','LocationCode','ItemNo','ItemName','UOMName','OrderQuantity'],
                                ColumnType: ['','','','','','','n|2'],
                                ColumnClass: ['','','','','','','font-bold'],
                                ColumnFormat: ['','','','','','',''],
                                ReturnSumColumn: ['','','','','','','OrderQuantity'],
                                ColumnLookup: ['DocumentType'],
                                ListLookup: [ListDocType]
                            }}
                            ArrayStyleRow={{
                                Column: [''],
                                Logic: [''],
                                ValueLogic: [0],
                                Style: ['']
                            }}
                        />
                        
                    </div>
                    <div className="flex flex-wrap w-full items-center">
                        <div className='flex ml-auto flex-row flex-wrap'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                    </div>
                </div>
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
                {loading === true ? (
                    <Loading />
                ) : (null)}
            </div>
        ) : (<></>)
    )
}
