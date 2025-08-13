import React, {useEffect, useState} from 'react';
import {BsSearch,BsArrowClockwise,BsInfo} from "react-icons/bs";
import {FaPlus} from "react-icons/fa6";
// import {MdClose} from "react-icons/md";
// import {RiEdit2Line} from "react-icons/ri";
import {TfiFilter} from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
import { IoMdCheckbox  } from "react-icons/io";//IoIosTrash
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
// import Loading2 from '../../../Assets/Loading2.gif';
import Pagination from '../../../Views/Pagination/Pagination';
import Button from '../../../Views/Button/Button';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import RowInput from '../../../Views/RowInput/RowInput';
import TabContent from '../../../Views/TabContent/TabContent';
import ProductionBOMLine from './ProductionBOMLine';
import ProductionBOMMatrix from './ProductionBOMMatrix';
import { Loading } from '../../../Common';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { TableAutomatic } from '../../../Common/TableAutomatic';



export default function ProductionBOMHeader(props) {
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
    // const [Employee] = useState(props.data.tb[0].EmployeeNo);
    //const [srcOrder] = useState(props.data.tb[0].SourceCode);
    //const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);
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
                setRowID(AccessData.IsDBNULL(item.RowID, 0));
                setStatus(AccessData.IsDBNULL(item.Status, 0));
                setStatusName(AccessData.IsDBNULL(item.StatusName, 0));
                setNo(AccessData.IsDBNULL(item.No,''));
                setVersion(AccessData.IsDBNULL(item.Version, 0));
                setDescription(AccessData.IsDBNULL(item.Description, ''));
                setItemNo(AccessData.IsDBNULL(item.ItemNo, ''));
                setBlocked(AccessData.IsDBNULL(item.Blocked, 0));
                setBatchQuantity(AccessData.IsDBNULL(item.BatchQuantity, 1));
                setFromDate(moment(item.FromDate).format('yyyy-MM-DD'));
                setToDate(moment(item.ToDate).format('yyyy-MM-DD'));
                setUnitofMeasureCode(AccessData.IsDBNULL(item.UnitofMeasureCode, ''));

                // setSearchName(AccessData.IsDBNULL(item.SearchName, ''));
                // setLowLevelCode(AccessData.IsDBNULL(item.LowLevelCode, 0));
                // setStatus(AccessData.IsDBNULL(item.Status, 0));
                // setGroup(AccessData.IsDBNULL(item.Group, ''));
                // setPhaseCode(AccessData.IsDBNULL(item.PhaseCode, ''));
                // setActive(AccessData.IsDBNULL(item.Active, ''));
                // setLoginID(AccessData.IsDBNULL(item.LoginID, ''));
                // setRequire(AccessData.IsDBNULL(item.Require, ''));
                // setRoutingLinkCode(AccessData.IsDBNULL(item.RoutingLinkCode, ''));
                // setUserID(AccessData.IsDBNULL(item.UserID, ''));
                // setProductNo(AccessData.IsDBNULL(item.ProductNo, ''));
                // setProductName(AccessData.IsDBNULL(item.ProductName, ''));
                // setAdjustDate(moment(item.AdjustDate).format('yyyy-MM-DD HH:mm'));
                // setAdjustPerson(AccessData.IsDBNULL(item.AdjustPerson, ''));
                // setSystemDate(moment(item.SystemDate).format('yyyy-MM-DD HH:mm'));
                // setFiberDiameter(AccessData.IsDBNULL(item.FiberDiameter, 0));
                // setOverallDiameter(AccessData.IsDBNULL(item.OverallDiameter, 0));
                // setTotalWeight(AccessData.IsDBNULL(item.TotalWeight, 0));
                // setNetweight(AccessData.IsDBNULL(item.Netweight, 0));
                // setBlock(AccessData.IsDBNULL(item.Block, 0));
                // setType(AccessData.IsDBNULL(item.Type, 0));
                // setSourceCode(AccessData.IsDBNULL(item.SourceCode, ''));
                // setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, ''));
                // setStageCode(AccessData.IsDBNULL(item.StageCode, ''));
                // setProdOrderNo(AccessData.IsDBNULL(item.ProdOrderNo, ''));
                // setParentItemNo(AccessData.IsDBNULL(item.ParentItemNo, ''));
                // setQuantity2(AccessData.IsDBNULL(item.Quantity2, ''));
                // setDrawingCode(AccessData.IsDBNULL(item.DrawingCode, ''));
                // setDrawingDate(moment(item.DrawingDate).format('yyyy-MM-DD HH:mm'));
                // setLocationCode(AccessData.IsDBNULL(item.LocationCode, ''));
                // setScrapQuantity(AccessData.IsDBNULL(item.ScrapQuantity, 0));
                // setPostingDate(moment(item.PostingDate).format('yyyy-MM-DD HH:mm'));
                // setLastDateModified(moment(item.LastDateModified).format('yyyy-MM-DD HH:mm'));
                // setItemNo2(AccessData.IsDBNULL(item.ItemNo2, ''));
                // setAppliestoDocNo(AccessData.IsDBNULL(item.AppliestoDocNo, ''));
                // setVariantCode(AccessData.IsDBNULL(item.VariantCode, ''));



                (async () => {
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
        } else if(typeModal===1 || typeModal===2){
            //let bgro = "";
            //if(typeModal===2 || typeModal===22){bgro = "bg-gray-100 text-gray-500";}
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap px-1">
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ItemNo} List={ListItem} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 5, kind: 'selectwitem', id: 'RowI5', mode: '',showSearch:true,
                                title: 'Sản phẩm',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={UnitofMeasureCode} List={ListItemUOM} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 7, kind: 'select', id: 'RowI7', mode: '',showSearch:true,
                                title: 'ĐVT',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={BatchQuantity} List={null} type={0} params={{
                                readOnly: true, allowClear: false, type: 14, kind: 'decimal', id: 'RowI14', mode: '',
                                title: 'Slg đơn vị',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={Version} List={null} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 3, kind: 'int', id: 'RowI3', mode: '',
                                title: 'Phiên bản',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={FromDate} List={null} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 9, kind: 'date', id: 'RowI9', mode: '',
                                title: 'Ngày áp dụng', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ToDate} List={null} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 10, kind: 'date', id: 'RowI10', mode: '',
                                title: 'Ngày kết thúc', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={Description} List={null} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 4, kind: 'textarea', id: 'RowI4', mode: '',
                                title: 'Ghi chú', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <>
                            {/* <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={RowID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 1, kind: 'int', id: 'RowI1', mode: '', title: 'RowID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={SearchName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 6, kind: 'input', id: 'RowI6', mode: '', title: 'Search Name', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LowLevelCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 8, kind: 'int', id: 'RowI8', mode: '', title: 'Low-Level Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Status} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 11, kind: 'int', id: 'RowI11', mode: '', title: 'Status', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Group} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 12, kind: 'input', id: 'RowI12', mode: '', title: 'Group', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={PhaseCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 13, kind: 'input', id: 'RowI13', mode: '', title: 'Phase Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Active} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 15, kind: 'varchar', id: 'RowI15', mode: '', title: 'Active', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LoginID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 16, kind: 'input', id: 'RowI16', mode: '', title: 'LoginID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Require} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 17, kind: 'input', id: 'RowI17', mode: '', title: 'Require', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={RoutingLinkCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 18, kind: 'input', id: 'RowI18', mode: '', title: 'Routing Link Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={UserID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 19, kind: 'input', id: 'RowI19', mode: '', title: 'UserID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ProductNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 20, kind: 'input', id: 'RowI20', mode: '', title: 'Product No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ProductName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 21, kind: 'input', id: 'RowI21', mode: '', title: 'Product Name', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={AdjustDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 22, kind: 'datetime', id: 'RowI22', mode: '', title: 'Adjust Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={AdjustPerson} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 23, kind: 'input', id: 'RowI23', mode: '', title: 'Adjust Person', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={SystemDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 24, kind: 'datetime', id: 'RowI24', mode: '', title: 'System Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={FiberDiameter} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 25, kind: 'decimal', id: 'RowI25', mode: '', title: 'Fiber Diameter', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={OverallDiameter} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 26, kind: 'decimal', id: 'RowI26', mode: '', title: 'Overall Diameter', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={TotalWeight} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 27, kind: 'decimal', id: 'RowI27', mode: '', title: 'Total Weight', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Netweight} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 28, kind: 'decimal', id: 'RowI28', mode: '', title: 'Netweight', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Block} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 29, kind: 'int', id: 'RowI29', mode: '', title: 'Block', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Blocked} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 30, kind: 'int', id: 'RowI30', mode: '', title: 'Blocked', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Type} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 31, kind: 'int', id: 'RowI31', mode: '', title: 'Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={SourceCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 32, kind: 'input', id: 'RowI32', mode: '', title: 'Source Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ResponsibilityCenter} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 33, kind: 'input', id: 'RowI33', mode: '', title: 'Responsibility Center', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={StageCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 34, kind: 'input', id: 'RowI34', mode: '', title: 'Stage Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ProdOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 35, kind: 'input', id: 'RowI35', mode: '', title: 'Prod_ Order No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ParentItemNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 36, kind: 'input', id: 'RowI36', mode: '', title: 'Parent Item No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Quantity2} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 37, kind: 'input', id: 'RowI37', mode: '', title: 'Quantity 2', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={DrawingCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 38, kind: 'input', id: 'RowI38', mode: '', title: 'Drawing Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={DrawingDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 39, kind: 'datetime', id: 'RowI39', mode: '', title: 'Drawing Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LocationCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 40, kind: 'input', id: 'RowI40', mode: '', title: 'Location Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ScrapQuantity} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 41, kind: 'decimal', id: 'RowI41', mode: '', title: 'Scrap Quantity', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={PostingDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 42, kind: 'datetime', id: 'RowI42', mode: '', title: 'Posting Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LastDateModified} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 43, kind: 'datetime', id: 'RowI43', mode: '', title: 'Last Date Modified', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ItemNo2} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 44, kind: 'input', id: 'RowI44', mode: '', title: 'Item No_ 2', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={AppliestoDocNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 45, kind: 'input', id: 'RowI45', mode: '', title: 'Applies-to Doc_ No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={VariantCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 46, kind: 'input', id: 'RowI46', mode: '', title: 'Variant Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div> */}
                        </>
                        

                    </div>
                    <div className="footerModal">
                        {ItemNo !== "" && parseInt(Version) > 0 && typeModal === 1 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
                                Thêm mới
                            </button>
                        ) : (null)}
                        {parseInt(RowID) > 0 &&  typeModal === 2 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
                                Cập nhật
                            </button>
                        ) : (null)}                           
                    </div>
                </div>
            );
        } else if(typeModal===104){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentModal}
                        </p>
                    </div>
                    <div className="footerModal">
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={debounce(() => {Delete();CloseModal()},500)}>
                            Yes
                        </button>
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {CloseModal();ResetValueColumn();}}>
                            No
                        </button>
                    </div>
                </div>
            );
        }
        
        
        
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
                        <RowInput valueinput={ffFromDate} List={null} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 501, kind: "date", id: "FFRowInput501", mode: "",
                            title: "Từ ngày", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "border rounded-md", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ffToDate} List={null} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 502, kind: "date", id: "FFRowInput502", mode: "",
                            title: "Đến ngày", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "border rounded-md", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ffItem} List={ListItem} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 509, kind: "select", id: "FFRowInput509", mode: "",
                            title: "Sản phẩm", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ffStatus} List={DataStatus} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 506, kind: "select", id: "FFRowInput506", mode: "",
                            title: "Trạng thái", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ffBlocked} List={listBlocked} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 507, kind: "select", id: "FFRowInput507", mode: "",
                            title: "Đã khóa", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ffUserID} List={null} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 508, kind: "input", id: "FFRowInput508", mode: "",
                            title: "Người dùng", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "border rounded-lg", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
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
    const [showNotic, setShowNotic] = useState(false);
    const [typeNotic, setTypeNotic] = useState(0);
    const [typeWNotic, setTypeWNotic] = useState('');
    const [titleNotic, setTitleNotic] = useState('');
    const [contentNotic, setContentNotic] = useState('');
    const OpenNotic = (type,title,content,typeW,item) =>{
        setShowNotic(true);
        setTypeNotic(type);
        setTitleNotic(title);
        setContentNotic(content);
        setTypeWNotic(typeW.toLowerCase());
    }
    const CloseNotic = () =>{
        setShowNotic(false);
        setTypeNotic(0);
        setTitleNotic('');
        setContentNotic('');
        setTypeWNotic('');
    }
    const ReturnNotic = () =>{
        if(typeNotic===0){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWNotic === 'e' ? ("bg-[#ff0000]") : (typeWNotic === 'w' ? ("bg-[#fab237]") : (typeWNotic === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg max-[700px]:text-sm font-bold ${typeWNotic !== '' ? ("text-[#fff]") : (null)}`}>{titleNotic}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseNotic()}> <GrClose size={18} color={typeNotic !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentNotic}
                        </p>
                    </div>
                    <div className="footerModal">
                        <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => CloseNotic()}>
                            Close
                        </button>
                    </div>
                </div>
            );
        }
    }
    const [listBlocked] = useState([{value:'',label:"Tất cả"},{value:"0",label:"Không khóa"},{value:'1',label:"Đã khóa"}]);    
    const [ffStatus, setFFStatus] = useState('');
    const [ffBlocked, setFFBlocked] = useState('');
    const [ffUserID, setFFUserID] = useState(props.data.tb[0].UserID);
    const [ffItem, setFFItem] = useState('');
    //const [ffSourceCode, setFFSourceCode] = useState(props.data.tb[0].SourceCode);
    //const [ffRespon, setFFRespon] = useState(props.data.tb[0].ResponsibilityCenter);
    const [ffFromDate, setffFromDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [ffToDate, setffToDate] = useState(moment().endOf('month').format('yyyy-MM-DD'));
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
            setRowID(0);
            setStatus(0);
            setStatusName('');
            setNo('');
            setVersion(0);
            setDescription('');
            setItemNo('');
            setUnitofMeasureCode('');
            setFromDate(moment(new Date()).format('yyyy-MM-DD'));
            setToDate(moment(new Date()).format('yyyy-MM-DD'));
            setBlocked(0);
            setBatchQuantity(1);

            // setSearchName('');
            // setLowLevelCode(0);
            // setGroup('');
            // setPhaseCode('');
            // setActive('');
            // setLoginID('');
            // setRequire('');
            // setRoutingLinkCode('');
            // setUserID('');
            // setProductNo('');
            // setProductName('');
            // setAdjustDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setAdjustPerson('');
            // setSystemDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setFiberDiameter(0);
            // setOverallDiameter(0);
            // setTotalWeight(0);
            // setNetweight(0);
            // setBlock(0);
            // setType(0);
            // setSourceCode('');
            // setResponsibilityCenter('');
            // setStageCode('');
            // setProdOrderNo('');
            // setParentItemNo('');
            // setQuantity2('');
            // setDrawingCode('');
            // setDrawingDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setLocationCode('');
            // setScrapQuantity(0);
            // setPostingDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setLastDateModified(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setItemNo2('');
            // setAppliestoDocNo('');
            // setVariantCode('');


            setItemSelect(null);
        }
    }
    const GetListDef = async (p) =>{
        setLoading(true);
        //setTextSearch('');
        let strSQL = " ";        
        if(ffStatus!==""){
            strSQL += " AND a.Status=" + parseInt(ffStatus);
        }else{
            strSQL += " AND (a.Status!=104)";
        }    
        if(ffBlocked!==""){
            strSQL += " AND a.Blocked=" + parseInt(ffBlocked);
        } 
        if(ffUserID!==""){
            strSQL += " AND a.LoginID= N'" + AccessData.IsDBNULL(ffUserID,"") +"'";
        }
        if(ffItem!==""){
            strSQL += " AND a.ItemNo=N'" + AccessData.IsDBNULL(ffItem,"") +"'";
        }
        let strSQL2 = `SELECT * 
        FROM [ViewProductionBOMHeader] a 
        WHERE ((a.FromDate BETWEEN '${moment(ffFromDate).format("yyyy-MM-DD 0:0:0")}' AND '${moment(ffToDate).format("yyyy-MM-DD 23:59:59")}') OR (a.ToDate BETWEEN '${moment(ffFromDate).format("yyyy-MM-DD 0:0:0")}' AND '${moment(ffToDate).format("yyyy-MM-DD 23:59:59")}'))
        ${strSQL};         
        `;      

        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL2);      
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
    const AddNewRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let n = "";
        let ino  = AccessData.IsDBNULL(ItemNo,"");
        let nver  = AccessData.IsDBNULL(Version,0);
        // if(n === ''){
        //     check = 1;
        //     error += 'Bạn chưa nhập mã BOM.\r\n';
        // }        
        if(nver < 1){
            check = 1;
            error += 'Bạn chưa nhập phiên bản BOM.\r\n';
        }   
        if(ino === ""){
            check = 1;
            error += 'Bạn chưa chọn sản phẩm.\r\n';
        } 
        else{
            const newData = listDef.filter((item) => {
                return item.ItemNo===ino && item.Version===nver;
            });
            if(newData.length >0){
                if(newData[0].RowID > 0){                    
                    check = 1;
                    error += 'Phiên bản BOM ' + nver + ' của sản phẩm ' + ino +' đã tồn tại,không thể thêm trùng.\r\n';
                }
            }
        } 
        if(parseInt(UnitofMeasureCode.length) < 1){
            check = 1;
            error += 'Chưa chọn đơn vị tính mã sản phẩm???\r\n';
        }
        if(BatchQuantity < 1){
            check = 1;
            error += 'Chưa nhập số lượng đơn vị mã sản phẩm???\r\n';
        }
        if(parseInt(Description.length)>100){
            check = 1;
            error += "Ghi chú đã vượt quá 100 ký tự.\r\n";
        } 
        if(moment(ToDate).format("yyyy-MM-DD")<moment(FromDate).format("yyyy-MM-DD")){
            check = 1;
            error += "Ngày kết thúc nhỏ hơn ngày bắt đầu\r\n";
        }  
        if(check===0){
            const newData = listDef.filter((item) => {
                return item.ItemNo===ino;
            });
            if(parseInt(newData.length) >0){
                n = AccessData.IsDBNULL(newData[0].No,"");
            }else{
                n = await AccessData.GenerateOrderNo(idsql, pwsql,"Production BOM","");
                if (n === "") {
                    check = 1;
                    OpenNotic(0,"Lỗi","Không thể tạo mã BOM!!!\r\n",'e',null);
                }
            }            
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = colI.value[0];
            sql = sql.replaceAll('_0No_0_', n);
            sql = sql.replaceAll('_0Version0_', AccessData.IsDBNULL(Version, 0));
            sql = sql.replaceAll('_0Description0_', AccessData.IsDBNULL(Description, ''));
            sql = sql.replaceAll('_0Item No_0_', AccessData.IsDBNULL(ItemNo, ''));
            sql = sql.replaceAll('_0Unit of Measure Code0_', AccessData.IsDBNULL(UnitofMeasureCode, ''));
            sql = sql.replaceAll('_0Batch Quantity0_', AccessData.IsDBNULL(BatchQuantity, 0));
            sql = sql.replaceAll('_0LoginID0_', AccessData.IsDBNULL(userID, ''));
            sql = sql.replaceAll('_0From Date0_', moment(FromDate).format('yyyy-MM-DD'));
            sql = sql.replaceAll('_0To Date0_', moment(ToDate).format('yyyy-MM-DD'));
            sql = sql.replaceAll('_0Product No_0_', AccessData.IsDBNULL(ItemNo, ''));
            sql = sql.replaceAll('_0UserID0_', AccessData.IsDBNULL(userID, ''));

            // sql = sql.replaceAll('_0RowID0_', AccessData.IsDBNULL(RowID, 0));
            // sql = sql.replaceAll('_0Search Name0_', AccessData.IsDBNULL(SearchName, ''));
            // sql = sql.replaceAll('_0Low-Level Code0_', AccessData.IsDBNULL(LowLevelCode, 0));
            // sql = sql.replaceAll('_0Status0_', AccessData.IsDBNULL(Status, 0));
            // sql = sql.replaceAll('_0Group0_', AccessData.IsDBNULL(Group, ''));
            // sql = sql.replaceAll('_0Phase Code0_', AccessData.IsDBNULL(PhaseCode, ''));
            // sql = sql.replaceAll('_0Active0_', AccessData.IsDBNULL(Active, ''));
            // sql = sql.replaceAll('_0Require0_', AccessData.IsDBNULL(Require, ''));
            // sql = sql.replaceAll('_0Routing Link Code0_', AccessData.IsDBNULL(RoutingLinkCode, ''));
            // sql = sql.replaceAll('_0Product Name0_', AccessData.IsDBNULL(ProductName, ''));
            // sql = sql.replaceAll('_0Adjust Date0_', moment(AdjustDate).format('yyyy-MM-DD HH:mm'));
            // sql = sql.replaceAll('_0Adjust Person0_', AccessData.IsDBNULL(AdjustPerson, ''));
            // sql = sql.replaceAll('_0System Date0_', moment(SystemDate).format('yyyy-MM-DD HH:mm'));
            // sql = sql.replaceAll('_0Fiber Diameter0_', AccessData.IsDBNULL(FiberDiameter, 0));
            // sql = sql.replaceAll('_0Overall Diameter0_', AccessData.IsDBNULL(OverallDiameter, 0));
            // sql = sql.replaceAll('_0Total Weight0_', AccessData.IsDBNULL(TotalWeight, 0));
            // sql = sql.replaceAll('_0Netweight0_', AccessData.IsDBNULL(Netweight, 0));
            // sql = sql.replaceAll('_0Block0_', AccessData.IsDBNULL(Block, 0));
            // sql = sql.replaceAll('_0Blocked0_', AccessData.IsDBNULL(Blocked, 0));
            // sql = sql.replaceAll('_0Type0_', AccessData.IsDBNULL(Type, 0));
            // sql = sql.replaceAll('_0Source Code0_', AccessData.IsDBNULL(SourceCode, ''));
            // sql = sql.replaceAll('_0Responsibility Center0_', AccessData.IsDBNULL(ResponsibilityCenter, ''));
            // sql = sql.replaceAll('_0Stage Code0_', AccessData.IsDBNULL(StageCode, ''));
            // sql = sql.replaceAll('_0Prod_ Order No_0_', AccessData.IsDBNULL(ProdOrderNo, ''));
            // sql = sql.replaceAll('_0Parent Item No_0_', AccessData.IsDBNULL(ParentItemNo, ''));
            // sql = sql.replaceAll('_0Quantity 20_', AccessData.IsDBNULL(Quantity2, ''));
            // sql = sql.replaceAll('_0Drawing Code0_', AccessData.IsDBNULL(DrawingCode, ''));
            // sql = sql.replaceAll('_0Drawing Date0_', moment(DrawingDate).format('yyyy-MM-DD HH:mm'));
            // sql = sql.replaceAll('_0Location Code0_', AccessData.IsDBNULL(LocationCode, ''));
            // sql = sql.replaceAll('_0Scrap Quantity0_', AccessData.IsDBNULL(ScrapQuantity, 0));
            // sql = sql.replaceAll('_0Posting Date0_', moment(PostingDate).format('yyyy-MM-DD HH:mm'));
            // sql = sql.replaceAll('_0Last Date Modified0_', moment(LastDateModified).format('yyyy-MM-DD HH:mm'));
            // sql = sql.replaceAll('_0Item No_ 20_', AccessData.IsDBNULL(ItemNo2, ''));
            // sql = sql.replaceAll('_0Applies-to Doc_ No_0_', AccessData.IsDBNULL(AppliestoDocNo, ''));
            // sql = sql.replaceAll('_0Variant Code0_', AccessData.IsDBNULL(VariantCode, ''));

            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã thêm mới "+ino +" phiên bản "+nver+" thành công!!!\r\n", 's', null);
                ResetValueColumn();
                await GetListDef(PageF);
                await ReloadDataSelected(n);
                CloseModal();
                setTabview("d");
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể thêm mới??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const UpdateRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(No,"");
        let rid  = AccessData.IsDBNULL(RowID,0);
        if(n === "" || rid < 1){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu để cập nhật!!!\r\n';
        }    
        if(parseInt(Status) > 1){
            check = 1;
            error += 'Trạng thái dữ liệu không thể cập nhật???\r\n';
        }    
        if(parseInt(Version) < 1){
            check = 1;
            error += 'Chưa nhập số phiên bản???\r\n';
        } 
        if(parseInt(ItemNo.length) < 1){
            check = 1;
            error += 'Chưa chọn mã sản phẩm???\r\n';
        }else{
            const newData = listDef.filter((item) => {
                return item.ItemNo===ItemNo && item.Version===Version && item.RowID!==RowID;
            });
            if(newData.length >0){
                if(newData[0].RowID > 0){                    
                    check = 1;
                    error += 'Phiên bản BOM ' + Version + ' của sản phẩm ' + ItemNo +' đã tồn tại,không thể thêm trùng.\r\n';
                }
            }
        }
        if(parseInt(UnitofMeasureCode.length) < 1){
            check = 1;
            error += 'Chưa chọn đơn vị tính mã sản phẩm???\r\n';
        }
        if(BatchQuantity < 1){
            check = 1;
            error += 'Chưa nhập số lượng đơn vị mã sản phẩm???\r\n';
        }
        if(parseInt(Description.length)>100){
            check = 1;
            error += "Ghi chú đã vượt quá 100 ký tự.\r\n";
        }  
        if(moment(ToDate).format("yyyy-MM-DD")<moment(FromDate).format("yyyy-MM-DD")){
            check = 1;
            error += "Ngày kết thúc nhỏ hơn ngày bắt đầu\r\n";
        }  
        const newData = listDef.filter((item) => {
            return item.ItemNo===ItemNo && item.No!==n;
        });
        if(newData.length >0){
            check = 1;
            error += "Mã sản phẩm " + ItemNo + " đã tồn tại ở mã BOM khác, không thể thay đổi\r\n";
        }       
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{   
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Production BOM Header",
                "[Description]=N'" + AccessData.IsDBNULL(Description, '') + "'" +
                ",[Item No_]=N'" + AccessData.IsDBNULL(ItemNo, '') + "'" +
                ",[Unit of Measure Code]=N'" + AccessData.IsDBNULL(UnitofMeasureCode, '') + "'" +
                ",[From Date]='" + moment(FromDate).format('yyyy-MM-DD') + "'" +
                ",[To Date]='" + moment(ToDate).format('yyyy-MM-DD') + "'" +
                ",[Batch Quantity]=" + AccessData.IsDBNULL(BatchQuantity, 0)+
                ",[Last Date Modified]=GETDATE(),[UserID]=N'"+userID+"'"+
                ",[Product No_]=N'"+AccessData.IsDBNULL(ItemNo,'')+"'"+                
                ",[Version]=" + AccessData.IsDBNULL(Version, 0)

                // ",[Search Name]=N'"+AccessData.IsDBNULL(SearchName,'')+"'"
                // ",[Low-Level Code]="+AccessData.IsDBNULL(LowLevelCode,0)
                // ",[Status]="+AccessData.IsDBNULL(Status,0)
                // ",[Group]=N'"+AccessData.IsDBNULL(Group,'')+"'"
                // ",[Phase Code]=N'"+AccessData.IsDBNULL(PhaseCode,'')+"'"
                // ",[Active]=N'"+AccessData.IsDBNULL(Active,'')+"'"
                // ",[Require]=N'"+AccessData.IsDBNULL(Require,'')+"'"
                // ",[Routing Link Code]=N'"+AccessData.IsDBNULL(RoutingLinkCode,'')+"'"
                // ",[Product Name]=N'"+AccessData.IsDBNULL(ProductName,'')+"'"
                // ",[Adjust Date]='"+moment(AdjustDate).format('yyyy-MM-DD HH:mm')+"'"
                // ",[Adjust Person]=N'"+AccessData.IsDBNULL(AdjustPerson,'')+"'"
                // ",[System Date]='"+moment(SystemDate).format('yyyy-MM-DD HH:mm')+"'"
                // ",[Fiber Diameter]="+AccessData.IsDBNULL(FiberDiameter,0)
                // ",[Overall Diameter]="+AccessData.IsDBNULL(OverallDiameter,0)
                // ",[Total Weight]="+AccessData.IsDBNULL(TotalWeight,0)
                // ",[Netweight]="+AccessData.IsDBNULL(Netweight,0)
                // ",[Block]="+AccessData.IsDBNULL(Block,0)
                // ",[Blocked]="+AccessData.IsDBNULL(Blocked,0)
                // ",[Type]="+AccessData.IsDBNULL(Type,0)
                // ",[Source Code]=N'"+AccessData.IsDBNULL(SourceCode,'')+"'"
                // ",[Responsibility Center]=N'"+AccessData.IsDBNULL(ResponsibilityCenter,'')+"'"
                // ",[Stage Code]=N'"+AccessData.IsDBNULL(StageCode,'')+"'"
                // ",[Prod_ Order No_]=N'"+AccessData.IsDBNULL(ProdOrderNo,'')+"'"
                // ",[Parent Item No_]=N'"+AccessData.IsDBNULL(ParentItemNo,'')+"'"
                // ",[Quantity 2]=N'"+AccessData.IsDBNULL(Quantity2,'')+"'"
                // ",[Drawing Code]=N'"+AccessData.IsDBNULL(DrawingCode,'')+"'"
                // ",[Drawing Date]='"+moment(DrawingDate).format('yyyy-MM-DD HH:mm')+"'"
                // ",[Location Code]=N'"+AccessData.IsDBNULL(LocationCode,'')+"'"
                // ",[Scrap Quantity]="+AccessData.IsDBNULL(ScrapQuantity,0)
                // ",[Posting Date]='"+moment(PostingDate).format('yyyy-MM-DD HH:mm')+"'"
                // ",[Last Date Modified]='"+moment(LastDateModified).format('yyyy-MM-DD HH:mm')+"'"
                // ",[Item No_ 2]=N'"+AccessData.IsDBNULL(ItemNo2,'')+"'"
                // ",[Applies-to Doc_ No_]=N'"+AccessData.IsDBNULL(AppliestoDocNo,'')+"'"
                // ",[Variant Code]=N'"+AccessData.IsDBNULL(VariantCode,'')+"'"
                ," [RowID]=" +rid +" AND [No_]=N'"+n+"'");
            if(Version !== itemSelect.Version){
                sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Production BOM Line",
                "[Version Code]="+Version+",[Last Date Modified]=GETDATE(),[Login ID]=N'"+userID+"',[Starting Date]='" + moment(FromDate).format('yyyy-MM-DD')+"',[Ending Date]='" + moment(ToDate).format('yyyy-MM-DD')+"'"
                ,"[Production BOM No_]=N'"+n+"' AND [Version Code]="+AccessData.IsDBNULL(itemSelect.Version,0));
            }
            //sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Production BOM Matrix","[Status]=104,[Last Date Modified]=GETDATE(),[Login ID]=N'"+userID+"'",
            //     "[Production BOM No_]=N'"+n+"' AND [Version Code]="+AccessData.IsDBNULL(Version,0));

            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã cập nhật "+ n +" v"+ AccessData.IsDBNULL(Version,0) +" thành công!!!", 's', null);
                //await GetListDef(PageF);
                ResetValueColumn();
                CloseModal();
                await ReloadDataSelected(n);
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể cập nhật??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const Delete = async () => {
        setLoading(true);       
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(itemSelect.No,"");
        let rid  = AccessData.IsDBNULL(itemSelect.RowID,0);
        if(!itemSelect || rid < 1){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu xóa???\r\n';
        } 
        if(parseInt(itemSelect.Status) > 1){
            check = 1;
            error += 'Trạng thái dữ liệu không thể xóa???\r\n';
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Production BOM Header",
                "[Status]=104,[Last Date Modified]=GETDATE(),[UserID]=N'"+userID+"'"," [RowID]=" +rid +" AND [No_]=N'"+n+"'");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Production BOM Line","[Status]=104,[Last Date Modified]=GETDATE(),[Login ID]=N'"+userID+"'",
                "[Production BOM No_]=N'"+n+"' AND [Version Code]="+AccessData.IsDBNULL(itemSelect.Version,0));
                sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Production BOM Matrix","[Status]=104,[Last Date Modified]=GETDATE(),[Login ID]=N'"+userID+"'",
                "[Production BOM No_]=N'"+n+"' AND [Version Code]="+AccessData.IsDBNULL(itemSelect.Version,0));
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                CloseModal();
                OpenNotic(0,"Success", "Bạn đã xóa "+ n +" v"+ AccessData.IsDBNULL(Version,0) +" thành công!!!", 's', null);
                await GetListDef(PageF);
                await ReloadDataSelected(n);
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể xóa??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const ReloadDataSelected = async (docno) => {
        setLoading(true);
        setItemSelect(null);
        let strSQL = `SELECT * FROM [ViewProductionBOMHeader] a  WHERE a.[No] =N'${docno}'`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0];
            if (list) {             
                let item = list[0]; 
                setItemSelect(item);
                // setRowID(AccessData.IsDBNULL(item.RowID, 0));
                // setStatus(AccessData.IsDBNULL(item.Status, 0));
                // setStatusName(AccessData.IsDBNULL(item.StatusName, 0));
                // setNo(AccessData.IsDBNULL(item.No,''));
                // setVersion(AccessData.IsDBNULL(item.Version, 0));
                // setDescription(AccessData.IsDBNULL(item.Description, ''));
                // setItemNo(AccessData.IsDBNULL(item.ItemNo, ''));
                // setBlocked(AccessData.IsDBNULL(item.Blocked, 0));
                // setBatchQuantity(AccessData.IsDBNULL(item.BatchQuantity, 1));
                // setFromDate(moment(item.FromDate).format('yyyy-MM-DD'));
                // setToDate(moment(item.ToDate).format('yyyy-MM-DD'));
                // setUnitofMeasureCode(AccessData.IsDBNULL(item.UnitofMeasureCode, ''));

            }
        }
        setLoading(false);
    }
    const ReOpen = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(itemSelect.No,"");
        let rid  = AccessData.IsDBNULL(itemSelect.RowID,0);
        let ver = AccessData.IsDBNULL(itemSelect.Version,0);
        if(!itemSelect || rid < 1 || n === ""){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu mở lại???\r\n';
        } 
        if(itemSelect.Status < 2 || itemSelect.Status > 3 || itemSelect.Blocked === 1){
            check = 1;
            error += 'Trạng thái dữ liệu không thể mở lại???\r\n';
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Production BOM Header",
                "[Status]=1,[Last Date Modified]=GETDATE(),[UserID]=N'"+userID+"'"," [RowID]=" +rid +" AND [No_]=N'"+n+"'");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Production BOM Line","[Status]=1,[Last Date Modified]=GETDATE(),[Login ID]=N'"+userID+"'",
                "[Production BOM No_]=N'"+n+"' AND [Version Code]="+AccessData.IsDBNULL(ver,0));
            sql += await AccessData.GetListColumnTableDatabaseDelete(idsql,pwsql,"Production BOM Matrix", "[Production BOM No_]=N'"+n+"' AND [Version Code]="+ver);
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                OpenNotic(0,"Success", "Bạn đã mở lại "+ n +" ver " + ver + " thành công!!!", 's', null);
                await GetListDef(PageF);
                CloseModal();
                await ReloadDataSelected(n);
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể mở lại??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const ReleaseBOM = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(itemSelect.No,"");
        let rid  = AccessData.IsDBNULL(itemSelect.RowID,0);
        let ver = AccessData.IsDBNULL(itemSelect.Version,0);
        if(!itemSelect || rid < 1 || n === ""){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu xác nhận???\r\n';
        } 
        if(itemSelect.Status > 1 || itemSelect.Blocked === 1){
            check = 1;
            error += 'Trạng thái dữ liệu không thể xác nhận???\r\n';
        }
        if(check === 0){            
            let strSQL = ` SELECT * FROM [ViewProductionBOMLine] a WHERE a.[ProductionBOMNo]=N'${n}' AND a.[VersionCode] = ${ver};`;

            let h = await AccessData.GetDataTable(idsql, pwsql, strSQL); 
            if(h){
                let list = h.value[0]; 
                if (list) {
                    strSQL = `SELECT * FROM [ViewProductionBOMMatrix] a  WHERE a.[ProductionBOMNo]=N'${n}' AND a.[VersionCode] = ${ver} AND [Circular]=1;` ;
                    h = await AccessData.GetDataTable(idsql, pwsql, strSQL); 
                    if(h){
                        let list = h.value[0]; 
                        if (list && parseInt(list.length) > 0 ) {
                            check = 1;
                            error += 'Loop\r\n';
                        } 
                    }
                }
                else{
                    check = 1;
                    error += '1.Chưa nhập vật tư BOM\r\n';
                }
            }else{
                check = 1;
                error += '2.Chưa nhập vật tư BOM\r\n';
            }
        } 
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{            
            let pC = await AccessData.APIReleaseBOM(idsql,pwsql,n,ver, userID.toString().toUpperCase());
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                OpenNotic(0,"Success", "Bạn đã xác nhận "+ n +" ver " + ver + " thành công!!!", 's', null);
                await GetListDef(PageF);
                CloseModal();
                await ReloadDataSelected(n);
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể xác nhận??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const ApproveBOM = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(itemSelect.No,"");
        let rid  = AccessData.IsDBNULL(itemSelect.RowID,0);
        let ver = AccessData.IsDBNULL(itemSelect.Version,0);
        if(!itemSelect || rid < 1 || n === ""){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu phê duyệt???\r\n';
        } 
        if(itemSelect.Status != 2 || itemSelect.Blocked === 1){
            check = 1;
            error += 'Trạng thái dữ liệu không thể phê duyệt???\r\n';
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Production BOM Header",
                "[Status]=100,[Last Date Modified]=GETDATE(),[UserID]=N'"+userID+"'"," [RowID]=" +rid +" AND [No_]=N'"+n+"'");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Production BOM Line","[Status]=100,[Last Date Modified]=GETDATE(),[Login ID]=N'"+userID+"'",
                "[Production BOM No_]=N'"+n+"' AND [Version Code]="+ver);
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Production BOM Matrix","[Status]=100,[Last Date Modified]=GETDATE(),[Login ID]=N'"+userID+"'",
                "[Production BOM No_]=N'"+n+"' AND [Version Code]="+ver);
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                OpenNotic(0,"Success", "Bạn đã phê duyệt "+ n +" ver " + ver + " thành công!!!", 's', null);
                await GetListDef(PageF);
                CloseModal();
                await ReloadDataSelected(n);
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể phê duyệt??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const Block = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(itemSelect.No,"");
        let rid  = AccessData.IsDBNULL(itemSelect.RowID,0);
        if(!itemSelect || rid < 1 || n === ""){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu để khóa???\r\n';
        } 
        if((itemSelect.Status < 2 || itemSelect.Status === 104) || itemSelect.Blocked === 1){
            check = 1;
            error += 'Trạng thái dữ liệu không thể khóa???\r\n';
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Production BOM Header",
                "[Blocked]=1,[Last Date Modified]=GETDATE(),[UserID]=N'"+userID+"'"," [RowID]=" +rid +" AND [No_]=N'"+n+"'");
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                OpenNotic(0,"Success", "Bạn đã khóa "+ n +" ver " + Version + " thành công!!!", 's', null);
                await GetListDef(PageF);
                CloseModal();
                await ReloadDataSelected(n);
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể khóa??? " + pC.value[0].toString(), 'e', null);
            }
        }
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
    const OpenModalAdd = async () =>{
        OpenModal(1,"Thêm mới dữ liệu","",'',null);
    }
    const OpenModalEdit = async () =>{
        OpenModal(2, "Chỉnh sửa dữ liệu [#" +  AccessData.IsDBNULL(itemSelect.No, '') +"] ver " + AccessData.IsDBNULL(itemSelect.Version, 0), "", '', itemSelect);
    }
    const OpenModalDelete = async () =>{
        OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n" + AccessData.IsDBNULL(itemSelect.No, '') +" ver " + AccessData.IsDBNULL(itemSelect.Version, 0), 'w', null);
    }
    


    const HandlerRowInputChange = (value,type, item) => {
       
        if(type === 501){
            setffFromDate(moment(value).format('yyyy-MM-DD'));
        }else if(type === 502){
            setffToDate(moment(value).format('yyyy-MM-DD'));
        }
        // else if(type === 503){
        //     setFFSourceCode(AccessData.IsDBNULL(value,""));
        // }else if(type === 504){
        //     setFFRespon(AccessData.IsDBNULL(value,""));
        // }
        else if(type === 506){
            setFFStatus(AccessData.IsDBNULL(value,""));
        }
        else if(type === 507){
            setFFBlocked(AccessData.IsDBNULL(value,""));
        }
        else if(type === 508){
            setFFUserID(AccessData.IsDBNULL(value,""));
        }
        else if(type === 509){
            setFFItem(AccessData.IsDBNULL(value,""));
        }
        if(parseInt(type)===3){setVersion(AccessData.IsDBNULL(value,1));}
        if(parseInt(type)===4){setDescription(AccessData.IsDBNULL(value,''));}
        if(parseInt(type)===7){
            setUnitofMeasureCode(AccessData.IsDBNULL(value,''));
        }
        if(parseInt(type)===9){
            setFromDate(moment(value).format('yyyy-MM-DD'));
        }
        if(parseInt(type)===10){
            setToDate(moment(value).format('yyyy-MM-DD'));
        }
        if(parseInt(type)===14){
            if(parseFloat(value)<1){
                setBatchQuantity(1);
            }else{
                setBatchQuantity(AccessData.IsDBNULL(value,1));
            }
        }
        if(parseInt(type)===5){
            if(item){  
                let t=item.item; 
                let ino = AccessData.IsDBNULL(t.No, '');
                setItemNo(ino);
                setUnitofMeasureCode(AccessData.IsDBNULL(t.BaseUnitofMeasure, ''));  
                setVersion(1);              
                (async () => {
                    let strSQL = `SELECT MAX(a.Version) MaxVer FROM [ViewProductionBOMHeader] a WHERE a.ItemNo =N'${ino}';`;
                    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
                    if (h) {
                        let list = h.value[0];
                        if (list) {
                            let item = list[0];
                            setVersion(AccessData.IsDBNULL(item.MaxVer,1));
                        }
                    }
                    await GetListItemUOM(ino);
                })();

            } 
        }


        // if(parseInt(type)===1){setRowID(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===2){setNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===6){setSearchName(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===8){setLowLevelCode(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===11){setStatus(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===12){setGroup(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===13){setPhaseCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===15){setActive(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===16){setLoginID(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===17){setRequire(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===18){setRoutingLinkCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===19){setUserID(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===20){setProductNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===21){setProductName(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===22){setAdjustDate(moment(value).format('yyyy-MM-DD HH:mm'));}
        // if(parseInt(type)===23){setAdjustPerson(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===24){setSystemDate(moment(value).format('yyyy-MM-DD HH:mm'));}
        // if(parseInt(type)===25){setFiberDiameter(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===26){setOverallDiameter(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===27){setTotalWeight(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===28){setNetweight(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===29){setBlock(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===30){setBlocked(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===31){setType(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===32){setSourceCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===33){setResponsibilityCenter(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===34){setStageCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===35){setProdOrderNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===36){setParentItemNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===37){setQuantity2(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===38){setDrawingCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===39){setDrawingDate(moment(value).format('yyyy-MM-DD HH:mm'));}
        // if(parseInt(type)===40){setLocationCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===41){setScrapQuantity(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===42){setPostingDate(moment(value).format('yyyy-MM-DD HH:mm'));}
        // if(parseInt(type)===43){setLastDateModified(moment(value).format('yyyy-MM-DD HH:mm'));}
        // if(parseInt(type)===44){setItemNo2(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===45){setAppliestoDocNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===46){setVariantCode(AccessData.IsDBNULL(value,''));}

       
    }

    const [RowID, setRowID] = useState(0);
    const [Status, setStatus] = useState(0);
    const [StatusName, setStatusName] = useState('');
    const [No, setNo] = useState('');
    const [Version, setVersion] = useState(0);
    const [Description, setDescription] = useState('');
    const [ItemNo, setItemNo] = useState('');
    const [UnitofMeasureCode, setUnitofMeasureCode] = useState('');
    const [FromDate, setFromDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [ToDate, setToDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [Blocked, setBlocked] = useState(0);
    const [BatchQuantity, setBatchQuantity] = useState(1);
    //const [VariantCode, setVariantCode] = useState('');
    
    //const [PhaseCode, setPhaseCode] = useState('');
    // const [SearchName, setSearchName] = useState('');
    // const [LowLevelCode, setLowLevelCode] = useState(0);
    // const [Group, setGroup] = useState('');
    // const [Active, setActive] = useState('');
    // const [LoginID, setLoginID] = useState('');
    // const [Require, setRequire] = useState('');
    // const [RoutingLinkCode, setRoutingLinkCode] = useState('');
    // const [UserID, setUserID] = useState('');
    // const [ProductNo, setProductNo] = useState('');
    // const [ProductName, setProductName] = useState('');
    // const [AdjustDate, setAdjustDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [AdjustPerson, setAdjustPerson] = useState('');
    // const [SystemDate, setSystemDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [FiberDiameter, setFiberDiameter] = useState(0);
    // const [OverallDiameter, setOverallDiameter] = useState(0);
    // const [TotalWeight, setTotalWeight] = useState(0);
    // const [Netweight, setNetweight] = useState(0);
    // const [Block, setBlock] = useState(0);
    // const [Type, setType] = useState(0);
    // const [SourceCode, setSourceCode] = useState('');
    // const [ResponsibilityCenter, setResponsibilityCenter] = useState('');
    // const [StageCode, setStageCode] = useState('');
    // const [ProdOrderNo, setProdOrderNo] = useState('');
    // const [ParentItemNo, setParentItemNo] = useState('');
    // const [Quantity2, setQuantity2] = useState('');
    // const [DrawingCode, setDrawingCode] = useState('');
    // const [DrawingDate, setDrawingDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [LocationCode, setLocationCode] = useState('');
    // const [ScrapQuantity, setScrapQuantity] = useState(0);
    // const [PostingDate, setPostingDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [LastDateModified, setLastDateModified] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [ItemNo2, setItemNo2] = useState('');
    // const [AppliestoDocNo, setAppliestoDocNo] = useState('');


  

    const OpenInfoDetail = (item,type) => {
        ResetValueColumn();
        setItemSelect(item);
        setTabview(type);
    }


    const [DataStatus, setDataStatus] = useState([]);
    const GetListDataInt = async () => {
        let strSQL = `SELECT d.[RowID],d.[Code],d.[Description],d.[Type],d.[YourReference],d.[Description2] 
                FROM [DataIntLookup] d 
                WHERE d.[YourReference] = N'mfgbom'
                ORDER BY d.[YourReference],d.[Type],d.[Code],d.[RowID];`;
        let h = null;
        h = await AccessData.GetDataTable(idsql, pwsql, strSQL);     
        if(h){
            let list = h.value[0];   
            if(list){
                let newdt2 = list.filter((item) => {
                    return parseInt(item.Type) === 0;
                }).map((item) => ({
                    label: item.Description,
                    value: parseInt(item.Code),
                    item: item
                }));
                setDataStatus(newdt2);
            }            
        }        
    }
    const [ListItem, setListItem] = useState([]);
    const GetListItem = async () =>{
        setLoading(true);
        let ffItemNo = "";
        let VATBusPostingGroup = "";
        let ffBlock = "0";
        let strSQL = " ";
        let Case = 0;
        strSQL = `EXECUTE [dbo].[GetListInfoItem] 
                    N'${ffItemNo}'
                    ,N'${VATBusPostingGroup}'
                    ,N'${ffBlock}'
                    ,${Case};`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0]; 
            if(list){
                let newdt2 = list.map((item) => ({
                    label: item.Name + " " + item.No, 
                    value: item.No,
                    item:item
                }));
                setListItem(newdt2);
            }  
        }
        setLoading(false); 
    }
    const [ListItemUOM, setListItemUOM] = useState([]);
    const GetListItemUOM = async (itemno) =>{
        setLoading(true);
        let l =await AccessData.GetListListUnitItem(idsql,pwsql,`AND i.[Item No_]= N'${itemno}'`);
        if(l){
            setListItemUOM(l.value[0]);
        }
        setLoading(false); 
    }

    // const [ListSourceCode, setListSourceCode] = useState([]);
    // const [ListRespon, setListRespon] = useState([]);


    const [colI,setColI]=useState([]);
    useEffect(() => {   
        (async () => {
            await GetListDef(1);
            await GetListDataInt();
            await GetListItem();
            // let OSc = "";
            // if (props.data.tb[0].SourceCode.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].SourceCode.toString(), 0); }
            // let h = await AccessData.GetListSourceCode(idsql, pwsql,OSc);
            // if(h){
            //     let l = h.value[0];
            //     setListSourceCode(l);
            // }
            // OSc = "";
            // if (props.data.tb[0].ResponsibilityCenter.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].ResponsibilityCenter.toString(), 0); }
            // h =await AccessData.GetListResponsibilityCenter(idsql, pwsql,OSc);
            // if(h){
            //     let l = h.value[0];
            //     setListRespon(l);
            // }

            let strI = "[No_],[Version],[Description],[Item No_],[Unit of Measure Code],[From Date],[To Date],[Batch Quantity],[Product No_],[LoginID],[UserID]";
            let I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "Production BOM Header", strI);
            setColI(I);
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
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1 overflow-x-hidden'>
            <div className='w-screen h-7 flex hover:underline hover:underline-offset-1'>
                <div className="w-full h-7 flex">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
            </div>
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className='flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                    <div className="flex flex-wrap w-screen items-center">
                        <Button type={5} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}}/>
                        {parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1 ? (
                           <Button type={4} {...props} item={null} hide={false} HandleButtonClick={OpenModalAdd} params={{}}/>   
                        ) : (null)}
                        {itemSelect && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1)? (
                            <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin'  onClick={() => { OpenInfoDetail(itemSelect,"d"); }}>
                                <BsInfo size={20} color='#fff'/>
                            </div>      
                        ) : (null)}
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
                                Title: ['Mã','Phiên bản','Sản phẩm','ĐVT','Slg đơn vị','Ghi chú','Ngày áp dụng','Ngày kết thúc','Đã khóa','Trạng thái','Người tạo','Ngày tạo','Người cập nhật','Ngày cập nhật'],
                                Column: ['No','Version','ItemName','UOMName','BatchQuantity','Description','FromDate','ToDate','Blocked','StatusName','LoginID','SystemDate','UserID','LastDateModified'],
                                ColumnType: ['','n|2','','','n|2','','d','d','checkbox|1','','','dt','','dt'],
                                ColumnClass: ['','','','','','','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','','','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Status','Status','Status','Status','Status','Status','Status','Status','Status','Status','Status'],
                                Logic: ['=','=','=','=','=','=','=','=','=','=','='],
                                ValueLogic: [2,3,4,5,6,7,8,9,104,404,100],
                                Style: ['trSt2','trSt2','trSt2','trSt2','trSt2','trSt2','trSt2','trSt2','trDeleted','trDeleted','trSt100']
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
                <>
                    <div className='flex flex-wrap content-start bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                        <div className="flex flex-wrap w-screen items-center py-2">
                            <div className='flex w-full'>
                                <div className='flex flex-wrap w-3/12'>
                                    <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}}/>                                                                        

                                    <div className="flex w-5 max-[599px]:w-0"></div>
                                    {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && parseInt(itemSelect.Blocked) === 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                        <Button type={2} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalEdit} params={{}}/>
                                    ) : (<></>)}
                                    {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && parseInt(itemSelect.Blocked) === 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                        <Button type={3} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalDelete} params={{}}/>
                                    ) : (<></>)}
                                </div>
                                {itemSelect ? (
                                    <div className='flex flex-wrap w-9/12 px-1 justify-end items-center'>                                        
                                        {parseInt(itemSelect.RowID) > 0 && (parseInt(itemSelect.Status) === 2 || parseInt(itemSelect.Status) === 4) && parseInt(itemSelect.Blocked) === 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Mở lại"} HandleButtonClick={ReOpen} params={{ bgstyle1: "hover:bg-gray-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)}
                                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && parseInt(itemSelect.Status) < 2 && parseInt(itemSelect.Blocked) === 0 ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Xác nhận"} HandleButtonClick={ReleaseBOM} params={{ bgstyle1: "hover:bg-gray-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)}
                                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && parseInt(itemSelect.Status) === 2  && parseInt(itemSelect.Blocked) === 0 ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Phê duyệt"} HandleButtonClick={ApproveBOM} params={{ bgstyle1: "hover:bg-green-200", titlestyle: "text-green-800 font-medium" }} />
                                        ) : (<></>)}
                                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && parseInt(itemSelect.Status) > 1 && parseInt(itemSelect.Status)!==104 && parseInt(itemSelect.Blocked) === 0 ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Khóa"} HandleButtonClick={Block} params={{ bgstyle1: "hover:bg-gray-400", titlestyle: "font-medium" }} />
                                        ) : (<></>)}
                                    </div>
                                ) : (<></>)}
                            </div>
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"[#" + itemSelect.No + "] (ver " + itemSelect.Version +")" } params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "text-sm font-medium text-blue-800 max-[450px]:text-[11px] text-ellipsis whitespace-nowrap" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full px-1 max-[799px]:w-screen py-2 border border-t-0 border-blue-200">
                                            <RowInput valueinput={itemSelect.ItemNo + " " + itemSelect.ItemName} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 5, kind: 'textarea', id: 'RowI5', mode: '', 
                                                title: 'Sản phẩm', bgstyle1: 'flex md:items-end mb-1 w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full', bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.UOMName} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 7, kind: 'lable', id: 'RowI7', mode: '', 
                                                title: 'ĐVT', bgstyle1: 'flex md:items-end mb-1 w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full',  bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1' }} />
                                            <RowInput valueinput={AccessData.FormatCurrency(itemSelect.BatchQuantity,2,",")} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 14, kind: 'lable', id: 'RowI14', mode: '', 
                                                title: 'Slg đơn vị', bgstyle1: 'flex md:items-end mb-1 w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full',  bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1' }} />
                                            {/* <RowInput valueinput={itemSelect.Version} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 3, kind: 'lable', id: 'RowI3', mode: '', 
                                                title: 'Phiên bản', bgstyle1: 'flex md:items-end mb-1 w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full',  bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1' }} /> */}
                                            <RowInput valueinput={itemSelect.Description} List={null} type={0} params={{readOnly: true, allowClear: false, type: 4, kind: 'textarea', id: 'RowI4', mode: '',
                                                title: 'Ghi chú', bgstyle1: 'flex md:items-end mb-1 w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full',  bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={moment(itemSelect.FromDate).format('DD/MM/yyyy') } List={null} type={0} params={{readOnly: true, allowClear: false, type: 9, kind: 'lable', id: 'RowI9', mode: '',
                                                title: 'Ngày áp dụng', bgstyle1: 'flex md:items-end mb-1 w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full',  bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1' }} />
                                            <RowInput valueinput={moment(itemSelect.ToDate).format('DD/MM/yyyy')} List={null} type={0} params={{readOnly: true, allowClear: false, type: 10, kind: 'lable', id: 'RowI10', mode: '',
                                                title: 'Ngày kết thúc', bgstyle1: 'flex md:items-end mb-1 w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full',  bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1' }} />
                                            {parseInt(itemSelect.Blocked) === 1 ?
                                                <RowInput valueinput={""} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 30, kind: 'checkboxed', id: 'RowI311', mode: '', 
                                                    title: 'Khóa', bgstyle1: 'flex md:items-end mb-1 w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full',  bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: '',cbcolor:"" }} />
                                                :
                                                <RowInput valueinput={""} List={null} type={0} params={{
                                                    readOnly: true, allowClear: false, type: 30, kind: 'lable', id: 'RowI311', mode: '',
                                                    title: 'Khóa', bgstyle1: 'flex md:items-end mb-1 w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full', bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1'
                                                }} />
                                            }
                                            <RowInput valueinput={itemSelect.StatusName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 2, kind: 'lable', id: 'RowI33', mode: '', 
                                                title: 'Trạng thái', bgstyle1: "flex md:items-end mb-1 w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 border-[#d6d6d6] border-b", 
                                                inputstyle: `text-[13px] mb-1 md:mb-0 font-medium block px-2 py-1 w-auto rounded-sm ${parseInt(itemSelect.Status) === 104 ? "BoxSt404" :
                                                    (parseInt(itemSelect.Status) === 100 ? "BoxSt100" : ((parseInt(itemSelect.Status) === 2 ? "BoxSt2" : ((parseInt(itemSelect.Status) === 3 ? "BoxSt3" :
                                                        ((parseInt(itemSelect.Status) === 4 ? "BoxSt4" : (parseInt(itemSelect.Status) === 104 ? "BoxSt404" : (parseInt(itemSelect.Status) === 105 ? "BoxSt105" : (""))))))))))}`}} />
                                            <RowInput valueinput={itemSelect.LoginID +" " + moment(itemSelect.PostingDate).format('DD/MM/yyyy HH:mm')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 16, kind: 'lable', id: 'RowI16', mode: '',
                                                title: 'Thông tin tạo', bgstyle1: 'flex md:items-end mb-1 w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full',  bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1' }} />
                                            <RowInput valueinput={itemSelect.UserID +" " + moment(itemSelect.LastDateModified).format('DD/MM/yyyy HH:mm')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 19, kind: 'lable', id: 'RowI19', mode: '', 
                                                title: 'Cập nhật', bgstyle1: 'flex md:items-end mb-1 w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full', bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1' }} />
                                            <>
                                                {/* <RowInput valueinput={itemSelect.RowID} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={RowID} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:1,kind:'int',kind:',a.[RowID] RowID'	,id:'RowI<RowInput valueinput={RowID} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:1,kind:'int'',mode:'',title:'RowID',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.No} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={No} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:2,kind:'input',kind:',a.[No_] No'	,id:'RowI<RowInput valueinput={No} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:2,kind:'input'',mode:'',title:'No',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.SearchName} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={SearchName} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:6,kind:'input',kind:',a.[Search Name] SearchName'	,id:'RowI<RowInput valueinput={SearchName} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:6,kind:'input'',mode:'',title:'SearchName',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.LowLevelCode} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={LowLevelCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:8,kind:'int',kind:',a.[Low-Level Code] LowLevelCode'	,id:'RowI<RowInput valueinput={LowLevelCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:8,kind:'int'',mode:'',title:'LowLevelCode',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.Status} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={Status} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:11,kind:'int',kind:',a.[Status] Status'	,id:'RowI<RowInput valueinput={Status} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:11,kind:'int'',mode:'',title:'Status',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.Group} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={Group} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:12,kind:'input',kind:',a.[Group] Group'	,id:'RowI<RowInput valueinput={Group} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:12,kind:'input'',mode:'',title:'Group',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.PhaseCode} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={PhaseCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:13,kind:'input',kind:',a.[Phase Code] PhaseCode'	,id:'RowI<RowInput valueinput={PhaseCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:13,kind:'input'',mode:'',title:'PhaseCode',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.Active} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={Active} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:15,kind:'varchar',kind:',a.[Active] Active'	,id:'RowI<RowInput valueinput={Active} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:15,kind:'varchar'',mode:'',title:'Active',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.Require} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={Require} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:17,kind:'input',kind:',a.[Require] Require'	,id:'RowI<RowInput valueinput={Require} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:17,kind:'input'',mode:'',title:'Require',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.RoutingLinkCode} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={RoutingLinkCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:18,kind:'input',kind:',a.[Routing Link Code] RoutingLinkCode'	,id:'RowI<RowInput valueinput={RoutingLinkCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:18,kind:'input'',mode:'',title:'RoutingLinkCode',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.ProductNo} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={ProductNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:20,kind:'input',kind:',a.[Product No_] ProductNo'	,id:'RowI<RowInput valueinput={ProductNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:20,kind:'input'',mode:'',title:'ProductNo',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.ProductName} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={ProductName} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:21,kind:'input',kind:',a.[Product Name] ProductName'	,id:'RowI<RowInput valueinput={ProductName} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:21,kind:'input'',mode:'',title:'ProductName',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.AdjustDate} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={AdjustDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:22,kind:'datetime',kind:',a.[Adjust Date] AdjustDate'	,id:'RowI<RowInput valueinput={AdjustDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:22,kind:'datetime'',mode:'',title:'AdjustDate',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.AdjustPerson} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={AdjustPerson} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:23,kind:'input',kind:',a.[Adjust Person] AdjustPerson'	,id:'RowI<RowInput valueinput={AdjustPerson} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:23,kind:'input'',mode:'',title:'AdjustPerson',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.SystemDate} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={SystemDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:24,kind:'datetime',kind:',a.[System Date] SystemDate'	,id:'RowI<RowInput valueinput={SystemDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:24,kind:'datetime'',mode:'',title:'SystemDate',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.FiberDiameter} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={FiberDiameter} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:25,kind:'decimal',kind:',a.[Fiber Diameter] FiberDiameter'	,id:'RowI<RowInput valueinput={FiberDiameter} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:25,kind:'decimal'',mode:'',title:'FiberDiameter',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.OverallDiameter} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={OverallDiameter} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:26,kind:'decimal',kind:',a.[Overall Diameter] OverallDiameter'	,id:'RowI<RowInput valueinput={OverallDiameter} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:26,kind:'decimal'',mode:'',title:'OverallDiameter',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.TotalWeight} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={TotalWeight} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:27,kind:'decimal',kind:',a.[Total Weight] TotalWeight'	,id:'RowI<RowInput valueinput={TotalWeight} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:27,kind:'decimal'',mode:'',title:'TotalWeight',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.Netweight} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={Netweight} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:28,kind:'decimal',kind:',a.[Netweight] Netweight'	,id:'RowI<RowInput valueinput={Netweight} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:28,kind:'decimal'',mode:'',title:'Netweight',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.Block} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={Block} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:29,kind:'int',kind:',a.[Block] Block'	,id:'RowI<RowInput valueinput={Block} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:29,kind:'int'',mode:'',title:'Block',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.Type} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={Type} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:31,kind:'int',kind:',a.[Type] Type'	,id:'RowI<RowInput valueinput={Type} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:31,kind:'int'',mode:'',title:'Type',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.SourceCode} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={SourceCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:32,kind:'input',kind:',a.[Source Code] SourceCode'	,id:'RowI<RowInput valueinput={SourceCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:32,kind:'input'',mode:'',title:'SourceCode',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.ResponsibilityCenter} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={ResponsibilityCenter} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:33,kind:'input',kind:',a.[Responsibility Center] ResponsibilityCenter'	,id:'RowI<RowInput valueinput={ResponsibilityCenter} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:33,kind:'input'',mode:'',title:'ResponsibilityCenter',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.StageCode} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={StageCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:34,kind:'input',kind:',a.[Stage Code] StageCode'	,id:'RowI<RowInput valueinput={StageCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:34,kind:'input'',mode:'',title:'StageCode',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.ProdOrderNo} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={ProdOrderNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:35,kind:'input',kind:',a.[Prod_ Order No_] ProdOrderNo'	,id:'RowI<RowInput valueinput={ProdOrderNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:35,kind:'input'',mode:'',title:'ProdOrderNo',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.ParentItemNo} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={ParentItemNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:36,kind:'input',kind:',a.[Parent Item No_] ParentItemNo'	,id:'RowI<RowInput valueinput={ParentItemNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:36,kind:'input'',mode:'',title:'ParentItemNo',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.Quantity2} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={Quantity2} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:37,kind:'input',kind:',a.[Quantity 2] Quantity2'	,id:'RowI<RowInput valueinput={Quantity2} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:37,kind:'input'',mode:'',title:'Quantity2',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.DrawingCode} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={DrawingCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:38,kind:'input',kind:',a.[Drawing Code] DrawingCode'	,id:'RowI<RowInput valueinput={DrawingCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:38,kind:'input'',mode:'',title:'DrawingCode',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.DrawingDate} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={DrawingDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:39,kind:'datetime',kind:',a.[Drawing Date] DrawingDate'	,id:'RowI<RowInput valueinput={DrawingDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:39,kind:'datetime'',mode:'',title:'DrawingDate',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.LocationCode} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={LocationCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:40,kind:'input',kind:',a.[Location Code] LocationCode'	,id:'RowI<RowInput valueinput={LocationCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:40,kind:'input'',mode:'',title:'LocationCode',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.ScrapQuantity} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={ScrapQuantity} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:41,kind:'decimal',kind:',a.[Scrap Quantity] ScrapQuantity'	,id:'RowI<RowInput valueinput={ScrapQuantity} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:41,kind:'decimal'',mode:'',title:'ScrapQuantity',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.ItemNo2} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={ItemNo2} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:44,kind:'input',kind:',a.[Item No_ 2] ItemNo2'	,id:'RowI<RowInput valueinput={ItemNo2} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:44,kind:'input'',mode:'',title:'ItemNo2',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.AppliestoDocNo} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={AppliestoDocNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:45,kind:'input',kind:',a.[Applies-to Doc_ No_] AppliestoDocNo'	,id:'RowI<RowInput valueinput={AppliestoDocNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:45,kind:'input'',mode:'',title:'AppliestoDocNo',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
                                                    <RowInput valueinput={itemSelect.VariantCode} List={null} type={0} params={{readOnly:true,allowClear:false,type:<RowInput valueinput={VariantCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:46,kind:'input',kind:',a.[Variant Code] VariantCode'	,id:'RowI<RowInput valueinput={VariantCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:46,kind:'input'',mode:'',title:'VariantCode',bgstyle1:''div1 ',bgstyle2:'w-1/3 px-1 max-[450px]:w-full', titlestyle:'', bgstyle3:'divinputstyle3 '	,borderfull:'',inputstyle:'inputstyle1'}}/>
*/}
                                            </>
                                        </div>
                                    }
                                />
                            ) : (<></>)}
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"Danh sách vật tư"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <ProductionBOMLine type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} />
                                        </div>
                                    }/>
                            ) : (<></>)}
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"Danh sách phân rã vật tư"} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <ProductionBOMMatrix type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} />
                                        </div>
                                    }/>
                            ) : (<></>)}
                        </div>
                    </div>
                </>
            ) : (null)} 
            {showModal === true && showNotic === false && loading === false ? (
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
                    <div className="classnotic opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)}
            {loading === true ? (
                <>
                    <Loading />
                </>
            ) : (null)}
        </div>
    );
}

