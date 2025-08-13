import { useState, useEffect } from "react";
import AccessData from '../../../../AccessData/AccessData';
// import logocmp from '../../Assets/Logo.png';
// import { TfiMenu } from "react-icons/tfi";
// import {MdOutlineCheckBox} from "react-icons/md";
import { GrClose } from "react-icons/gr";
//import {TfiFilter} from "react-icons/tfi";
// import { FaPlus } from "react-icons/fa";
// import { MdOutlineLockReset } from "react-icons/md";
// import { MdKeyboardDoubleArrowUp } from "react-icons/md";
// import { MdKeyboardDoubleArrowDown } from "react-icons/md";
import {BsSearch} from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsInfo } from "react-icons/bs";
import {RiEdit2Line} from "react-icons/ri";
// import { FaPlus } from "react-icons/fa";
import { IoIosTrash } from "react-icons/io";
//import moment from "moment";
import Pagination from "../../../Views/Pagination/Pagination";
// import { BsFillFlagFill } from "react-icons/bs";
// import AccessData from "../../../AccessData/AccessData";
// import { useNavigate} from "react-router-dom";
// import { debounce } from "lodash";
// import Loading2 from '../../../Assets/Loading2.gif';
import { debounce } from "lodash";
import RowInput from "../../../Views/RowInput/RowInput";
import Button from "../../../Views/Button/Button";
import { Loading } from "../../../Common";
import InputSearchList from "../../../Views/RowInput/InputSearchList";
import { TableAutomatic } from "../../../Common/TableAutomatic";

export default function SuggestedProductionPlanLine(props) {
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
        if (type === 1) {  
            ResetValueColumn();
            (async () => { 
                await GetListItem();
            })();
        } else if (type === 2||type === 22) {
            if(item){
                setRowID(AccessData.IsDBNULL(item.RowID, 0));
                setItemNo(AccessData.IsDBNULL(item.ItemNo, ''));
                //setItemName(AccessData.IsDBNULL(item.ItemName, ''));
                setUnitofMeasureCode(AccessData.IsDBNULL(item.UnitofMeasureCode, ''));
                setQuantity(AccessData.IsDBNULL(item.Quantity, 0));
                setProductionBOMNo(AccessData.IsDBNULL(item.ProductionBOMNo, ''));
                setProductionBomVersionCode(AccessData.IsDBNULL(item.ProductionBomVersionCode, 0));
                //setQuantityPrepared(AccessData.IsDBNULL(item.QuantityPrepared, 0));
                setRemainingQuantity(AccessData.IsDBNULL(item.RemainingQuantity, 0));
                setDescription(AccessData.IsDBNULL(item.Description, ''));
                setQtyperUnitofMeasure(AccessData.IsDBNULL(item.QtyperUnitofMeasure, 0));

                // setLineNo(AccessData.IsDBNULL(item.LineNo, 0));
                // setDocumentNo(AccessData.IsDBNULL(item.DocumentNo, ''));
                // setItemName(AccessData.IsDBNULL(item.ItemName, ''));
                // setQuantityApproved(AccessData.IsDBNULL(item.QuantityApproved, 0));
                // setDiliveryDate(moment(item.DiliveryDate).format('yyyy-MM-DD HH:mm'));
                // setStatus(AccessData.IsDBNULL(item.Status, 0));
                // setTechnicalStandards(AccessData.IsDBNULL(item.TechnicalStandards, ''));
                // setTechnicalDocs(AccessData.IsDBNULL(item.TechnicalDocs, ''));
                // setQtyperUnitofMeasure(AccessData.IsDBNULL(item.QtyperUnitofMeasure, 0));
                // setRoutingNo(AccessData.IsDBNULL(item.RoutingNo, ''));
                // setStageCode(AccessData.IsDBNULL(item.StageCode, ''));
                // setInventoryQuantity(AccessData.IsDBNULL(item.InventoryQuantity, 0));
                // setWorkingStep(AccessData.IsDBNULL(item.WorkingStep, 0));
                // setEndWorkingStep(AccessData.IsDBNULL(item.EndWorkingStep, 0));
                // setOriginallyOrderedNo(AccessData.IsDBNULL(item.OriginallyOrderedNo, ''));
                // setProdOrderNo(AccessData.IsDBNULL(item.ProdOrderNo, ''));
                // setLotNo(AccessData.IsDBNULL(item.LotNo, ''));
                // setVariantCode(AccessData.IsDBNULL(item.VariantCode, ''));
                // setProduction(AccessData.IsDBNULL(item.Production, 0));
                // setStartingDate(moment(item.StartingDate).format('yyyy-MM-DD HH:mm'));
                // setEndingDate(moment(item.EndingDate).format('yyyy-MM-DD HH:mm'));
                // setFinishedDate(moment(item.FinishedDate).format('yyyy-MM-DD HH:mm'));
                // setLastDateModified(moment(item.LastDateModified).format('yyyy-MM-DD HH:mm'));
                // setCostAmount(AccessData.IsDBNULL(item.CostAmount, 0));
                // setQtytoShipBase(AccessData.IsDBNULL(item.QtytoShipBase, 0));
                // setItemNo2(AccessData.IsDBNULL(item.ItemNo2, ''));
                // setUnitCost(AccessData.IsDBNULL(item.UnitCost, 0));

                (async () => {
                    await GetListBOM(AccessData.IsDBNULL(item.ItemNo,'')); 
                    await GetListItem();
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
        else if(typeModal===1 || typeModal===2){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                     <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap px-1">
                        {typeModal===1?
                            <div className='flex items-center mb-2 w-full'>
                                <RowInput valueinput={ItemNo} List={ListItem} type={0} params={{ readOnly:typeModal === 22 ? true : false, allowClear: false, type: 2, kind: 'selectwitem', id: 'RowI2', mode: '',showSearch:true, 
                                    title: 'Mã',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        :<></>}
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={UnitofMeasureCode} List={ListItemUOM} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 6, kind: 'selectwitem', id: 'RowI6', mode: '', 
                                title: 'ĐVT',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={Quantity} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 7, kind: 'decimal', id: 'RowI7', mode: '',
                                title: 'Số lượng',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2 text-right' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={Description} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 10, kind: 'textarea', id: 'RowI10', mode: '', 
                                title: 'Ghi chú', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ProductionBOMNo} List={ListBOM} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 15, kind: 'selectwitem', id: 'RowI15', mode: '', 
                                title: 'Mã BOM', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ProductionBomVersionCode} List={ListBOMVersion} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 33, kind: 'select', id: 'RowI33', mode: '', 
                                title: 'Phiên bản BOM', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={QtyperUnitofMeasure} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 6, kind: 'decimal', id: 'RowI6', mode: '', 
                                title: 'Quy đổi ĐVT',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2 text-right' }} HandlerChange={HandlerRowInputChange} /></div>
                        <>
                            {/* <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={RowID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 1, kind: 'int', id: 'RowI1', mode: '', title: 'RowID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LineNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 3, kind: 'int', id: 'RowI3', mode: '', title: 'Line No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={DocumentNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 4, kind: 'input', id: 'RowI4', mode: '', title: 'Document No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ItemName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 5, kind: 'input', id: 'RowI5', mode: '', title: 'Item Name', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={QuantityApproved} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 8, kind: 'decimal', id: 'RowI8', mode: '', title: 'Quantity Approved', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={DiliveryDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 9, kind: 'datetime', id: 'RowI9', mode: '', title: 'Dilivery Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Status} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 11, kind: 'int', id: 'RowI11', mode: '', title: 'Status', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={TechnicalStandards} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 12, kind: 'input', id: 'RowI12', mode: '', title: 'Technical Standards', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={TechnicalDocs} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 13, kind: 'input', id: 'RowI13', mode: '', title: 'Technical Docs', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={QtyperUnitofMeasure} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 14, kind: 'decimal', id: 'RowI14', mode: '', title: 'Qty_ per Unit of Measure', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={RoutingNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 16, kind: 'input', id: 'RowI16', mode: '', title: 'Routing No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={StageCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 17, kind: 'input', id: 'RowI17', mode: '', title: 'Stage Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={QuantityPrepared} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 18, kind: 'decimal', id: 'RowI18', mode: '', title: 'Quantity Prepared', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={RemainingQuantity} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 19, kind: 'decimal', id: 'RowI19', mode: '', title: 'Remaining Quantity', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={InventoryQuantity} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 20, kind: 'decimal', id: 'RowI20', mode: '', title: 'Inventory Quantity', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={WorkingStep} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 21, kind: 'int', id: 'RowI21', mode: '', title: 'Working Step', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={EndWorkingStep} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 22, kind: 'int', id: 'RowI22', mode: '', title: 'End Working Step', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={OriginallyOrderedNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 23, kind: 'input', id: 'RowI23', mode: '', title: 'Originally Ordered No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ProdOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 24, kind: 'input', id: 'RowI24', mode: '', title: 'Prod_ Order No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LotNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 25, kind: 'input', id: 'RowI25', mode: '', title: 'Lot No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={VariantCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 26, kind: 'input', id: 'RowI26', mode: '', title: 'Variant Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Production} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 27, kind: 'int', id: 'RowI27', mode: '', title: 'Production', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={StartingDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 28, kind: 'datetime', id: 'RowI28', mode: '', title: 'Starting Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={EndingDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 29, kind: 'datetime', id: 'RowI29', mode: '', title: 'Ending Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={FinishedDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 30, kind: 'datetime', id: 'RowI30', mode: '', title: 'Finished Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LastDateModified} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 31, kind: 'datetime', id: 'RowI31', mode: '', title: 'Last Date Modified', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={CostAmount} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 32, kind: 'decimal', id: 'RowI32', mode: '', title: 'Cost Amount', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={QtytoShipBase} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 34, kind: 'decimal', id: 'RowI34', mode: '', title: 'Qty_ to Ship (Base)', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ItemNo2} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 35, kind: 'input', id: 'RowI35', mode: '', title: 'Item No_ 2', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={UnitCost} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 36, kind: 'decimal', id: 'RowI36', mode: '', title: 'Unit Cost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div> */}
                        </>  
                    </div>
                    <div className="footerModal">
                        {parseInt(RowID) < 1 && ItemNo !== "" && typeModal === 1 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
                                Thêm mới
                            </button>
                        ) : (<></>)}
                        {parseInt(RowID) > 0 && typeModal === 2 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
                                Cập nhật
                            </button>
                        ) : (<></>)} 
                    </div>
                </div>
            );
        }
        else if(typeModal===104){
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
                            type="button" onClick={debounce(() => {Delete(itemSelect)},500)}>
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
                            onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal2 flex flexjustify-center items-center  max-w-2xl md:w-screen flex-wrap">
                        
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
    const ReturnNotic = () => {
        if (typeNotic === 0 || typeNotic === 1) {
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWNotic === 'e' ? ("bg-[#ff0000]") : (typeWNotic === 'w' ? ("bg-[#fab237]") : (typeWNotic === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg max-[700px]:text-sm font-bold ${typeWNotic !== '' ? ("text-[#fff]") : (null)}`}>{titleNotic}</h3>
                        {typeNotic === 1 ? (
                            <button className="btnCloseModal"
                                onClick={() => { CloseNotic(); props.HandlerWorkingLine(0); }}> <GrClose size={18} color={typeNotic !== '' ? ("#fff") : ("#787878")} />
                            </button>
                        ) : (
                            <button className="btnCloseModal"
                                onClick={() => CloseNotic()}> <GrClose size={18} color={typeNotic !== '' ? ("#fff") : ("#787878")} />
                            </button>
                        )}
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentNotic}
                        </p>
                    </div>
                    <div className="footerModal">
                        {typeNotic === 1 ? (
                            <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={() => { CloseNotic(); props.HandlerWorkingLine(0); }}>
                                Close
                            </button>
                        ) : (
                            <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={() => CloseNotic()}>
                                Close
                            </button>
                        )}

                    </div>
                </div>
            );
        }
    }
    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }
    const ResetValueColumn = () => { 
        //let now = moment(new Date()).format('yyyy-MM-DD');
        setRowID(0);
        setItemNo('');
        //setItemName('');
        setUnitofMeasureCode('');
        setQuantity(0);
        setDescription('');
        setProductionBOMNo('');
        setProductionBomVersionCode(0);
        //setQuantityPrepared(0);
        setRemainingQuantity(0);
        setQtyperUnitofMeasure(0);

        // setLineNo(0);
        // setDocumentNo('');
        // setItemName('');
        // setQuantityApproved(0);
        // setDiliveryDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setStatus(0);
        // setTechnicalStandards('');
        // setTechnicalDocs('');
        // setQtyperUnitofMeasure(0);
        // setRoutingNo('');
        // setStageCode('');
        // setInventoryQuantity(0);
        // setWorkingStep(0);
        // setEndWorkingStep(0);
        // setOriginallyOrderedNo('');
        // setProdOrderNo('');
        // setLotNo('');
        // setVariantCode('');
        // setProduction(0);
        // setStartingDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setEndingDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setFinishedDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setLastDateModified(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setCostAmount(0);
        // setQtytoShipBase(0);
        // setItemNo2('');
        // setUnitCost(0);
        setItemSelect([]);
    }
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
        let strSQL = `SELECT * 
FROM [ViewSuggestedProductionPlanLine] a 
WHERE a.[DocumentNo]=N'${AccessData.IsDBNULL(header.No)}' 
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

    const [RowID, setRowID] = useState(0);
    const [ItemNo, setItemNo] = useState('');
    const [UnitofMeasureCode, setUnitofMeasureCode] = useState('');
    const [Quantity, setQuantity] = useState(0);
    const [ProductionBOMNo, setProductionBOMNo] = useState('');
    const [ProductionBomVersionCode, setProductionBomVersionCode] = useState(0);
    const [Description, setDescription] = useState('');
    //const [QuantityPrepared, setQuantityPrepared] = useState(0);
    const [RemainingQuantity, setRemainingQuantity] = useState(0);
    const [QtyperUnitofMeasure, setQtyperUnitofMeasure] = useState(0);
    //const [ItemName, setItemName] = useState('');

    // const [LineNo, setLineNo] = useState(0);
    // const [DocumentNo, setDocumentNo] = useState('');
    // const [ItemName, setItemName] = useState('');
    // const [QuantityApproved, setQuantityApproved] = useState(0);
    // const [DiliveryDate, setDiliveryDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [Status, setStatus] = useState(0);
    // const [TechnicalStandards, setTechnicalStandards] = useState('');
    // const [TechnicalDocs, setTechnicalDocs] = useState('');
    // const [RoutingNo, setRoutingNo] = useState('');
    // const [StageCode, setStageCode] = useState('');
    // const [InventoryQuantity, setInventoryQuantity] = useState(0);
    // const [WorkingStep, setWorkingStep] = useState(0);
    // const [EndWorkingStep, setEndWorkingStep] = useState(0);
    // const [OriginallyOrderedNo, setOriginallyOrderedNo] = useState('');
    // const [ProdOrderNo, setProdOrderNo] = useState('');
    // const [LotNo, setLotNo] = useState('');
    // const [VariantCode, setVariantCode] = useState('');
    // const [Production, setProduction] = useState(0);
    // const [StartingDate, setStartingDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [EndingDate, setEndingDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [FinishedDate, setFinishedDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [LastDateModified, setLastDateModified] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [CostAmount, setCostAmount] = useState(0);
    // const [QtytoShipBase, setQtytoShipBase] = useState(0);
    // const [ItemNo2, setItemNo2] = useState('');
    // const [UnitCost, setUnitCost] = useState(0);



    


    const HandlerRowInputChange = (value,type,item) => {     
        if (parseInt(type) === 2) { 
            if(item){  
                let t=item.item; 
                let ino = AccessData.IsDBNULL(t.No, '');
                setItemNo(ino);
                setUnitofMeasureCode(AccessData.IsDBNULL(t.BaseUnitofMeasure, ''));
                setQtyperUnitofMeasure(AccessData.IsDBNULL(t.BaseQtyper, 0));
                //setQuantityPrepared(0);
                setRemainingQuantity(0); 
                (async () => {
                    await GetListBOM(ino);
                    await GetListItemUOM(ino);
                })();
            }            
        }
        else if (parseInt(type) === 6) { 
            if(item){  
                let t=item.item; 
                setUnitofMeasureCode(AccessData.IsDBNULL(t.Code, ''));
                setQtyperUnitofMeasure(AccessData.IsDBNULL(t.QtyperUnitofMeasure, 0));
            }
        }
        else if (parseInt(type) === 7) { 
            let qty = AccessData.IsDBNULL(value, 0);
            if(qty < 0){
                qty = 0;
            }
            setQuantity(qty); 
            //setQuantityPrepared(0);
            setRemainingQuantity(qty); 

        }
        else if (parseInt(type) === 10) { setDescription(AccessData.IsDBNULL(value, '')); }
        else if (parseInt(type) === 15) { 
            if(item){  
                let t=item.item; 
                setProductionBOMNo(AccessData.IsDBNULL(t.Code, '')); 
                setProductionBomVersionCode(AccessData.IsDBNULL(t.Version, ''));
                let newdt3 = ListBOM.filter((item) => {
                    return AccessData.IsDBNULL(t.Code, '')===item.value;
                }).map((item) => ({
                    label: "Ver " +item.item.Version,
                    value: item.item.Version,
                    item: item
                }));
                setListBOMVersion(newdt3);
            }
        }
        else if (parseInt(type) === 33) { setProductionBomVersionCode(AccessData.IsDBNULL(value, 0)); }
        
        

        // if (parseInt(type) === 1) { setRowID(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 3) { setLineNo(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 4) { setDocumentNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 5) { setItemName(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 8) { setQuantityApproved(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 9) { setDiliveryDate(moment(value).format('yyyy-MM-DD HH:mm')); }
        // if (parseInt(type) === 11) { setStatus(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 12) { setTechnicalStandards(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 13) { setTechnicalDocs(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 14) { setQtyperUnitofMeasure(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 16) { setRoutingNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 17) { setStageCode(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 18) { setQuantityPrepared(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 19) { setRemainingQuantity(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 20) { setInventoryQuantity(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 21) { setWorkingStep(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 22) { setEndWorkingStep(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 23) { setOriginallyOrderedNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 24) { setProdOrderNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 25) { setLotNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 26) { setVariantCode(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 27) { setProduction(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 28) { setStartingDate(moment(value).format('yyyy-MM-DD HH:mm')); }
        // if (parseInt(type) === 29) { setEndingDate(moment(value).format('yyyy-MM-DD HH:mm')); }
        // if (parseInt(type) === 30) { setFinishedDate(moment(value).format('yyyy-MM-DD HH:mm')); }
        // if (parseInt(type) === 31) { setLastDateModified(moment(value).format('yyyy-MM-DD HH:mm')); }
        // if (parseInt(type) === 32) { setCostAmount(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 34) { setQtytoShipBase(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 35) { setItemNo2(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 36) { setUnitCost(AccessData.IsDBNULL(value, 0)); }

        
    }
   
    const AddNewRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';  
        if(!header || AccessData.IsDBNULL(header.No,""),""){
            check = 1;
            error += "Chưa chọn số chứng từ để thêm\r\n";
        } 
        if(parseInt(header.Status)>1){
            check = 1;
            error += "Trạng thái dữ liệu không thể thêm mới.\r\n";
        }       
        if (parseInt(ItemNo.length) < 1) {
            check = 1;
            error += "Chưa chọn mã hàng hóa, sản phẩm.\r\n";
        }else{
            if(listDef){
                const dt = listDef.filter((item) => {return item.ItemNo===ItemNo});
                if(dt.length>0){
                    check = 1;
                    error += "Dữ liệu "+ItemNo+" đã tồn tại trong danh sách, không thể thêm tiếp.\r\n";
                }
            }
        }
        if (parseInt(UnitofMeasureCode.length) < 1) {
            check = 1;
            error += "Chưa chọn đơn vị tính mã hàng hóa, sản phẩm.\r\n";
        }
        if(parseInt(QtyperUnitofMeasure)<=0){
            check = 1;
            error += "Chưa khai báo số lượng quy đổi của đơn vị tính.\r\n";
        } 
        if(parseInt(Quantity)<1 || parseInt(RemainingQuantity)<1){
            check = 1;
            error += "Số lượng nhỏ hơn bằng 0.\r\n";
        } 
        if(parseInt(Description.length)>100){
            check = 1;
            error += "Ghi chú không được vượt quá 100 ký tự.\r\n";
        }          
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = colI.value[0];
            sql = sql.replaceAll('_0Item No_0_', AccessData.IsDBNULL(ItemNo, ''));
            sql = sql.replaceAll('_0Document No_0_', AccessData.IsDBNULL(header.No, ''));
            sql = sql.replaceAll('_0Unit of Measure Code0_', AccessData.IsDBNULL(UnitofMeasureCode, ''));
            sql = sql.replaceAll('_0Qty_ per Unit of Measure0_', AccessData.IsDBNULL(QtyperUnitofMeasure, 0));
            sql = sql.replaceAll('_0Description0_', AccessData.IsDBNULL(Description, ''));
            sql = sql.replaceAll('_0Production BOM No_0_', AccessData.IsDBNULL(ProductionBOMNo, ''));
            sql = sql.replaceAll('_0Quantity0_', AccessData.IsDBNULL(Quantity, 0));
            sql = sql.replaceAll('_0Remaining Quantity0_', AccessData.IsDBNULL(Quantity, 0));
            sql = sql.replaceAll('_0Production Bom Version Code0_', AccessData.IsDBNULL(ProductionBomVersionCode, 0));


            //sql = sql.replaceAll('_0Qty_ to Ship (Base)0_', AccessData.IsDBNULL(QtytoShipBase, 0));
            // sql = sql.replaceAll('_0RowID0_', AccessData.IsDBNULL(RowID, 0));
            // sql = sql.replaceAll('_0Line No_0_', AccessData.IsDBNULL(LineNo, 0));
            // sql = sql.replaceAll('_0Item Name0_', AccessData.IsDBNULL(ItemName, ''));
            // sql = sql.replaceAll('_0Quantity Approved0_', AccessData.IsDBNULL(QuantityApproved, 0));
            // sql = sql.replaceAll('_0Dilivery Date0_', moment(DiliveryDate).format('yyyy-MM-DD HH:mm'));
            // sql = sql.replaceAll('_0Status0_', AccessData.IsDBNULL(Status, 0));
            // sql = sql.replaceAll('_0Technical Standards0_', AccessData.IsDBNULL(TechnicalStandards, ''));
            // sql = sql.replaceAll('_0Technical Docs0_', AccessData.IsDBNULL(TechnicalDocs, ''));
            // sql = sql.replaceAll('_0Routing No_0_', AccessData.IsDBNULL(RoutingNo, ''));
            // sql = sql.replaceAll('_0Stage Code0_', AccessData.IsDBNULL(StageCode, ''));
            // sql = sql.replaceAll('_0Quantity Prepared0_', AccessData.IsDBNULL(QuantityPrepared, 0));
            // sql = sql.replaceAll('_0Inventory Quantity0_', AccessData.IsDBNULL(InventoryQuantity, 0));
            // sql = sql.replaceAll('_0Working Step0_', AccessData.IsDBNULL(WorkingStep, 0));
            // sql = sql.replaceAll('_0End Working Step0_', AccessData.IsDBNULL(EndWorkingStep, 0));
            // sql = sql.replaceAll('_0Originally Ordered No_0_', AccessData.IsDBNULL(OriginallyOrderedNo, ''));
            // sql = sql.replaceAll('_0Prod_ Order No_0_', AccessData.IsDBNULL(ProdOrderNo, ''));
            // sql = sql.replaceAll('_0Lot No_0_', AccessData.IsDBNULL(LotNo, ''));
            // sql = sql.replaceAll('_0Variant Code0_', AccessData.IsDBNULL(VariantCode, ''));
            // sql = sql.replaceAll('_0Production0_', AccessData.IsDBNULL(Production, 0));
            // sql = sql.replaceAll('_0Starting Date0_', moment(StartingDate).format('yyyy-MM-DD HH:mm'));
            // sql = sql.replaceAll('_0Ending Date0_', moment(EndingDate).format('yyyy-MM-DD HH:mm'));
            // sql = sql.replaceAll('_0Finished Date0_', moment(FinishedDate).format('yyyy-MM-DD HH:mm'));
            // sql = sql.replaceAll('_0Last Date Modified0_', moment(LastDateModified).format('yyyy-MM-DD HH:mm'));
            // sql = sql.replaceAll('_0Cost Amount0_', AccessData.IsDBNULL(CostAmount, 0));
            // sql = sql.replaceAll('_0Item No_ 20_', AccessData.IsDBNULL(ItemNo2, ''));
            // sql = sql.replaceAll('_0Unit Cost0_', AccessData.IsDBNULL(UnitCost, 0));

            let pC = await AccessData.SetDatabase(idsql, idsql, sql);
            if (pC.value[0].toString() === "success") {
                //OpenNotic(0, "Success", "Bạn đã thêm mới " + ItemNo +" " + ItemName + " thành công!!!\r\n", 's', null);
                ResetValueColumn();
                await GetListDef(PageF);
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể thêm mới??? " + pC.value[0].toString(), 'e', null);
            }            
        }
        setLoading(false);
    }
    const UpdateRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        if(parseInt(header.Status)>1){
            check = 1;
            error += "Trạng thái dữ liệu không thể cập nhật.\r\n";
        } 
        if(parseInt(RowID)<1){
            check = 1;
            error += "Chưa chọn dữ liệu để cập nhật.\r\n";
        } 
        if(parseInt(QtyperUnitofMeasure)<=0){
            check = 1;
            error += "Chưa khai báo số lượng quy đổi của đơn vị tính.\r\n";
        } 
        if(parseInt(Quantity)<1 || parseInt(RemainingQuantity)<1){
            check = 1;
            error += "Số lượng nhỏ hơn bằng 0.\r\n";
        } 
        if(parseInt(Description.length)>100){
            check = 1;
            error += "Ghi chú không được vượt quá 100 ký tự.\r\n";
        }   
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Suggested Production Plan Line",
                "[Unit of Measure Code]=N'" + AccessData.IsDBNULL(UnitofMeasureCode, '') + "'"
                + ",[Quantity]=" + AccessData.IsDBNULL(Quantity, 0)
                + ",[Qty_ per Unit of Measure]=" + AccessData.IsDBNULL(QtyperUnitofMeasure, 0)
                + ",[Description]=N'" + AccessData.IsDBNULL(Description, '') + "'"
                + ",[Production BOM No_]=N'" + AccessData.IsDBNULL(ProductionBOMNo, '') + "'"
                + ",[Production Bom Version Code]=" + AccessData.IsDBNULL(ProductionBomVersionCode, 0)
                +",[Last Date Modified]=GETDATE()"
                +",[Remaining Quantity]=" + AccessData.IsDBNULL(RemainingQuantity, 0)
                // ",[RowID]="+AccessData.IsDBNULL(RowID,0)
                // ",[Item No_]=N'" + AccessData.IsDBNULL(ItemNo, '') + "'"
                // ",[Line No_]=" + AccessData.IsDBNULL(LineNo, 0)
                // ",[Document No_]=N'" + AccessData.IsDBNULL(DocumentNo, '') + "'"
                // ",[Item Name]=N'" + AccessData.IsDBNULL(ItemName, '') + "'"
                // ",[Quantity Approved]=" + AccessData.IsDBNULL(QuantityApproved, 0)
                // ",[Dilivery Date]='" + moment(DiliveryDate).format('yyyy-MM-DD HH:mm') + "'"
                // ",[Status]=" + AccessData.IsDBNULL(Status, 0)
                // ",[Technical Standards]=N'" + AccessData.IsDBNULL(TechnicalStandards, '') + "'"
                // ",[Technical Docs]=N'" + AccessData.IsDBNULL(TechnicalDocs, '') + "'"
                // ",[Routing No_]=N'" + AccessData.IsDBNULL(RoutingNo, '') + "'"
                // ",[Stage Code]=N'" + AccessData.IsDBNULL(StageCode, '') + "'"
                // ",[Quantity Prepared]=" + AccessData.IsDBNULL(QuantityPrepared, 0)
                // ",[Inventory Quantity]=" + AccessData.IsDBNULL(InventoryQuantity, 0)
                // ",[Working Step]=" + AccessData.IsDBNULL(WorkingStep, 0)
                // ",[End Working Step]=" + AccessData.IsDBNULL(EndWorkingStep, 0)
                // ",[Originally Ordered No_]=N'" + AccessData.IsDBNULL(OriginallyOrderedNo, '') + "'"
                // ",[Prod_ Order No_]=N'" + AccessData.IsDBNULL(ProdOrderNo, '') + "'"
                // ",[Lot No_]=N'" + AccessData.IsDBNULL(LotNo, '') + "'"
                // ",[Variant Code]=N'" + AccessData.IsDBNULL(VariantCode, '') + "'"
                // ",[Production]=" + AccessData.IsDBNULL(Production, 0)
                // ",[Starting Date]='" + moment(StartingDate).format('yyyy-MM-DD HH:mm') + "'"
                // ",[Ending Date]='" + moment(EndingDate).format('yyyy-MM-DD HH:mm') + "'"
                // ",[Finished Date]='" + moment(FinishedDate).format('yyyy-MM-DD HH:mm') + "'"
                // ",[Cost Amount]=" + AccessData.IsDBNULL(CostAmount, 0)
                // ",[Qty_ to Ship (Base)]=" + AccessData.IsDBNULL(QtytoShipBase, 0)
                // ",[Item No_ 2]=N'" + AccessData.IsDBNULL(ItemNo2, '') + "'"
                // ",[Unit Cost]=" + AccessData.IsDBNULL(UnitCost, 0)
                ," [RowID]=" + RowID +" AND [Item No_]=N'" + AccessData.IsDBNULL(ItemNo, '') + "'");
            
            let pC = await AccessData.SetDatabase(idsql, idsql, sql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF);
                //OpenNotic(0, "Success", "Bạn đã cập nhật " + AccessData.IsDBNULL(ItemNo, '')+" " +AccessData.IsDBNULL(ItemName, '') + " thành công!!!\r\n", 's', null);  
                CloseModal();
                ResetValueColumn();          
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể cập nhật dữ liệu??? " + pC.value[0].toString(), 'e', null);
            }            
        }
        setLoading(false);
    }
    const Delete = async (item) => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let rid = 0;
        let eno = "";
        let ename = "";  
        if(parseInt(header.Status)>1){
            check = 1;
            error += "Trạng thái dữ liệu không thể xóa.\r\n";
        } 
        if(parseInt(itemSelect.RowID)<1){
            check = 1;
            error += "Chưa chọn dữ liệu để xóa.\r\n";
        }       
        if(!itemSelect){
            check = 1;
            error += "Chưa chọn dữ liệu để xóa!!!.\r\n";
        }
        else{
            rid = AccessData.IsDBNULL(itemSelect.RowID,0); 
            eno = AccessData.IsDBNULL(itemSelect.ItemNo,''); 
            ename = AccessData.IsDBNULL(itemSelect.ItemName,'');
        }     
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = "";
            sql += await AccessData.GetListColumnTableDatabaseDelete(idsql,pwsql,"Suggested Production Plan Line"," [RowID]="+rid + ";"); 
            let pC = await AccessData.SetDatabase(idsql, idsql, sql);
            if (pC.value[0].toString() === "success") {
                //OpenNotic(0, "Success", "Bạn đã xóa [#" + eno + "] " + ename + " thành công!!!\r\n", 's', null);
                await GetListDef(PageF); 
                CloseModal();
                ResetValueColumn();
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể xóa??? " + pC.value[0].toString(), 'e', null);
            }             
        }
        setLoading(false);
    }
    
    const RollBackMainPage = async () =>{
        //await GetListDef(PageF);
    }
    const OpenModalAdd = async () =>{
        OpenModal(1,"Thêm mới dữ liệu","",'',null);
    }
    const OpenModalEdit = async () =>{
        //if(parseInt(header.Type) === 1){
            OpenModal(2, "Chỉnh sửa [#" + AccessData.IsDBNULL(itemSelect.ItemNo, '')+"] " +AccessData.IsDBNULL(itemSelect.ItemName, ''), "", '', itemSelect);
        //}        
    }
    const OpenModalDelete = async () =>{
        //if(parseInt(header.Type) === 1){
            OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.ItemNo, '') + " " + AccessData.IsDBNULL(itemSelect.ItemName, ''), 'w', null);
        //}
    }


    const [ListBOM, setListBOM] = useState([]);
    const [ListBOMVersion, setListBOMVersion] = useState([]);
    const GetListBOM = async (itemno) => { 
        setLoading(true);
        let strSQL = `SELECT [RowID],[No_] [Code],[Version],[Description],[Item No_] [ItemNo] FROM [Production BOM Header] 
WHERE [Blocked] = 0 AND [Item No_] = N'${itemno}' AND [Status] = 100 
ORDER BY [Item No_],[No_],[Version];`;
        let h = null;
        h = await AccessData.GetDataTable(idsql, pwsql, strSQL);     
        if(h){
            let list = h.value[0];   
            if(list){
                let newdt2 = list.map((item) => ({
                    label: item.Code +" Ver"+ item.Version,
                    value: item.Code,
                    item: item
                }));
                setListBOM(newdt2);
            }            
        } 
        setLoading(false);       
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
        let l = await AccessData.GetListListUnitItem(idsql,pwsql,`AND i.[Item No_]= N'${itemno}'`);
        if(l){
            setListItemUOM(l.value[0]);
        }
        setLoading(false); 
    }

    const [colI,setColI]=useState([]);
    useEffect(() => {
        (async () => {
            await GetListDef(1);  
            setHeader(props.header);        
            let t = AccessData.CheckRolesUser(props.data.UserRoles, props.codemenu);
            setMenuRoles(t[0]);
            let strI = "[Document No_],[Item No_],[Production Bom Version Code],[Unit of Measure Code],[Quantity],[Description],[Qty_ per Unit of Measure],[Production BOM No_],[Remaining Quantity]";
            let I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "Suggested Production Plan Line", strI);
            setColI(I);
        })();
    }, []);

    return (
        type === 0 ? (
            <div className={`flex flex-wrap w-full py-1 px-1`}>
                <div className='flex flex-wrap w-full bg-[#fff] overflow-x-hidden py-1'>
                    <div className="flex flex-wrap w-full items-center">
                        {/* <Button type={0} {...props} item={null} hide={false} title={"Reload dữ liệu"} HandleButtonClick={RollBackMainPage} params={{bgstyle1:"bg-blue-800 hover:bg-blue-700",wh:""}}
                            icon={<BsArrowClockwise size={18} color='#fff' />}/> */}
                        {/* {parseInt(header.Type) === 1 ?
                            <> */}
                                {((parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) && parseInt(header.Status) < 2) ? (
                                    <Button type={4} {...props} item={null} hide={false} HandleButtonClick={OpenModalAdd} params={{}}/>   
                                ) : (null)}
                                {parseInt(itemSelect.RowID) > 0 && parseInt(header.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                    <Button type={0} {...props} item={null} hide={false} title={"Chỉnh sửa dữ liệu"} HandleButtonClick={OpenModalEdit} params={{ bgstyle1: "bg-yellow-500 hover:bg-yellow-300", wh: "" }}
                                        icon={<RiEdit2Line size={18} color='#fff' />} />
                                ) : (null)}
                                {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Position) !== 5 && parseInt(header.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                                    <Button type={0} {...props} item={null} hide={false} title={"Xóa dữ liệu"} HandleButtonClick={OpenModalDelete} params={{ bgstyle1: "bg-red-700 hover:bg-red-600", wh: "" }}
                                        icon={<IoIosTrash size={18} color='#fff' />} />
                                ) : (null)}
                            {/* </>
                            : <></>} */}
                        <div className='flex ml-auto'>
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
                    <div className='h-[200px] w-screen overflow-auto my-1'>
                        <TableAutomatic
                            List={listDef}
                            ListFilter={listDefFilter}
                            ClickRow={ClickRow}
                            RowSelect={itemSelect}
                            ColumnKey={"RowID"}
                            SumColumn={true}
                            ArrayColumn={{   
                                Column: ['ItemNo','ItemName','UOMName','Quantity','Description','ProductionBOMNo','ProductionBomVersionCode','QuantityPrepared','RemainingQuantity','QtyperUnitofMeasure'],
                                Title: ['Mã','Tên','ĐVT','Số lượng','Ghi chú','Mã BOM','Phiên bản BOM','Slg đã tạo k.hoạch','Slg còn lại','Slg Quy đổi ĐVT'],
                                ColumnType: ['','','','num|0','','','','num|0','num|0','num|0'],
                                ColumnClass: ['','','','font-bold','','','','','',''],
                                ColumnFormat: ['','','','','','','','','',''],
                                ReturnSumColumn: ['','','','Quantity','','','','QuantityPrepared','RemainingQuantity','']
                            }}
                            ArrayStyleRow={{
                                Column: ["Status","Status","Status","Status","Status","Status"],
                                Logic: ["=","=","=","=","=","="],
                                ValueLogic: [2,3,4,104,404,100],
                                Style: ["trSt2","trSt3","trSt100","trDeleted","trDeleted","trSt100"]
                            }}
                        />
                        
                    </div>
                    <div className="flex flex-wrap w-full items-center">
                        <div className='flex ml-auto'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                    </div>
                </div>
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
                        <div className="opacity-80 fixed inset-0 z-40 bg-black"></div>
                    </>
                ) : (null)}
                {loading === true ? (
                    <Loading />
                ) : (null)}
            </div>
        ) : (<></>)
    )
}
