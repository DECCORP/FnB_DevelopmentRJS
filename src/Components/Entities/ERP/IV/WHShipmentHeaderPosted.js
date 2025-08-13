import {useEffect, useState} from 'react';
import {BsSearch,BsInfo} from "react-icons/bs";
// import {FaPlus} from "react-icons/fa6";
// import {MdClose} from "react-icons/md";
// import {RiEdit2Line} from "react-icons/ri";
// import { IoPaperPlaneOutline } from "react-icons/io5";
import {TfiFilter} from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
// import { IoMdCheckbox  } from "react-icons/io";//IoIosTrash
// import { MdOutlineCheckBoxOutlineBlank } from "react-icons/md";
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
//import { debounce } from 'lodash';
// import Loading2 from '../../../Assets/Loading2.gif';
import Pagination from '../../../Views/Pagination/Pagination';
import Button from '../../../Views/Button/Button';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import RowInput from '../../../Views/RowInput/RowInput';
import TabContent from '../../../Views/TabContent/TabContent';
import WHShipmentLinePosted from './WHShipmentLinePosted';
import { Loading } from '../../../Common';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { TableAutomatic } from '../../../Common/TableAutomatic';


export default function WHShipmentHeaderPosted(props) {
   // const codemenu = props.codemenu; 
    const scrname = props.scrname;  
    // const [UserRoles] = useState(props.data.UserRoles);  
    // const [MenuRoles,setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    //const [userID] = useState(props.data.tb[0].UserID);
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
    const [srcOrder] = useState(props.data.tb[0].SourceCode);
    const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);
    // const [userRole] = useState(props.data.tb[0].UserID+ "|" + props.data.tb[0].Role);
    // const [Adminstrator] = useState(props.data.tb[0].Adminstrator);
    // const [sessionlog] = useState(props.data.tb[0].sessionlog);
    // const [SRT] = useState(props.data.tb[0].SystemRequestTime);
    // const [SRL] = useState(props.data.tb[0].SystemRequestLogin);
    // const [URLAPI] = useState(AccessData.getURLAPI());
    // const [locationOrder] = useState(props.data.tb[0].LocationCode);
    //const [employeeName] = useState(props.data.tb[0].EmployeeName);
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
        if (type !== "d") {
            setShowModal(true);
            setTypeModal(type);
            setTitleModal(title);
            setContentModal(content);
            setTypeWModal(typeW.toLowerCase());
        }
        if(type===1){
            ResetValueColumn();
            // (async () => {
            //     //await GetListStandardTask("");
            // })();
        }else if(type===2 || type===22 || type === "d"){
            if(item){
                // setRowID(AccessData.IsDBNULL(item.RowID,0));
                // setNo(AccessData.IsDBNULL(item.No,''));
                // // setJournalTemplateName(AccessData.IsDBNULL(item.JournalTemplateName,''));
                // // setName(AccessData.IsDBNULL(item.Name,''));
                // // setDescription(AccessData.IsDBNULL(item.Description,''));
                // //setPostingDescription(AccessData.IsDBNULL(item.PostingDescription,''));
                // setPostingDate(moment(item.PostingDate).format('yyyy-MM-DD'));
                // setDocumentDate(moment(item.DocumentDate).format('yyyy-MM-DD'));
                // setSourceCode(AccessData.IsDBNULL(item.SourceCode,''));
                // // setReasonCode(AccessData.IsDBNULL(item.ReasonCode,''));
                // // setNoSeries(AccessData.IsDBNULL(item.NoSeries,''));
                // // setPostingNoSeries(AccessData.IsDBNULL(item.PostingNoSeries,''));
                // // setJournalType(AccessData.IsDBNULL(item.JournalType,0));
                // setDocumentType(AccessData.IsDBNULL(item.DocumentType,0));
                // setLocationCode(AccessData.IsDBNULL(item.LocationCode,''));
                // //setSourceNo(AccessData.IsDBNULL(item.SourceNo,''));
                // setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter,''));
                // // setUserID(AccessData.IsDBNULL(item.UserID,''));
                // // setBlock(AccessData.IsDBNULL(item.Block,0));
                // // setZone(AccessData.IsDBNULL(item.Zone,''));
                // // setWIPLocationCode(AccessData.IsDBNULL(item.WIPLocationCode,''));
                // setOriginallyOrderedNo(AccessData.IsDBNULL(item.OriginallyOrderedNo,''));
                // //setProdOrderNo(AccessData.IsDBNULL(item.ProdOrderNo,''));
                // setStatus(AccessData.IsDBNULL(item.Status,0));
                // // setExternalDocumentNo(AccessData.IsDBNULL(item.ExternalDocumentNo,''));
                // // setCrossReferenceNo(AccessData.IsDBNULL(item.CrossReferenceNo,''));
                // // setDeptCode(AccessData.IsDBNULL(item.DeptCode,''));
                // // setBOMNo(AccessData.IsDBNULL(item.BOMNo,''));
                // // setProductNo(AccessData.IsDBNULL(item.ProductNo,''));
                // // setProductQuantity(AccessData.IsDBNULL(item.ProductQuantity,0));
                // // setWorkShopCode(AccessData.IsDBNULL(item.WorkShopCode,''));
                // // setPONo(AccessData.IsDBNULL(item.PONo,''));
                // // setDeleteDate(moment(item.DeleteDate).format('yyyy-MM-DD HH:mm'));
                // // setDeleteID(AccessData.IsDBNULL(item.DeleteID,''));
                // //setLoginID(AccessData.IsDBNULL(item.LoginID,''));
                // // setApproveID(AccessData.IsDBNULL(item.ApproveID,''));
                // // setLastDateModified(moment(item.LastDateModified).format('yyyy-MM-DD HH:mm'));
                // // setCreatedDate(moment(item.CreatedDate).format('yyyy-MM-DD HH:mm'));
                // // setDescription1(AccessData.IsDBNULL(item.Description1,''));
                // // setDescription2(AccessData.IsDBNULL(item.Description2,''));
                // // setDescription3(AccessData.IsDBNULL(item.Description3,''));
                // // setDescription4(AccessData.IsDBNULL(item.Description4,''));
                // // setDescription5(AccessData.IsDBNULL(item.Description5,''));           
                (async () => {
                    //await GetListStandardTask(AccessData.IsDBNULL(item.Code, ''));
                })();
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
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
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
        // else if(typeModal===1 || typeModal===2){
        //     //let bgro = "";
        //     //if(typeModal===2 || typeModal===22){bgro = "bg-gray-100 text-gray-500";}
        //     return(
        //         <div className="modaldiv3">
        //             <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
        //                 <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
        //                 <button className="btnCloseModal"
        //                     onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
        //                 </button>
        //             </div>
        //             <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap px-1">
                        

        //             </div>
        //             <div className="footerModal">
        //                 {/* {parseInt(RowID) > 0 &&  typeModal === 2 ? (
        //                     <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
        //                         type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
        //                         Cập nhật
        //                     </button>
        //                 ) : (null)}  */}
        //             </div>
        //         </div>
        //     );
        // } 
        // else if(typeModal===104){
        //     return(
        //         <div className="modaldiv3">
        //             <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
        //                 <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
        //                 <button className="btnCloseModal"
        //                     onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
        //                 </button>
        //             </div>
        //             <div className="bodyModal">
        //                 <p className="leading-relaxed text-wrap">
        //                     {contentModal}
        //                 </p>
        //             </div>
        //             <div className="footerModal">
        //                 <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
        //                     type="button" onClick={debounce(() => {Delete();CloseModal()},500)}>
        //                     Yes
        //                 </button>
        //                 <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
        //                     type="button" onClick={() => {CloseModal();ResetValueColumn();}}>
        //                     No
        //                 </button>
        //             </div>
        //         </div>
        //     );
        // }
        else if(typeModal===500){//Form filter
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal2 flex flexjustify-center items-center  max-w-2xl md:w-screen flex-wrap">
                        <RowInput valueinput={filter.ffFromDate} List={null} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 501, kind: "date", id: "FFRowInput501", mode: "",
                            title: "Từ ngày", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "border rounded-md", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={filter.ffToDate} List={null} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 502, kind: "date", id: "FFRowInput502", mode: "",
                            title: "Đến ngày", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "border rounded-md", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={filter.ffSourceCode} List={ListSourceCode} type={0} params={{
                            readOnly: true,require:"(*)", showSearch: true, allowClear: false, type: 503, kind: "select", id: "FFRowInput503", mode: "multiple",
                            title: "Chi nhánh", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={filter.ffRespon} List={ListRespon} type={0} params={{
                            readOnly: true,require:"(*)", showSearch: true, allowClear: false, type: 504, kind: "select", id: "FFRowInput504", mode: "multiple",
                            title: "TTPP", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={filter.ffLocation} List={ListLocation} type={0} params={{
                            readOnly: false,require:"(*)", showSearch: true, allowClear: false, type: 505, kind: "select", id: "FFRowInput505", mode: "",
                            title: "Kho", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        {/* <RowInput valueinput={ffSourceType} List={null} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 505, kind: "select", id: "FFRowInput505", mode: "",
                            title: "Loại đơn hàng", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ffStatus} List={DataStatus} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 506, kind: "select", id: "FFRowInput506", mode: "",
                            title: "Trạng thái", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} /> */}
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
    //                     <h3 className={`text-lg max-[700px]:text-sm font-bold ${typeWNotic !== '' ? ("text-[#fff]") : (null)}`}>{titleNotic}</h3>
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
    //const [listBlocked] = useState([{value:'',label:"Tất cả"},{value:"0",label:"Không khóa"},{value:'1',label:"Đã khóa"}]);    
    //const [ffStatus, setFFStatus] = useState('');
    // const [ffSourceType, setFFSourceType] = useState('');
    // const [ffLocation, setFFLocation] = useState(props.data.tb[0].LocationCode);
    // const [ffSourceCode, setFFSourceCode] = useState(props.data.tb[0].SourceCode);
    // const [ffRespon, setFFRespon] = useState(props.data.tb[0].ResponsibilityCenter);
    // const [ffFromDate, setffFromDate] = useState(moment(new Date()).format('yyyy-MM-01'));
    // const [ffToDate, setffToDate] = useState(moment().endOf('month').format('yyyy-MM-DD'));
    const [filter, setFilter] = useState({
        ffLocation: "",
        ffSourceCode: srcOrder,
        ffRespon: resOrder,
        ffFromDate: moment(new Date()).format('yyyy-MM-01'),
        ffToDate: moment().endOf('month').format('yyyy-MM-DD'),
    });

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
        if (Tabview === "g") {
            // setRowID(0);
            // setNo('');
            // // setJournalTemplateName('');
            // // setName('');
            // setDescription('');
            // //setPostingDescription('');
            // setPostingDate(moment(new Date()).format('yyyy-MM-DD'));
            // setDocumentDate(moment(new Date()).format('yyyy-MM-DD'));
            // setSourceCode('');
            // // setReasonCode('');
            // // setNoSeries('');
            // // setPostingNoSeries('');
            // // setJournalType(0);
            // setDocumentType(1);
            // setLocationCode('');
            // //setSourceNo('');
            // setResponsibilityCenter('');
            // // setUserID('');
            // // setBlock(0);
            // // setZone('');
            // // setWIPLocationCode('');
            // setOriginallyOrderedNo('');
            // //setProdOrderNo('');
            // setStatus(0);
            // // setExternalDocumentNo('');
            // // setCrossReferenceNo('');
            // // setDeptCode('');
            // // setBOMNo('');
            // // setProductNo('');
            // // setProductQuantity(0);
            // // setWorkShopCode('');
            // // setPONo('');
            // // setDeleteDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // // setDeleteID('');
            // //setLoginID('');
            // // setApproveID('');
            // // setLastDateModified(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // // setCreatedDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // // setDescription1('');
            // // setDescription2('');
            // // setDescription3('');
            // // setDescription4('');
            // // setDescription5('');

            

            setItemSelect(null);
        }
    }
    const GetListDef = async (p) =>{
        setLoading(true);
        //setTextSearch('');
        let strSQL = " ";
        strSQL = ` SELECT h.[RowID] RowID,h.[No_] No,h.[Journal Template Name] JournalTemplateName,h.[Name] Name,h.[Description] Description,h.[Posting Description] PostingDescription
            ,h.[Posting Date] PostingDate,h.[Document Date] DocumentDate,h.[Source Code] SourceCode,h.[Reason Code] ReasonCode,h.[No_ Series] NoSeries,h.[Posting No_ Series] PostingNoSeries
            ,h.[Journal Type] JournalType,h.[Document Type] DocumentType,h.[Location Code] LocationCode,h.[Source No] SourceNo,h.[Responsibility Center] ResponsibilityCenter
            ,h.[UserID] UserID,h.[Block] Block,h.[Zone] Zone,h.[WIP Location Code] WIPLocationCode,h.[Originally Ordered No_] OriginallyOrderedNo,h.[Prod_ Order No_] ProdOrderNo
            ,h.[Status] Status,h.[External Document No_] ExternalDocumentNo,h.[Cross-Reference No_] CrossReferenceNo,h.[Dept Code] DeptCode,h.[BOM No_] BOMNo,h.[Product No_] ProductNo
            ,h.[Product Quantity] ProductQuantity,h.[WorkShop Code] WorkShopCode,h.[PO No_] PONo,h.[Delete Date] DeleteDate,h.[Delete ID] DeleteID,h.[Login ID] LoginID,
            h.[Approve ID] ApproveID,h.[Last Date Modified] LastDateModified,h.[Created Date] CreatedDate,h.[Description 1] Description1,h.[Description 2] Description2,
            h.[Description 3] Description3,h.[Description 4] Description4,h.[Description 5] Description5,d.[Description] [StatusName],c.[Name] [CustName]
            FROM [Item Journal Header Posted] h WITH(NOLOCK) LEFT JOIN [Customer] c WITH(NOLOCK) ON h.[Source No] = c.[No_] 
            LEFT JOIN [DataIntLookup] d WITH(NOLOCK) ON h.[Status] = d.[Code] AND d.[YourReference] = 'Shipment' AND d.[Type] = 0 
            WHERE h.[Document Type] = 1 AND h.[Posting Date] BETWEEN '${moment(filter.ffFromDate).format("yyyy-MM-DD 0:0:0")}' AND '${moment(filter.ffToDate).format("yyyy-MM-DD 23:59:59")}'
            ${filter.ffSourceCode.toString().length > 0 ? AccessData.CheckRangeLike(" AND ", "h.[Source Code]", filter.ffSourceCode.toString(), 0) : ""}
            ${filter.ffRespon.toString().length > 0 ? AccessData.CheckRangeLike(" AND ", "h.[Responsibility Center]", filter.ffRespon.toString(), 0) : ""}
            ${AccessData.CheckRangeLike(" AND ", "h.[Location Code]", filter.ffLocation.toString(), 0)}
            ORDER BY h.[No_] `;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0]; 
            if(list){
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
    // const searchListDef2 = (text) => {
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
    // const UpdateRow = async () => { 
    //     setLoading(true);       
    //     let check = 0;
    //     let error = '';
    //     let n = AccessData.IsDBNULL(No,"");
    //     let rid  = AccessData.IsDBNULL(RowID,0);
    //     if(n === "" || rid < 1){
    //         check = 1;
    //         error += 'Bạn chưa chọn dữ liệu để cập nhật!!!\r\n';
    //     }    
    //     if(Status > 1){
    //         check = 1;
    //         error += 'Trạng thái dữ liệu không thể cập nhật???\r\n';
    //     }   
    //     if(parseInt(Description.length)>100){
    //         check = 1;
    //         error += "Ghi chú đã vượt quá 100 ký tự.\r\n";
    //     }          
    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{   
    //         // let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Planning WO Header",
    //         //     "[Starting Date]='"+moment(StartingDate).format('yyyy-MM-DD HH:mm')+"'"+",[Ending Date]='"+moment(EndingDate).format('yyyy-MM-DD HH:mm')+"'"+
    //         //     ",[Description]=N'"+AccessData.IsDBNULL(Description,'')+"'"
    //         //     ," [RowID]=" +rid +" AND [No_]=N'"+n+"'");  
    //         // let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
    //         // if (pC.value[0].toString() === "success") {
    //         //     ResetValueColumn();
    //         //     CloseModal();
    //         //     await ReloadDataSelected(n);
    //         // }else{
    //         //     console.log(pC.value[0].toString());
    //         //     OpenNotic(0,"Error", "Lỗi không thể cập nhật??? " + pC.value[0].toString(), 'e', null);
    //         // }
    //     }
    //     setLoading(false);
    // }
    // const Delete = async () => { 
    //     setLoading(true);       
    //     let check = 0;
    //     let error = '';
    //     let n = AccessData.IsDBNULL(itemSelect.No,"");
    //     let rid  = AccessData.IsDBNULL(itemSelect.RowID,0);
    //     if(!itemSelect || rid < 1){
    //         check = 1;
    //         error += 'Bạn chưa chọn dữ liệu xóa???\r\n';
    //     } 
    //     if(Status > 1){
    //         check = 1;
    //         error += 'Trạng thái dữ liệu không thể xóa???\r\n';
    //     }
    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{
    //         let sql = await AccessData.GetListColumnTableDatabaseDelete(idsql,pwsql,"Item Journal Header"," [RowID]=" +rid +" AND [No_]=N'"+n+"'");
    //         sql += await AccessData.GetListColumnTableDatabaseDelete(idsql,pwsql,"Item Journal Line","[Document No_] = N'" + n + "'");
    //         sql += await AccessData.GetListColumnTableDatabaseDelete(idsql,pwsql,"Item Journal Line Lot No_","[Document No_] = N'" + n + "'");
    //         let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
    //         if (pC.value[0].toString() === "success") {
    //             ResetValueColumn();
    //             CloseModal();
    //             OpenNotic(0,"Success", "Bạn đã xóa "+ n +" thành công!!!", 's', null);
    //             RollBackMainPage();
    //         }else{
    //             console.log(pC.value[0].toString());
    //             OpenNotic(0,"Error", "Lỗi không thể xóa??? " + pC.value[0].toString(), 'e', null);
    //         }
    //     }
    //     setLoading(false);
    // }
    // const ReloadDataSelected = async (docno) => {
    //     setLoading(true);
    //     setItemSelect(null);

    //     let strSQL = " ";
    //     strSQL = ` SELECT h.[RowID] RowID,h.[No_] No,h.[Journal Template Name] JournalTemplateName,h.[Name] Name,h.[Description] Description,h.[Posting Description] PostingDescription
    //         ,h.[Posting Date] PostingDate,h.[Document Date] DocumentDate,h.[Source Code] SourceCode,h.[Reason Code] ReasonCode,h.[No_ Series] NoSeries,h.[Posting No_ Series] PostingNoSeries
    //         ,h.[Journal Type] JournalType,h.[Document Type] DocumentType,h.[Location Code] LocationCode,h.[Source No] SourceNo,h.[Responsibility Center] ResponsibilityCenter
    //         ,h.[UserID] UserID,h.[Block] Block,h.[Zone] Zone,h.[WIP Location Code] WIPLocationCode,h.[Originally Ordered No_] OriginallyOrderedNo,h.[Prod_ Order No_] ProdOrderNo
    //         ,h.[Status] Status,h.[External Document No_] ExternalDocumentNo,h.[Cross-Reference No_] CrossReferenceNo,h.[Dept Code] DeptCode,h.[BOM No_] BOMNo,h.[Product No_] ProductNo
    //         ,h.[Product Quantity] ProductQuantity,h.[WorkShop Code] WorkShopCode,h.[PO No_] PONo,h.[Delete Date] DeleteDate,h.[Delete ID] DeleteID,h.[Login ID] LoginID,
    //         h.[Approve ID] ApproveID,h.[Last Date Modified] LastDateModified,h.[Created Date] CreatedDate,h.[Description 1] Description1,h.[Description 2] Description2,
    //         h.[Description 3] Description3,h.[Description 4] Description4,h.[Description 5] Description5,d.[Description] [StatusName]
    //         FROM [Item Journal Header] h WITH(NOLOCK) LEFT JOIN [Vendor] v WITH(NOLOCK) ON h.[Source No] = v.[No_] 
    //         LEFT JOIN [DataIntLookup] d WITH(NOLOCK) ON h.[Status] = d.[Code] AND d.[YourReference] = 'Shipment' AND d.[Type] = 0 
    //         WHERE h.[Document Type] = 1 AND  h.[No_] = N'${docno}'
    //         ORDER BY h.[No_] `;
    //     let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
    //     if(h){
    //         let list = h.value[0];
    //         if (list) {             
    //             let item = list[0]; 
    //             setItemSelect(item);
    //             setRowID(AccessData.IsDBNULL(item.RowID,0));
    //             setNo(AccessData.IsDBNULL(item.No,''));
    //             // setJournalTemplateName(AccessData.IsDBNULL(item.JournalTemplateName,''));
    //             // setName(AccessData.IsDBNULL(item.Name,''));
    //             // setDescription(AccessData.IsDBNULL(item.Description,''));
    //             //setPostingDescription(AccessData.IsDBNULL(item.PostingDescription,''));
    //             setPostingDate(moment(item.PostingDate).format('yyyy-MM-DD'));
    //             setDocumentDate(moment(item.DocumentDate).format('yyyy-MM-DD'));
    //             setSourceCode(AccessData.IsDBNULL(item.SourceCode,''));
    //             // setReasonCode(AccessData.IsDBNULL(item.ReasonCode,''));
    //             // setNoSeries(AccessData.IsDBNULL(item.NoSeries,''));
    //             // setPostingNoSeries(AccessData.IsDBNULL(item.PostingNoSeries,''));
    //             // setJournalType(AccessData.IsDBNULL(item.JournalType,0));
    //             setDocumentType(AccessData.IsDBNULL(item.DocumentType,0));
    //             setLocationCode(AccessData.IsDBNULL(item.LocationCode,''));
    //             //setSourceNo(AccessData.IsDBNULL(item.SourceNo,''));
    //             setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter,''));
    //             // setUserID(AccessData.IsDBNULL(item.UserID,''));
    //             // setBlock(AccessData.IsDBNULL(item.Block,0));
    //             // setZone(AccessData.IsDBNULL(item.Zone,''));
    //             // setWIPLocationCode(AccessData.IsDBNULL(item.WIPLocationCode,''));
    //             setOriginallyOrderedNo(AccessData.IsDBNULL(item.OriginallyOrderedNo,''));
    //             //setProdOrderNo(AccessData.IsDBNULL(item.ProdOrderNo,''));
    //             setStatus(AccessData.IsDBNULL(item.Status,0));
    //             // setExternalDocumentNo(AccessData.IsDBNULL(item.ExternalDocumentNo,''));
    //             // setCrossReferenceNo(AccessData.IsDBNULL(item.CrossReferenceNo,''));
    //             // setDeptCode(AccessData.IsDBNULL(item.DeptCode,''));
    //             // setBOMNo(AccessData.IsDBNULL(item.BOMNo,''));
    //             // setProductNo(AccessData.IsDBNULL(item.ProductNo,''));
    //             // setProductQuantity(AccessData.IsDBNULL(item.ProductQuantity,0));
    //             // setWorkShopCode(AccessData.IsDBNULL(item.WorkShopCode,''));
    //             // setPONo(AccessData.IsDBNULL(item.PONo,''));
    //             // setDeleteDate(moment(item.DeleteDate).format('yyyy-MM-DD HH:mm'));
    //             // setDeleteID(AccessData.IsDBNULL(item.DeleteID,''));
    //             //setLoginID(AccessData.IsDBNULL(item.LoginID,''));
    //             // setApproveID(AccessData.IsDBNULL(item.ApproveID,''));
    //             // setLastDateModified(moment(item.LastDateModified).format('yyyy-MM-DD HH:mm'));
    //             // setCreatedDate(moment(item.CreatedDate).format('yyyy-MM-DD HH:mm'));
    //             // setDescription1(AccessData.IsDBNULL(item.Description1,''));
    //             // setDescription2(AccessData.IsDBNULL(item.Description2,''));
    //             // setDescription3(AccessData.IsDBNULL(item.Description3,''));
    //             // setDescription4(AccessData.IsDBNULL(item.Description4,''));
    //             // setDescription5(AccessData.IsDBNULL(item.Description5,''));           

    //         }
    //     }
    //     setLoading(false);
    // }
    // const ReOpen = async () => { 
    //     setLoading(true);       
    //     let check = 0;
    //     let error = '';
    //     let n = AccessData.IsDBNULL(itemSelect.No,"");
    //     let rid  = AccessData.IsDBNULL(itemSelect.RowID,0);
    //     if(!itemSelect || rid < 1 || n === ""){
    //         check = 1;
    //         error += 'Bạn chưa chọn dữ liệu mở lại???\r\n';
    //     } 
    //     if(itemSelect.Status !== 2){
    //         check = 1;
    //         error += 'Trạng thái dữ liệu không thể mở lại???\r\n';
    //     }
    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{
    //         let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Item Journal Header","[Status]=1,[Approve ID]=N'" + userID + "' "," [RowID]=" +rid +" AND [No_]=N'"+n+"'");
    //         sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Item Journal Line","[Status]=1","[Document No_] = N'" + n + "'");
    //         sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Item Journal Line Lot No_","[Status]=1","[Document No_] = N'" + n + "'");
    //         let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
    //         if (pC.value[0].toString() === "success") {
    //             ResetValueColumn();
    //             OpenNotic(0,"Success", "Bạn đã mở lại "+ n +" thành công!!!", 's', null);
    //             await GetListDef(PageF);
    //             CloseModal();
    //             await ReloadDataSelected(n);
    //         }else{
    //             console.log(pC.value[0].toString());
    //             OpenNotic(0,"Error", "Lỗi không thể mở lại??? " + pC.value[0].toString(), 'e', null);
    //         }
    //     }
    //     setLoading(false);
    // }
    // const Approve = async () => { 
    //     setLoading(true);       
    //     let check = 0;
    //     let error = '';
    //     let n = AccessData.IsDBNULL(itemSelect.No,"");
    //     let rid  = AccessData.IsDBNULL(itemSelect.RowID,0);
    //     if(!itemSelect || rid < 1 || n === ""){
    //         check = 1;
    //         error += 'Bạn chưa chọn dữ liệu xác nhận???\r\n';
    //     } 
    //     if(itemSelect.Status > 1){
    //         check = 1;
    //         error += 'Trạng thái dữ liệu không thể xác nhận???\r\n';
    //     }
    //     if (check === 0) {
    //         let typegroupby = ",.[Location Code],.[Source Code],.[Responsibility Center],.[Lot No_],.[Variant Code]";
    //         let sqlBuff = await AccessData.ReturnSQLTableQuantityInOrder(idsql, pwsql, 1, typegroupby, "", "", "", "", "", "", "", "", 0, 0, "", 0);//Không loại trừ đơn hiện tại để Sum và group by
    //         let strSQL = `SELECT a.[Item No_] ItemNo,a.[Variant Code] VariantCode,
    //         a.[Location Code] LocationCode,a.[Quantity] Quantity,a.[Source Code] SourceCode,
    //         a.[Responsibility Center] ResponsibilityCenter,a.[Qty_ per Unit of Measure] QtyperUnitofMeasure,
    //         a.[Unit of Measure Code] UnitofMeasureCode,a.[Lot No_] LotNo,
    //         s.OrderQuantity,s.Stock StockQuantity,
    //         a.[RowID],i.[Name] [ItemName]
    //         FROM [Item Journal Line] a LEFT JOIN [Item] i ON a.[Item No_]=i.[No_]  
    //         LEFT JOIN (${sqlBuff}) s ON a.[Item No_]=s.[ItemNo] AND a.[Responsibility Center]=s.[Responsibility Center] AND a.[Source Code]=s.[Source Code] 
    //         AND a.[Location Code]=s.[Location Code] AND a.[Lot No_]=s.[Lot No_] AND a.[Variant Code] = s.[Variant Code]
    //         WHERE a.[Document No_] =N'${n}' AND a.[Document Type] = 1
    //         ORDER BY a.[RowID] `;
    //         //console.log(strSQL);
    //         let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    //         if (h) {
    //             let list = h.value[0];
    //             if (list) {
    //                 for (let i = 0; i < list.length; i++) {
    //                     let item = list[i];
    //                     let qtyper = AccessData.IsDBNULL(item.QtyperUnitofMeasure, 1);
    //                     let OQ = AccessData.IsDBNULL(item.OrderQuantity, 0) / qtyper;
    //                     let SQ = AccessData.IsDBNULL(item.StockQuantity, 0) / qtyper;
    //                     let ino = AccessData.IsDBNULL(item.ItemNo, '');
    //                     //let RQ = SQ - OQ;
    //                     if(SQ - OQ < 0){
    //                         error += "Hàng hóa "+ino+" không đủ số lượng tồn kho để xuất kho: "+AccessData.FormatCurrency(SQ - OQ,2,",") +"\r\n";
    //                         check = 1;
    //                     }
    //                 }
    //             }
    //         }
    //     }
    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{
    //         let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Item Journal Header","[Status]=2,[Approve ID]=N'" + userID + "' "," [RowID]=" +rid +" AND [No_]=N'"+n+"'");
    //         sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Item Journal Line","[Status]=2","[Document No_] = N'" + n + "'");
    //         sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Item Journal Line Lot No_","[Status]=2","[Document No_] = N'" + n + "'");
    //         let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
    //         if (pC.value[0].toString() === "success") {
    //             ResetValueColumn();
    //             OpenNotic(0,"Success", "Bạn đã xác nhận "+ n +" thành công!!!", 's', null);
    //             await GetListDef(PageF);
    //             CloseModal();
    //             await ReloadDataSelected(n);
    //         }else{
    //             console.log(pC.value[0].toString());
    //             OpenNotic(0,"Error", "Lỗi không thể xác nhận??? " + pC.value[0].toString(), 'e', null);
    //         }
    //     }
    //     setLoading(false);
    // }

    const ClickRow = async (item) =>{
        if(Tabview==="g"){
            if(itemSelect===item){
                setItemSelect([]);
            }else{
                setItemSelect(item);
            }
        }
    }

    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }

    const RollBackMainPage = async () =>{
        //await GetListDef(PageF);
        setTabview("g"); 
        ResetValueColumn();
        setItemSelect([]);
    }
    // const OpenModalAdd = async () =>{
    //     OpenModal(1,"Thêm mới dữ liệu","",'',null);
    // }
    // const OpenModalEdit = async () =>{
    //     OpenModal(2, "Chỉnh sửa dữ liệu [#" +  AccessData.IsDBNULL(itemSelect.No, '') +"]", "", '', itemSelect);
    // }
    // const OpenModalDelete = async () =>{
    //     OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n" + AccessData.IsDBNULL(itemSelect.No, '') , 'w', null);
    // }
    // const [RowID, setRowID] = useState(0);
    // const [No, setNo] = useState('');
    // // const [JournalTemplateName, setJournalTemplateName] = useState('');
    // // const [Name, setName] = useState('');
    // const [Description, setDescription] = useState('');
    // const [PostingDate, setPostingDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [DocumentDate, setDocumentDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [SourceCode, setSourceCode] = useState('');
    // const [DocumentType, setDocumentType] = useState(1);
    // const [LocationCode, setLocationCode] = useState('');
    // const [ResponsibilityCenter, setResponsibilityCenter] = useState('');
    // const [OriginallyOrderedNo, setOriginallyOrderedNo] = useState('');
    // const [Status, setStatus] = useState(0);
    // const [PostingDescription, setPostingDescription] = useState('');
    // const [ReasonCode, setReasonCode] = useState('');
    // const [NoSeries, setNoSeries] = useState('');
    // const [PostingNoSeries, setPostingNoSeries] = useState('');
    // const [JournalType, setJournalType] = useState(0);
    // const [SourceNo, setSourceNo] = useState('');
    // const [UserID, setUserID] = useState('');
    // const [Block, setBlock] = useState(0);
    // const [Zone, setZone] = useState('');
    // const [WIPLocationCode, setWIPLocationCode] = useState('');
    // const [ProdOrderNo, setProdOrderNo] = useState('');
    // const [ExternalDocumentNo, setExternalDocumentNo] = useState('');
    // const [CrossReferenceNo, setCrossReferenceNo] = useState('');
    // const [DeptCode, setDeptCode] = useState('');
    // const [BOMNo, setBOMNo] = useState('');
    // const [ProductNo, setProductNo] = useState('');
    // const [ProductQuantity, setProductQuantity] = useState(0);
    // const [WorkShopCode, setWorkShopCode] = useState('');
    // const [PONo, setPONo] = useState('');
    // const [DeleteDate, setDeleteDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [DeleteID, setDeleteID] = useState('');
    //const [LoginID, setLoginID] = useState('');
    // const [ApproveID, setApproveID] = useState('');
    // const [LastDateModified, setLastDateModified] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [CreatedDate, setCreatedDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [Description1, setDescription1] = useState('');
    // const [Description2, setDescription2] = useState('');
    // const [Description3, setDescription3] = useState('');
    // const [Description4, setDescription4] = useState('');
    // const [Description5, setDescription5] = useState('');
    // const IVTransactionPostingLotNoNotOrder = async () => { 
    //     setLoading(true);       
    //     let check = 0;
    //     let error = '';
    //     let n = AccessData.IsDBNULL(itemSelect.No,"");
    //     let rid  = AccessData.IsDBNULL(itemSelect.RowID,0);
    //     if(!itemSelect || rid < 1 || n === ""){
    //         check = 1;
    //         error += 'Bạn chưa chọn dữ liệu ghi sổ???\r\n';
    //     } 
    //     if(itemSelect.Status !== 2){
    //         check = 1;
    //         error += 'Trạng thái dữ liệu không thể ghi sổ???\r\n';
    //     }
    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{
    //         let pC = await AccessData.APIIVTransactionPostingLotNoNotOrder(idsql,pwsql,n,1,userID);
    //         if (pC.value[0].toString() === "success") {
    //             ResetValueColumn();
    //             OpenNotic(0,"Success", "Bạn đã ghi sổ "+ n +" thành công!!!", 's', null);
    //             await GetListDef(PageF);
    //             CloseModal();
    //             await ReloadDataSelected(n);
    //         }else{
    //             console.log(pC.value[0].toString());
    //             OpenNotic(0,"Error", "Lỗi không thể ghi sổ??? " + pC.value[0].toString(), 'e', null);
    //         }
    //     }
    //     setLoading(false);
    // }


    const HandlerRowInputChange = (value,type) => {
        if(type === 501){
            setFilter((pre) => ({
                ...pre,
                ffFromDate:moment(value).format('yyyy-MM-DD'),
            }));
        }else if(type === 502){
            setFilter((pre) => ({
                ...pre,
                ffToDate:moment(value).format('yyyy-MM-DD'),
            }));
        }else if(type === 503){
            setFilter((pre) => ({
                ...pre,
                ffSourceCode:AccessData.IsDBNULL(value,""),
            }));
        }else if(type === 504){
            setFilter((pre) => ({
                ...pre,
                ffRespon:AccessData.IsDBNULL(value,""),
            }));
        }        
        else if(type === 505){
            setFilter((pre) => ({
                ...pre,
                ffLocation:AccessData.IsDBNULL(value,""),
            }));
        }
       
    }

    
  
    
    const OpenInfoDetail = (item,type) => {
        ResetValueColumn();
        setItemSelect(item);
        setTabview(type);
    }
  

    const [ListSourceCode, setListSourceCode] = useState([]);
    const [ListRespon, setListRespon] = useState([]);
    const [ListLocation, setListLocation] = useState([]);
    
    // const [colPWH,setColPWH]=useState([]);
    // const [colPWL,setColPWL]=useState([]);

    //const [colI,setColI]=useState([]);

    useEffect(() => {   
        (async () => {
            await GetListDef(1);
            //await GetListDataInt();
            let OSc = "";
            if (props.data.tb[0].SourceCode.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].SourceCode.toString(), 0); }
            let h = await AccessData.GetListSourceCode(idsql, pwsql,OSc);
            if(h){
                let l = h.value[0];
                setListSourceCode(l);
            }
            OSc = "";
            if (props.data.tb[0].ResponsibilityCenter.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].ResponsibilityCenter.toString(), 0); }
            h =await AccessData.GetListResponsibilityCenter(idsql, pwsql,OSc);
            if(h){
                let l = h.value[0];
                setListRespon(l);
            }   
            OSc = "";         
            if (props.data.tb[0].LocationCode.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "r.Code", props.data.tb[0].LocationCode.toString(), 0); }
            h =await AccessData.GetListLocation(idsql, pwsql,OSc);
            if(h){
                let l = h.value[0];
                setListLocation(l);
            }
            // let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            // setMenuRoles(t[0]);
        })();
        // window.addEventListener('keydown', e => {
        //     // if (e.key === 'Escape') {
        //     //     setItemSelect([]);
        //     // }
        // });
    }, []);
    return(
        <div className="flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1">
            <div className='w-screen flex hover:underline hover:underline-offset-1'>
                <div className="w-full flex">
                    <HeaderPage type={props.Headertype?props.Headertype:0} scrname={scrname} handler={props.handler} Hide={props.HideHeaderPage?props.HideHeaderPage:0} />
                </div>
            </div>
            {Tabview === "g"  ? (
                <div className="flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1">
                    <div className="flex flex-wrap w-screen items-center">
                        <Button type={5} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}}/>
                        {itemSelect && parseInt(itemSelect.RowID) > 0 ? (
                            <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin'  onClick={() => { OpenInfoDetail(itemSelect,"d"); }}>
                                <BsInfo size={20} color='#fff'/>
                            </div>      
                        ) : (null)}
                        {/* {parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1 ? (
                            <Button type={0} {...props} item={null} hide={false} title={"Tạo kế lệnh sản xuất"} HandleButtonClick={OpenModalWO} params={{ bgstyle1: "bg-green-900 hover:bg-green-700", wh: "" }}
                                icon={<IoPaperPlaneOutline size={20} color='#fff' />} />
                        ) : (null)} */}
                        <div className='flex ml-auto'>
                            {/* <div className='divSearchH'>                            
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e)=>{searchListDef(e.target.value)}} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..."/>
                            </div> */}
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
                                Title: ['Số','Mã KH','Tên KH','Số đơn hàng','Ngày ghi sổ','Ngày chứng từ','Ghi chú','Mã kho','TTPP','Chi nhánh','LoginID','Trạng thái'],
                                Column: ['No','SourceNo','CustName','OriginallyOrderedNo','PostingDate','DocumentDate','Description','LocationCode','ResponsibilityCenter','SourceCode','UserID','StatusName'],
                                ColumnType: ['','','','','d','d','','','','','',''],
                                ColumnClass: ['','','','','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Status','Status','Status','Status','Status','Status','Status','Status','Status','Status','Status'],
                                Logic: ['=','=','=','=','=','=','=','=','=','=','='],
                                ValueLogic: [2,3,4,5,6,7,8,9,104,404,100],
                                Style: ['trSt2','trSt2','trSt2','trSt100','trSt2','trSt2','trSt2','trSt2','trDeleted','trDeleted','trSt100']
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
            {Tabview === "d" ? (
                <>
                    <div className='flex flex-wrap content-start bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                        <div className="flex flex-wrap w-screen items-center py-2">
                            <div className='flex w-full'>
                                <div className='flex flex-wrap w-1/12'>
                                    {/* <div className='divbutonH bg-[#fc0b03] hover:bg-[#c20600]' title='Đóng tab' onClick={() => { RollBackMainPage() }}>
                                        <MdClose size={16} color='#fff' />
                                    </div> */}
                                    <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}}/> 
                                </div>
                                {itemSelect ? (
                                    <div className='flex flex-wrap w-11/12 px-1 justify-end items-center'>
                                        {/* {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Chỉnh sửa"} HandleButtonClick={OpenModalEdit} params={{ bgstyle1: "hover:bg-yellow-100", titlestyle: "text-yellow-600 font-medium" }} />
                                        ) : (<></>)}
                                        {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"  Xóa  "} HandleButtonClick={OpenModalDelete} params={{ bgstyle1: "hover:bg-red-200", titlestyle: "text-red-500 font-medium" }} />
                                        ) : (<></>)}
                                        {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) === 2 ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Mở lại"} HandleButtonClick={ReOpen} params={{ bgstyle1: "hover:bg-gray-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)}
                                        {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Xác nhận"} HandleButtonClick={Approve} params={{ bgstyle1: "hover:bg-gray-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)}
                                        {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) === 2 ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Ghi sổ"} HandleButtonClick={IVTransactionPostingLotNoNotOrder} params={{ bgstyle1: "hover:bg-green-200", titlestyle: "text-green-800 font-medium" }} />
                                        ) : (<></>)} */}
                                        {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"  IN  "} HandleButtonClick={""} params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)}
                                    </div>
                                ) : (<></>)}
                            </div>
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"[#" + itemSelect.No + "] "+AccessData.IsDBNULL(itemSelect.SourceNo, '') +" "+AccessData.IsDBNULL(itemSelect.CustName, '') } params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "text-sm font-medium text-blue-800 max-[450px]:text-[11px] text-ellipsis whitespace-nowrap" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full px-1 max-[799px]:w-screen py-2 border border-t-0 border-blue-200">
                                            {/* <RowInput valueinput={AccessData.IsDBNULL(itemSelect.SourceNo, '') +" "+AccessData.IsDBNULL(itemSelect.CustName, '')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 22, kind: 'lable', id: 'RowI22', mode: '', 
                                                title: 'Khách hàng', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} /> */}
                                            <RowInput valueinput={itemSelect.OriginallyOrderedNo} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 22, kind: 'lable', id: 'RowI22', mode: '', 
                                                title: 'Số đơn hàng', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={moment(itemSelect.PostingDate).format('DD/MM/yyyy')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 7, kind: 'lable', id: 'RowI7', mode: '', 
                                                title: 'Ngày ghi sổ', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={moment(itemSelect.DocumentDate).format('DD/MM/yyyy')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 8, kind: 'lable', id: 'RowI8', mode: '', 
                                                title: 'Ngày chứng từ', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.Description} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 5, kind: 'textarea', id: 'RowI5', mode: '', 
                                                title: 'Ghi chú', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.LocationCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 15, kind: 'lable', id: 'RowI15', mode: '', 
                                                title: 'Mã kho', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.ResponsibilityCenter} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 17, kind: 'lable', id: 'RowI17', mode: '', 
                                                title: 'TTPP', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.SourceCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 9, kind: 'lable', id: 'RowI9', mode: '', 
                                                title: 'Chi nhánh', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.UserID} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 35, kind: 'lable', id: 'RowI35', mode: '', 
                                                title: 'User ID', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.StatusName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 2, kind: 'lable', id: 'RowI33', mode: '', 
                                                title: 'Trạng thái', bgstyle1: "div3 ", bgstyle2: "divtitle3", titlestyle: "", bgstyle3: "divinputstyle3 ", borderfull: '', 
                                                    inputstyle: `text-[13px] mb-1 md:mb-0 font-medium block pt-2 px-1 w-auto rounded-sm border-[#d6d6d6] border-b ${parseInt(itemSelect.Status) === 404 ? "BoxSt404" :
                                                    (parseInt(itemSelect.Status) === 100 ? "BoxSt100" : ((parseInt(itemSelect.Status) === 2 || parseInt(itemSelect.Status) === 3|| parseInt(itemSelect.Status) === 4|| parseInt(itemSelect.Status) === 5|| parseInt(itemSelect.Status) === 6|| parseInt(itemSelect.Status) === 7|| parseInt(itemSelect.Status) === 8|| parseInt(itemSelect.Status) === 9 ? "BoxSt2" : (parseInt(itemSelect.Status) === 104 ? "BoxSt404" : (parseInt(itemSelect.Status) === 105 ? "BoxSt105" : (""))))))}`}} />
                                            
                                            <>{/* <RowInput valueinput={itemSelect.RowID} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 1, kind: 'lable', id: 'RowI1', mode: '', title: 'RowID', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.No} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 2, kind: 'lable', id: 'RowI2', mode: '', title: 'No_', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.JournalTemplateName} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 3, kind: 'lable', id: 'RowI3', mode: '', title: 'Journal Template Name', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.Name} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 4, kind: 'lable', id: 'RowI4', mode: '', title: 'Name', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.PostingDescription} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 6, kind: 'lable', id: 'RowI6', mode: '', title: 'Posting Description', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.ReasonCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 10, kind: 'lable', id: 'RowI10', mode: '', title: 'Reason Code', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.NoSeries} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 11, kind: 'lable', id: 'RowI11', mode: '', title: 'No_ Series', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.PostingNoSeries} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 12, kind: 'lable', id: 'RowI12', mode: '', title: 'Posting No_ Series', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.JournalType} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 13, kind: 'lable', id: 'RowI13', mode: '', title: 'Journal Type', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.DocumentType} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 14, kind: 'lable', id: 'RowI14', mode: '', title: 'Document Type', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.SourceNo} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 16, kind: 'lable', id: 'RowI16', mode: '', title: 'Source No', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.UserID} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 18, kind: 'lable', id: 'RowI18', mode: '', title: 'UserID', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.Block} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 19, kind: 'lable', id: 'RowI19', mode: '', title: 'Block', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.Zone} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 20, kind: 'lable', id: 'RowI20', mode: '', title: 'Zone', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.WIPLocationCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 21, kind: 'lable', id: 'RowI21', mode: '', title: 'WIP Location Code', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.ProdOrderNo} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 23, kind: 'lable', id: 'RowI23', mode: '', title: 'Prod_ Order No_', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.Status} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 24, kind: 'lable', id: 'RowI24', mode: '', title: 'Status', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.ExternalDocumentNo} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 25, kind: 'lable', id: 'RowI25', mode: '', title: 'External Document No_', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.CrossReferenceNo} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 26, kind: 'lable', id: 'RowI26', mode: '', title: 'Cross-Reference No_', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.DeptCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 27, kind: 'lable', id: 'RowI27', mode: '', title: 'Dept Code', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.BOMNo} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 28, kind: 'lable', id: 'RowI28', mode: '', title: 'BOM No_', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.ProductNo} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 29, kind: 'lable', id: 'RowI29', mode: '', title: 'Product No_', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.ProductQuantity} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 30, kind: 'lable', id: 'RowI30', mode: '', title: 'Product Quantity', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.WorkShopCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 31, kind: 'lable', id: 'RowI31', mode: '', title: 'WorkShop Code', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.PONo} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 32, kind: 'lable', id: 'RowI32', mode: '', title: 'PO No_', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.DeleteDate} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 33, kind: 'lable', id: 'RowI33', mode: '', title: 'Delete Date', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.DeleteID} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 34, kind: 'lable', id: 'RowI34', mode: '', title: 'Delete ID', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.ApproveID} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 36, kind: 'lable', id: 'RowI36', mode: '', title: 'Approve ID', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.LastDateModified} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 37, kind: 'lable', id: 'RowI37', mode: '', title: 'Last Date Modified', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.CreatedDate} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 38, kind: 'lable', id: 'RowI38', mode: '', title: 'Created Date', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.Description1} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 39, kind: 'lable', id: 'RowI39', mode: '', title: 'Description 1', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.Description2} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 40, kind: 'lable', id: 'RowI40', mode: '', title: 'Description 2', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.Description3} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 41, kind: 'lable', id: 'RowI41', mode: '', title: 'Description 3', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.Description4} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 42, kind: 'lable', id: 'RowI42', mode: '', title: 'Description 4', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.Description5} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 43, kind: 'lable', id: 'RowI43', mode: '', title: 'Description 5', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} /> */}
                                            </>
                                        </div>
                                    }
                                />
                            ) : (<></>)}
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"Hàng hóa"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <WHShipmentLinePosted type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} />
                                        </div>
                                    }/>
                            ) : (<></>)}
                        </div>
                        
                    </div>
                </>
            ) : (null)} 
            {showModal === true && loading === false ? (
                <>
                    <div className="modal py-2" id="md1">
                        <div className="modaldiv2">
                            {ReturnModal()}
                        </div>
                    </div>
                    <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)}
            {/* {showNotic === true && loading === false ? (
                <>
                    <div className="modal" id="md2">
                        <div className="modaldiv2">
                            {ReturnNotic()}
                        </div>
                    </div>
                    <div className="classnotic opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)} */}
            {loading === true ? (
                <>
                    <Loading />
                </>
            ) : (null)}
        </div>
    );
}

