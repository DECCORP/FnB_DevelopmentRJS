import React, { useState, useEffect } from "react";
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
import {BsArrowClockwise, BsSearch} from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsInfo } from "react-icons/bs";
import {RiEdit2Line} from "react-icons/ri";
// import { FaPlus } from "react-icons/fa";
import { IoMdCheckbox } from "react-icons/io";//IoIosTrash,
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

export default function WorkOrderLine(props) {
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
        } else if (type === 2||type === 22) {
            if(item){
                setRowID(AccessData.IsDBNULL(item.RowID,0));
                //setItemNo(AccessData.IsDBNULL(item.ItemNo,''));
                setProductionBOMNo(AccessData.IsDBNULL(item.ProductionBOMNo,''));
                //setUnitofMeasureCode(AccessData.IsDBNULL(item.UnitofMeasureCode,''));
                setLotNo(AccessData.IsDBNULL(item.LotNo,''));
                //setQuantity(AccessData.IsDBNULL(item.Quantity,0));
                setRoutingNo(AccessData.IsDBNULL(item.RoutingNo,''));
                setProductionBOMVersionCode(AccessData.IsDBNULL(item.ProductionBOMVersionCode,''));
                //setBatch(AccessData.IsDBNULL(item.Batch,0));
                setLotSize(AccessData.IsDBNULL(item.LotSize,0));
                //setChecked(AccessData.IsDBNULL(item.Checked,0));
                //setItemName(AccessData.IsDBNULL(item.ItemName,''));
                //setStatus(AccessData.IsDBNULL(item.Status,0));
                //setProdOrderNo(AccessData.IsDBNULL(item.ProdOrderNo,''));
                //setLineNo(AccessData.IsDBNULL(item.LineNo,0));
                //setWorkOrderNo(AccessData.IsDBNULL(item.WorkOrderNo,''));
                //setVariantCode(AccessData.IsDBNULL(item.VariantCode,''));
                // setDescription(AccessData.IsDBNULL(item.Description,''));
                // setLocationCode(AccessData.IsDBNULL(item.LocationCode,''));
                // setSourceCode(AccessData.IsDBNULL(item.SourceCode,''));
                // setFinishedQuantity(AccessData.IsDBNULL(item.FinishedQuantity,0));
                // setRemainingQuantity(AccessData.IsDBNULL(item.RemainingQuantity,0));
                // setQtyperUnitofMeasure(AccessData.IsDBNULL(item.QtyperUnitofMeasure,0));
                // setScrapPer(AccessData.IsDBNULL(item.ScrapPer,0));
                // setUsagePer(AccessData.IsDBNULL(item.UsagePer,0));
                // setDueDate(moment(item.DueDate).format('yyyy-MM-DD HH:mm'));
                // setStartingDate(moment(item.StartingDate).format('yyyy-MM-DD HH:mm'));
                // setStartingTime(moment(item.StartingTime).format('yyyy-MM-DD HH:mm'));
                // setEndingDate(moment(item.EndingDate).format('yyyy-MM-DD HH:mm'));
                // setEndingTime(moment(item.EndingTime).format('yyyy-MM-DD HH:mm'));
                // setPlanningLevelCode(AccessData.IsDBNULL(item.PlanningLevelCode,0));
                // setReceiptNo(AccessData.IsDBNULL(item.ReceiptNo,''));
                // setUnitCost(AccessData.IsDBNULL(item.UnitCost,0));
                // setUnitCostLCY(AccessData.IsDBNULL(item.UnitCostLCY,0));
                // setCostAmount(AccessData.IsDBNULL(item.CostAmount,0));
                // setCostAmountLCY(AccessData.IsDBNULL(item.CostAmountLCY,0));
                // setCompletelyInvoiced(AccessData.IsDBNULL(item.CompletelyInvoiced,0));
                // setCurrencyCode(AccessData.IsDBNULL(item.CurrencyCode,''));
                // setSingleLevelMaterialCost(AccessData.IsDBNULL(item.SingleLevelMaterialCost,0));
                // setSingleLevelCapacityCost(AccessData.IsDBNULL(item.SingleLevelCapacityCost,0));
                // setSingleLevelSubcontrdCost(AccessData.IsDBNULL(item.SingleLevelSubcontrdCost,0));
                // setSingleLevelCapOvhdCost(AccessData.IsDBNULL(item.SingleLevelCapOvhdCost,0));
                // setSingleLevelMfgOvhdCost(AccessData.IsDBNULL(item.SingleLevelMfgOvhdCost,0));
                // setStartingDateTime(AccessData.IsDBNULL(item.StartingDateTime,0));
                // setEndingDateTime(AccessData.IsDBNULL(item.EndingDateTime,0));
                // setRMLocationCode(AccessData.IsDBNULL(item.RMLocationCode,''));
                // setRoutingType(AccessData.IsDBNULL(item.RoutingType,0));
                // setMPSOrder(AccessData.IsDBNULL(item.MPSOrder,0));
                // setPlanningFlexibility(AccessData.IsDBNULL(item.PlanningFlexibility,0));
                // setIndirectCostPer(AccessData.IsDBNULL(item.IndirectCostPer,0));
                // setOverheadRate(AccessData.IsDBNULL(item.OverheadRate,0));
                // setQtytoReceive(AccessData.IsDBNULL(item.QtytoReceive,0));
                // setScrapLocation(AccessData.IsDBNULL(item.ScrapLocation,''));
                // setBORVersionCode(AccessData.IsDBNULL(item.BORVersionCode,0));
                // setFixedScrapQuantity(AccessData.IsDBNULL(item.FixedScrapQuantity,0));
                // setWorkShiftCode(AccessData.IsDBNULL(item.WorkShiftCode,''));
                // setDepartmentCode(AccessData.IsDBNULL(item.DepartmentCode,''));
                // setQtyRemainingToReceive(AccessData.IsDBNULL(item.QtyRemainingToReceive,0));
                // setQtyToWorkOrder(AccessData.IsDBNULL(item.QtyToWorkOrder,0));
                // setFinishedDefectQuantity(AccessData.IsDBNULL(item.FinishedDefectQuantity,0));
                // setQtyDefectToReceive(AccessData.IsDBNULL(item.QtyDefectToReceive,0));
                // setDefectLocationCode(AccessData.IsDBNULL(item.DefectLocationCode,''));
                // setTransferLocation(AccessData.IsDBNULL(item.TransferLocation,''));
                // setExpirationDate(moment(item.ExpirationDate).format('yyyy-MM-DD HH:mm'));
                // setProductionDate(moment(item.ProductionDate).format('yyyy-MM-DD HH:mm'));
                // setSalesOrderNo(AccessData.IsDBNULL(item.SalesOrderNo,''));
                // setLoginID(AccessData.IsDBNULL(item.LoginID,''));
                // setDocumentNo(AccessData.IsDBNULL(item.DocumentNo,''));
                // setTransferedQuantity(AccessData.IsDBNULL(item.TransferedQuantity,0));
                // setQtytoTransfer(AccessData.IsDBNULL(item.QtytoTransfer,0));
                // setDateofManufFinish(moment(item.DateofManufFinish).format('yyyy-MM-DD'));
                // setItemSpecification(AccessData.IsDBNULL(item.ItemSpecification,''));
                // setQuantitytoFinish(AccessData.IsDBNULL(item.QuantitytoFinish,0));
                // setQuantityFinished(AccessData.IsDBNULL(item.QuantityFinished,0));
                // setQuantityRemaining(AccessData.IsDBNULL(item.QuantityRemaining,0));
                // setQuantitytoTransfer(AccessData.IsDBNULL(item.QuantitytoTransfer,0));
                // setQuantityTransfered(AccessData.IsDBNULL(item.QuantityTransfered,0));
                // setOutstandingQuantity(AccessData.IsDBNULL(item.OutstandingQuantity,0));
                // setDesignNo(AccessData.IsDBNULL(item.DesignNo,''));
                // setJoin(AccessData.IsDBNULL(item.Join,0));
                // setJoinItemNo(AccessData.IsDBNULL(item.JoinItemNo,''));
                // setBlanketOrderNo(AccessData.IsDBNULL(item.BlanketOrderNo,''));
                // setTechnicalStandards(AccessData.IsDBNULL(item.TechnicalStandards,''));
                // setTechnicalDocs(AccessData.IsDBNULL(item.TechnicalDocs,''));
                // setDescription2(AccessData.IsDBNULL(item.Description2,''));
                // setWorkShopCode(AccessData.IsDBNULL(item.WorkShopCode,''));
                // setBatchNo(AccessData.IsDBNULL(item.BatchNo,''));
                // setBOMNo(AccessData.IsDBNULL(item.BOMNo,''));
                // setItemStatus(AccessData.IsDBNULL(item.ItemStatus,0));
                // setReleasedDate(moment(item.ReleasedDate).format('yyyy-MM-DD'));
                // setStageCode(AccessData.IsDBNULL(item.StageCode,''));
                // setWorkingStep(AccessData.IsDBNULL(item.WorkingStep,0));
                // setTechnicalStandards2(AccessData.IsDBNULL(item.TechnicalStandards2,''));
                // setTechnicalDocs2(AccessData.IsDBNULL(item.TechnicalDocs2,''));
                // setEndWorkingStep(AccessData.IsDBNULL(item.EndWorkingStep,0));
                // setDes1(AccessData.IsDBNULL(item.Des1,''));
                // setDes2(AccessData.IsDBNULL(item.Des2,''));
                // setDes3(AccessData.IsDBNULL(item.Des3,''));                
                
                //setPriority(AccessData.IsDBNULL(item.Priority,0));
                //console.log("aaaa");
                (async () => {
                    await GetListBOM(AccessData.IsDBNULL(item.ItemNo,'')); 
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
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ProductionBOMNo} List={ListBOM} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: true, type: 7, kind: 'selectwitem', id: 'RowInput1', mode: '', 
                                title: 'Mã BOM', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ProductionBOMVersionCode} List={ListBOMVersion} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 42, kind: 'select', id: 'RowInput2', mode: '', 
                                title: 'Phiên bản BOM', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={RoutingNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 27, kind: 'input', id: 'RowInput5', mode: '', 
                                title: 'Mã quy trình', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={LotNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 10, kind: 'input', id: 'RowInput3', mode: '', 
                                title: 'Số lô', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={LotSize} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 52, kind: 'decimal', id: 'RowInput4', mode: '', 
                                title: 'Kích thước lô', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2 text-right' }} HandlerChange={HandlerRowInputChange} /></div>
                        <>
                            {/* <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={RowID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 1, kind: 'int', id: 'RowInput07', mode: '', title: 'RowID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={Status} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 2, kind: 'int', id: 'RowInput07', mode: '', title: 'Status', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={ProdOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 3, kind: 'input', id: 'RowInput07', mode: '', title: 'Prod_ Order No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={LineNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 4, kind: 'int', id: 'RowInput07', mode: '', title: 'Line No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={ItemNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 5, kind: 'input', id: 'RowInput07', mode: '', title: 'Item No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={WorkOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 6, kind: 'input', id: 'RowInput07', mode: '', title: 'Work Order No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={VariantCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 8, kind: 'input', id: 'RowInput07', mode: '', title: 'Variant Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={UnitofMeasureCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 9, kind: 'input', id: 'RowInput07', mode: '', title: 'Unit of Measure Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={Description} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 11, kind: 'input', id: 'RowInput07', mode: '', title: 'Description', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={LocationCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 12, kind: 'input', id: 'RowInput07', mode: '', title: 'Location Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={SourceCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 13, kind: 'input', id: 'RowInput07', mode: '', title: 'Source Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={Quantity} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 14, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Quantity', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={FinishedQuantity} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 15, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Finished Quantity', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={RemainingQuantity} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 16, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Remaining Quantity', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={QtyperUnitofMeasure} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 17, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Qty_ per Unit of Measure', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={ScrapPer} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 18, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Scrap %', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={UsagePer} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 19, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Usage %', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={DueDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 20, kind: 'datetime', id: 'RowInput07', mode: '', title: 'Due Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={StartingDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 21, kind: 'datetime', id: 'RowInput07', mode: '', title: 'Starting Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={StartingTime} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 22, kind: 'datetime', id: 'RowInput07', mode: '', title: 'Starting Time', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={EndingDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 23, kind: 'datetime', id: 'RowInput07', mode: '', title: 'Ending Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={EndingTime} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 24, kind: 'datetime', id: 'RowInput07', mode: '', title: 'Ending Time', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={PlanningLevelCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 25, kind: 'int', id: 'RowInput07', mode: '', title: 'Planning Level Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={Priority} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 26, kind: 'int', id: 'RowInput07', mode: '', title: 'Priority', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={ReceiptNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 28, kind: 'input', id: 'RowInput07', mode: '', title: 'Receipt No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={UnitCost} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 29, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Unit Cost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={UnitCostLCY} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 30, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Unit Cost (LCY)', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={CostAmount} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 31, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Cost Amount', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={CostAmountLCY} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 32, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Cost Amount (LCY)', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={CompletelyInvoiced} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 33, kind: 'int', id: 'RowInput07', mode: '', title: 'Completely Invoiced', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={CurrencyCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 34, kind: 'input', id: 'RowInput07', mode: '', title: 'Currency Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={SingleLevelMaterialCost} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 35, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Single-Level Material Cost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={SingleLevelCapacityCost} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 36, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Single-Level Capacity Cost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={SingleLevelSubcontrdCost} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 37, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Single-Level Subcontrd_ Cost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={SingleLevelCapOvhdCost} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 38, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Single-Level Cap_ Ovhd Cost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={SingleLevelMfgOvhdCost} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 39, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Single-Level Mfg_ Ovhd Cost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={StartingDateTime} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 40, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Starting Date-Time', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={EndingDateTime} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 41, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Ending Date-Time', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={RMLocationCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 43, kind: 'input', id: 'RowInput07', mode: '', title: 'RM Location Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={RoutingType} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 44, kind: 'int', id: 'RowInput07', mode: '', title: 'Routing Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={MPSOrder} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 45, kind: 'int', id: 'RowInput07', mode: '', title: 'MPS Order', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={PlanningFlexibility} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 46, kind: 'int', id: 'RowInput07', mode: '', title: 'Planning Flexibility', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={IndirectCostPer} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 47, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Indirect Cost %', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={OverheadRate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 48, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Overhead Rate', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={QtytoReceive} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 49, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Qty_ to Receive', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={ScrapLocation} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 50, kind: 'input', id: 'RowInput07', mode: '', title: 'Scrap Location', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={Batch} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 51, kind: 'int', id: 'RowInput07', mode: '', title: 'Batch', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={BORVersionCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 53, kind: 'int', id: 'RowInput07', mode: '', title: 'BOR Version Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={FixedScrapQuantity} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 54, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Fixed Scrap Quantity', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={WorkShiftCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 55, kind: 'input', id: 'RowInput07', mode: '', title: 'Work Shift Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={DepartmentCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 56, kind: 'input', id: 'RowInput07', mode: '', title: 'Department Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={QtyRemainingToReceive} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 57, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Qty_ Remaining To Receive', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={QtyToWorkOrder} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 58, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Qty_ To Work Order', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={FinishedDefectQuantity} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 59, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Finished Defect Quantity', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={QtyDefectToReceive} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 60, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Qty_ Defect To Receive', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={DefectLocationCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 61, kind: 'input', id: 'RowInput07', mode: '', title: 'Defect Location Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={TransferLocation} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 62, kind: 'input', id: 'RowInput07', mode: '', title: 'Transfer Location', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={ExpirationDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 63, kind: 'datetime', id: 'RowInput07', mode: '', title: 'Expiration Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={ProductionDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 64, kind: 'datetime', id: 'RowInput07', mode: '', title: 'Production Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={Checked} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 65, kind: 'int', id: 'RowInput07', mode: '', title: 'Checked', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={SalesOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 66, kind: 'input', id: 'RowInput07', mode: '', title: 'Sales Order No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={LoginID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 67, kind: 'input', id: 'RowInput07', mode: '', title: 'Login ID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={DocumentNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 68, kind: 'input', id: 'RowInput07', mode: '', title: 'Document No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={TransferedQuantity} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 69, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Transfered Quantity', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={QtytoTransfer} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 70, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Qty_ to Transfer', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={ItemName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 71, kind: 'input', id: 'RowInput07', mode: '', title: 'Item Name', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={DateofManufFinish} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 72, kind: 'date', id: 'RowInput07', mode: '', title: 'Date of Manuf_ Finish', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={ItemSpecification} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 73, kind: 'input', id: 'RowInput07', mode: '', title: 'Item Specification', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={QuantitytoFinish} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 74, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Quantity to Finish', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={QuantityFinished} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 75, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Quantity Finished', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={QuantityRemaining} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 76, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Quantity Remaining', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={QuantitytoTransfer} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 77, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Quantity to Transfer', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={QuantityTransfered} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 78, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Quantity Transfered', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={OutstandingQuantity} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 79, kind: 'decimal', id: 'RowInput07', mode: '', title: 'Outstanding Quantity', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={DesignNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 80, kind: 'input', id: 'RowInput07', mode: '', title: 'Design No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={Join} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 81, kind: 'int', id: 'RowInput07', mode: '', title: 'Join', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={JoinItemNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 82, kind: 'input', id: 'RowInput07', mode: '', title: 'Join Item No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={BlanketOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 83, kind: 'input', id: 'RowInput07', mode: '', title: 'Blanket Order No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={TechnicalStandards} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 84, kind: 'input', id: 'RowInput07', mode: '', title: 'Technical Standards', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={TechnicalDocs} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 85, kind: 'input', id: 'RowInput07', mode: '', title: 'Technical Docs', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={Description2} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 86, kind: 'input', id: 'RowInput07', mode: '', title: 'Description 2', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={WorkShopCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 87, kind: 'input', id: 'RowInput07', mode: '', title: 'WorkShop Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={BatchNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 88, kind: 'input', id: 'RowInput07', mode: '', title: 'Batch No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={BOMNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 89, kind: 'input', id: 'RowInput07', mode: '', title: 'BOM No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={ItemStatus} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 90, kind: 'int', id: 'RowInput07', mode: '', title: 'Item Status', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={ReleasedDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 91, kind: 'date', id: 'RowInput07', mode: '', title: 'Released Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={StageCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 92, kind: 'input', id: 'RowInput07', mode: '', title: 'Stage Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={WorkingStep} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 93, kind: 'int', id: 'RowInput07', mode: '', title: 'Working Step', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={TechnicalStandards2} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 94, kind: 'input', id: 'RowInput07', mode: '', title: 'Technical Standards 2', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={TechnicalDocs2} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 95, kind: 'input', id: 'RowInput07', mode: '', title: 'Technical Docs 2', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={EndWorkingStep} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 96, kind: 'int', id: 'RowInput07', mode: '', title: 'End Working Step', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={Des1} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 97, kind: 'input', id: 'RowInput07', mode: '', title: 'Des 1', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={Des2} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 98, kind: 'input', id: 'RowInput07', mode: '', title: 'Des 2', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'><RowInput valueinput={Des3} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 99, kind: 'input', id: 'RowInput07', mode: '', title: 'Des 3', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div> */}
                        </>
                    </div>
                    <div className="footerModal">
                        {parseInt(RowID) > 0 && typeModal === 2 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
                                Cập nhật
                            </button>
                        ) : (null)} 
                        {/* {parseInt(RowID) < 1 && typeModal === 1 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
                                Thêm mới
                            </button>
                        ) : (null)} 
                        {typeModal !== 22 ? (                      
                            <button className="flex bg-[#f56f3f] text-white hover:bg-[#f56f3f] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={() => { CloseModal(); }}>
                                Hủy bỏ
                            </button>
                        ) : (
                            <button className="flex font-semibold text-sm px-4 py-4 outline-none mr-1 mb-1 ease-linear transition-all" type="button">
                            </button>
                        )}  */}
                    </div>
                </div>
            );
        }
        // else if(typeModal===104){
        //     return(
        //         <div className="modaldiv3">
        // <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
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
        //                     type="button" onClick={debounce(() => {Delete(itemSelect)},500)}>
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
        //let now = moment(new Date()).format('yyyy-MM-DD HH:mm:ss');
        setRowID(0);
        //setItemNo('');
        setProductionBOMNo('');
        //setUnitofMeasureCode('');
        setLotNo('');
        //setQuantity(0);
        setRoutingNo('');
        setProductionBOMVersionCode('');
        //setBatch(0);
        setLotSize(0);
        //setChecked(0);
        //setItemName('');
        setListBOM([]);
        //setListBOMVersion([]);
        //setStatus(0);
        //setProdOrderNo('');
       // setLineNo(0);
        //setWorkOrderNo('');
        //setVariantCode('');
        //setDescription('');
        //setLocationCode('');
        //setSourceCode('');
        //setFinishedQuantity(0);
        //setRemainingQuantity(0);
        //setQtyperUnitofMeasure(0);
        //setScrapPer(0);
        //setUsagePer(0);
        //setDueDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setStartingDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setStartingTime(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setEndingDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setEndingTime(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setPlanningLevelCode(0);
        // setPriority(0);
        // setReceiptNo('');
        // setUnitCost(0);
        // setUnitCostLCY(0);
        // setCostAmount(0);
        // setCostAmountLCY(0);
        // setCompletelyInvoiced(0);
        // setCurrencyCode('');
        // setSingleLevelMaterialCost(0);
        // setSingleLevelCapacityCost(0);
        // setSingleLevelSubcontrdCost(0);
        // setSingleLevelCapOvhdCost(0);
        // setSingleLevelMfgOvhdCost(0);
        // setStartingDateTime(0);
        // setEndingDateTime(0);
        // setRMLocationCode('');
        // setRoutingType(0);
        // setMPSOrder(0);
        // setPlanningFlexibility(0);
        // setIndirectCostPer(0);
        // setOverheadRate(0);
        // setQtytoReceive(0);
        // setScrapLocation('');
        // setBORVersionCode(0);
        // setFixedScrapQuantity(0);
        // setWorkShiftCode('');
        // setDepartmentCode('');
        // setQtyRemainingToReceive(0);
        // setQtyToWorkOrder(0);
        // setFinishedDefectQuantity(0);
        // setQtyDefectToReceive(0);
        // setDefectLocationCode('');
        // setTransferLocation('');
        // setExpirationDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setProductionDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setSalesOrderNo('');
        // setLoginID('');
        // setDocumentNo('');
        // setTransferedQuantity(0);
        // setQtytoTransfer(0);
        // setDateofManufFinish(moment(new Date()).format('yyyy-MM-DD'));
        // setItemSpecification('');
        // setQuantitytoFinish(0);
        // setQuantityFinished(0);
        // setQuantityRemaining(0);
        // setQuantitytoTransfer(0);
        // setQuantityTransfered(0);
        // setOutstandingQuantity(0);
        // setDesignNo('');
        // setJoin(0);
        // setJoinItemNo('');
        // setBlanketOrderNo('');
        // setTechnicalStandards('');
        // setTechnicalDocs('');
        // setDescription2('');
        // setWorkShopCode('');
        // setBatchNo('');
        // setBOMNo('');
        // setItemStatus(0);
        // setReleasedDate(moment(new Date()).format('yyyy-MM-DD'));
        // setStageCode('');
        // setWorkingStep(0);
        // setTechnicalStandards2('');
        // setTechnicalDocs2('');
        // setEndWorkingStep(0);
        // setDes1('');
        // setDes2('');
        // setDes3('');
        

        setItemSelect([]);
    }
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
            a.[RowID] RowID,
            a.[Status] Status,
            a.[Prod_ Order No_] ProdOrderNo,
            a.[Line No_] [LineNo],
            a.[Item No_] ItemNo,
            a.[Work Order No_] WorkOrderNo,
            a.[Production BOM No_] ProductionBOMNo,
            -- a.[Variant Code] VariantCode,
            a.[Unit of Measure Code] UnitofMeasureCode,
            a.[Lot No_] LotNo,
            -- a.[Description] Description,
            -- a.[Location Code] LocationCode,
            -- a.[Source Code] SourceCode,
            a.[Quantity] Quantity,
            a.[Finished Quantity] FinishedQuantity,
            a.[Remaining Quantity] RemainingQuantity,
            -- a.[Qty_ per Unit of Measure] QtyperUnitofMeasure,
            -- a.[Scrap %] ScrapPer,
            -- a.[Usage %] UsagePer,
            -- a.[Due Date] DueDate,
            -- a.[Starting Date] StartingDate,
            -- a.[Starting Time] StartingTime,
            -- a.[Ending Date] EndingDate,
            -- a.[Ending Time] EndingTime,
            -- a.[Planning Level Code] PlanningLevelCode,
            -- a.[Priority] Priority,
            a.[Routing No_] RoutingNo,
            -- a.[Receipt No_] ReceiptNo,
            -- a.[Unit Cost] UnitCost,
            -- a.[Unit Cost (LCY)] UnitCostLCY,
            -- a.[Cost Amount] CostAmount,
            -- a.[Cost Amount (LCY)] CostAmountLCY,
            -- a.[Completely Invoiced] CompletelyInvoiced,
            -- a.[Currency Code] CurrencyCode,
            -- a.[Single-Level Material Cost] SingleLevelMaterialCost,
            -- a.[Single-Level Capacity Cost] SingleLevelCapacityCost,
            -- a.[Single-Level Subcontrd_ Cost] SingleLevelSubcontrdCost,
            -- a.[Single-Level Cap_ Ovhd Cost] SingleLevelCapOvhdCost,
            -- a.[Single-Level Mfg_ Ovhd Cost] SingleLevelMfgOvhdCost,
            -- a.[Starting Date-Time] StartingDateTime,
            -- a.[Ending Date-Time] EndingDateTime,
            a.[Production BOM Version Code] ProductionBOMVersionCode,
            -- a.[RM Location Code] RMLocationCode,
            -- a.[Routing Type] RoutingType,
            -- a.[MPS Order] MPSOrder,
            -- a.[Planning Flexibility] PlanningFlexibility,
            -- a.[Indirect Cost %] IndirectCostPer,
            -- a.[Overhead Rate] OverheadRate,
            a.[Qty_ to Receive] QtytoReceive,
            -- a.[Scrap Location] ScrapLocation,
            a.[Batch] Batch,
            a.[Lot Size] LotSize,
            -- a.[BOR Version Code] BORVersionCode,
            -- a.[Fixed Scrap Quantity] FixedScrapQuantity,
            -- a.[Work Shift Code] WorkShiftCode,
            -- a.[Department Code] DepartmentCode,
            -- a.[Qty_ Remaining To Receive] QtyRemainingToReceive,
            -- a.[Qty_ To Work Order] QtyToWorkOrder,
            -- a.[Finished Defect Quantity] FinishedDefectQuantity,
            -- a.[Qty_ Defect To Receive] QtyDefectToReceive,
            -- a.[Defect Location Code] DefectLocationCode,
            -- a.[Transfer Location] TransferLocation,
            -- a.[Expiration Date] ExpirationDate,
            -- a.[Production Date] ProductionDate,
            a.[Checked] Checked,
            -- a.[Sales Order No_] SalesOrderNo,
            -- a.[Login ID] LoginID,
            -- a.[Document No_] DocumentNo,
            a.[Transfered Quantity] TransferedQuantity,
            a.[Qty_ to Transfer] QtytoTransfer,
            a.[Item Name] ItemNameLine,
            -- a.[Date of Manuf_ Finish] DateofManufFinish,
            a.[Item Specification] ItemSpecification,
            a.[Quantity to Finish] QuantitytoFinish,
            a.[Quantity Finished] QuantityFinished,
            a.[Quantity Remaining] QuantityRemaining,
            a.[Quantity to Transfer] QuantitytoTransfer,
            a.[Quantity Transfered] QuantityTransfered,
            -- a.[Outstanding Quantity] OutstandingQuantity,
            -- a.[Design No_] DesignNo,
            -- a.[Join] [Join],
            -- a.[Join Item No_] JoinItemNo,
            -- a.[Blanket Order No_] BlanketOrderNo,
            -- a.[Technical Standards] TechnicalStandards,
            -- a.[Technical Docs] TechnicalDocs,
            -- a.[Description 2] Description2,
            -- a.[WorkShop Code] WorkShopCode,
            -- a.[Batch No_] BatchNo,
            -- a.[BOM No_] BOMNo,
            -- a.[Item Status] ItemStatus,
            -- a.[Released Date] ReleasedDate,
            -- a.[Stage Code] StageCode,
            -- a.[Working Step] WorkingStep,
            -- a.[Technical Standards 2] TechnicalStandards2,
            -- a.[Technical Docs 2] TechnicalDocs2,
            -- a.[End Working Step] EndWorkingStep,
            -- a.[Des 1] Des1,
            -- a.[Des 2] Des2,
            -- a.[Des 3] Des3,
            i.[Name] ItemName,
            u.[Description] UOMName
        FROM [Work Order Line] a 
        LEFT JOIN [Item] i ON a.[Item No_]=i.[No_] 
        LEFT JOIN [Unit of Measure] u ON a.[Unit of Measure Code]=u.[Code]
        WHERE a.[Prod_ Order No_]=N'${AccessData.IsDBNULL(header.No)}'
         ORDER BY a.RowID`;
        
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
    //const [ItemNo, setItemNo] = useState('');
    const [ProductionBOMNo, setProductionBOMNo] = useState('');
    //const [UnitofMeasureCode, setUnitofMeasureCode] = useState('');
    const [LotNo, setLotNo] = useState('');
    //const [Quantity, setQuantity] = useState(0);
    const [RoutingNo, setRoutingNo] = useState('');
    //const [Batch, setBatch] = useState(0);
    const [LotSize, setLotSize] = useState(0);
    //const [Checked, setChecked] = useState(0);
    const [ProductionBOMVersionCode, setProductionBOMVersionCode] = useState('');
    //const [ItemName, setItemName] = useState('');


    // const [Status, setStatus] = useState(0);
    // const [ProdOrderNo, setProdOrderNo] = useState('');
    // const [LineNo, setLineNo] = useState(0);
    // const [WorkOrderNo, setWorkOrderNo] = useState('');
    // const [VariantCode, setVariantCode] = useState('');
    // const [Description, setDescription] = useState('');
    // const [LocationCode, setLocationCode] = useState('');
    // const [SourceCode, setSourceCode] = useState('');
    // const [FinishedQuantity, setFinishedQuantity] = useState(0);
    // const [RemainingQuantity, setRemainingQuantity] = useState(0);
    // const [QtyperUnitofMeasure, setQtyperUnitofMeasure] = useState(0);
    // const [ScrapPer, setScrapPer] = useState(0);
    // const [UsagePer, setUsagePer] = useState(0);
    // const [DueDate, setDueDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [StartingDate, setStartingDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [StartingTime, setStartingTime] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [EndingDate, setEndingDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [EndingTime, setEndingTime] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [PlanningLevelCode, setPlanningLevelCode] = useState(0);
    // const [Priority, setPriority] = useState(0);
    // const [ReceiptNo, setReceiptNo] = useState('');
    // const [UnitCost, setUnitCost] = useState(0);
    // const [UnitCostLCY, setUnitCostLCY] = useState(0);
    // const [CostAmount, setCostAmount] = useState(0);
    // const [CostAmountLCY, setCostAmountLCY] = useState(0);
    // const [CompletelyInvoiced, setCompletelyInvoiced] = useState(0);
    // const [CurrencyCode, setCurrencyCode] = useState('');
    // const [SingleLevelMaterialCost, setSingleLevelMaterialCost] = useState(0);
    // const [SingleLevelCapacityCost, setSingleLevelCapacityCost] = useState(0);
    // const [SingleLevelSubcontrdCost, setSingleLevelSubcontrdCost] = useState(0);
    // const [SingleLevelCapOvhdCost, setSingleLevelCapOvhdCost] = useState(0);
    // const [SingleLevelMfgOvhdCost, setSingleLevelMfgOvhdCost] = useState(0);
    // const [StartingDateTime, setStartingDateTime] = useState(0);
    // const [EndingDateTime, setEndingDateTime] = useState(0);
    // const [RMLocationCode, setRMLocationCode] = useState('');
    // const [RoutingType, setRoutingType] = useState(0);
    // const [MPSOrder, setMPSOrder] = useState(0);
    // const [PlanningFlexibility, setPlanningFlexibility] = useState(0);
    // const [IndirectCostPer, setIndirectCostPer] = useState(0);
    // const [OverheadRate, setOverheadRate] = useState(0);
    // const [QtytoReceive, setQtytoReceive] = useState(0);
    // const [ScrapLocation, setScrapLocation] = useState('');
    // const [BORVersionCode, setBORVersionCode] = useState(0);
    // const [FixedScrapQuantity, setFixedScrapQuantity] = useState(0);
    // const [WorkShiftCode, setWorkShiftCode] = useState('');
    // const [DepartmentCode, setDepartmentCode] = useState('');
    // const [QtyRemainingToReceive, setQtyRemainingToReceive] = useState(0);
    // const [QtyToWorkOrder, setQtyToWorkOrder] = useState(0);
    // const [FinishedDefectQuantity, setFinishedDefectQuantity] = useState(0);
    // const [QtyDefectToReceive, setQtyDefectToReceive] = useState(0);
    // const [DefectLocationCode, setDefectLocationCode] = useState('');
    // const [TransferLocation, setTransferLocation] = useState('');
    // const [ExpirationDate, setExpirationDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [ProductionDate, setProductionDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [SalesOrderNo, setSalesOrderNo] = useState('');
    // const [LoginID, setLoginID] = useState('');
    // const [DocumentNo, setDocumentNo] = useState('');
    // const [TransferedQuantity, setTransferedQuantity] = useState(0);
    // const [QtytoTransfer, setQtytoTransfer] = useState(0);
    // const [DateofManufFinish, setDateofManufFinish] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [ItemSpecification, setItemSpecification] = useState('');
    // const [QuantitytoFinish, setQuantitytoFinish] = useState(0);
    // const [QuantityFinished, setQuantityFinished] = useState(0);
    // const [QuantityRemaining, setQuantityRemaining] = useState(0);
    // const [QuantitytoTransfer, setQuantitytoTransfer] = useState(0);
    // const [QuantityTransfered, setQuantityTransfered] = useState(0);
    // const [OutstandingQuantity, setOutstandingQuantity] = useState(0);
    // const [DesignNo, setDesignNo] = useState('');
    // const [Join, setJoin] = useState(0);
    // const [JoinItemNo, setJoinItemNo] = useState('');
    // const [BlanketOrderNo, setBlanketOrderNo] = useState('');
    // const [TechnicalStandards, setTechnicalStandards] = useState('');
    // const [TechnicalDocs, setTechnicalDocs] = useState('');
    // const [Description2, setDescription2] = useState('');
    // const [WorkShopCode, setWorkShopCode] = useState('');
    // const [BatchNo, setBatchNo] = useState('');
    // const [BOMNo, setBOMNo] = useState('');
    // const [ItemStatus, setItemStatus] = useState(0);
    // const [ReleasedDate, setReleasedDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [StageCode, setStageCode] = useState('');
    // const [WorkingStep, setWorkingStep] = useState(0);
    // const [TechnicalStandards2, setTechnicalStandards2] = useState('');
    // const [TechnicalDocs2, setTechnicalDocs2] = useState('');
    // const [EndWorkingStep, setEndWorkingStep] = useState(0);
    // const [Des1, setDes1] = useState('');
    // const [Des2, setDes2] = useState('');
    // const [Des3, setDes3] = useState('');


    const HandlerRowInputChange = (value,type,item) => {    
        if (parseInt(type) === 10) { setLotNo(AccessData.IsDBNULL(value, '')); }
        else if (parseInt(type) === 7) { 
            if(item.item){  
                let t=item.item; 
                setProductionBOMNo(AccessData.IsDBNULL(t.Code, '')); 
                setProductionBOMVersionCode(AccessData.IsDBNULL(t.Version, ''));
                let newdt3 = ListBOM.filter((item) => {
                    return AccessData.IsDBNULL(t.Code, '')===item.item.Code;
                }).map((item) => ({
                    label: item.item.Version,
                    value: item.item.Version,
                    item: item.item
                }));
                setListBOMVersion(newdt3);
            }
        }
        else if (parseInt(type) === 42) { setProductionBOMVersionCode(AccessData.IsDBNULL(value, '')); }
        else if (parseInt(type) === 27) { setRoutingNo(AccessData.IsDBNULL(value, '')); }
        else if (parseInt(type) === 52) { setLotSize(AccessData.IsDBNULL(value, 0)); }


        // if (parseInt(type) === 1) { setRowID(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 2) { setStatus(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 3) { setProdOrderNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 4) { setLineNo(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 5) { setItemNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 6) { setWorkOrderNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 8) { setVariantCode(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 9) { setUnitofMeasureCode(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 11) { setDescription(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 12) { setLocationCode(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 13) { setSourceCode(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 14) { setQuantity(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 15) { setFinishedQuantity(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 16) { setRemainingQuantity(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 17) { setQtyperUnitofMeasure(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 18) { setScrapPer(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 19) { setUsagePer(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 20) { setDueDate(AccessData.IsDBNULL(value, moment(value).format('yyyy-MM-DD HH:mm:ss'))); }
        // if (parseInt(type) === 21) { setStartingDate(AccessData.IsDBNULL(value, moment(value).format('yyyy-MM-DD HH:mm:ss'))); }
        // if (parseInt(type) === 22) { setStartingTime(AccessData.IsDBNULL(value, moment(value).format('yyyy-MM-DD HH:mm:ss'))); }
        // if (parseInt(type) === 23) { setEndingDate(AccessData.IsDBNULL(value, moment(value).format('yyyy-MM-DD HH:mm:ss'))); }
        // if (parseInt(type) === 24) { setEndingTime(AccessData.IsDBNULL(value, moment(value).format('yyyy-MM-DD HH:mm:ss'))); }
        // if (parseInt(type) === 25) { setPlanningLevelCode(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 26) { setPriority(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 28) { setReceiptNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 29) { setUnitCost(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 30) { setUnitCostLCY(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 31) { setCostAmount(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 32) { setCostAmountLCY(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 33) { setCompletelyInvoiced(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 34) { setCurrencyCode(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 35) { setSingleLevelMaterialCost(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 36) { setSingleLevelCapacityCost(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 37) { setSingleLevelSubcontrdCost(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 38) { setSingleLevelCapOvhdCost(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 39) { setSingleLevelMfgOvhdCost(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 40) { setStartingDateTime(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 41) { setEndingDateTime(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 43) { setRMLocationCode(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 44) { setRoutingType(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 45) { setMPSOrder(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 46) { setPlanningFlexibility(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 47) { setIndirectCostPer(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 48) { setOverheadRate(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 49) { setQtytoReceive(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 50) { setScrapLocation(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 51) { setBatch(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 53) { setBORVersionCode(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 54) { setFixedScrapQuantity(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 55) { setWorkShiftCode(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 56) { setDepartmentCode(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 57) { setQtyRemainingToReceive(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 58) { setQtyToWorkOrder(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 59) { setFinishedDefectQuantity(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 60) { setQtyDefectToReceive(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 61) { setDefectLocationCode(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 62) { setTransferLocation(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 63) { setExpirationDate(AccessData.IsDBNULL(value, moment(value).format('yyyy-MM-DD HH:mm:ss'))); }
        // if (parseInt(type) === 64) { setProductionDate(AccessData.IsDBNULL(value, moment(value).format('yyyy-MM-DD HH:mm:ss'))); }
        // if (parseInt(type) === 65) { setChecked(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 66) { setSalesOrderNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 67) { setLoginID(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 68) { setDocumentNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 69) { setTransferedQuantity(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 70) { setQtytoTransfer(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 71) { setItemName(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 72) { setDateofManufFinish(AccessData.IsDBNULL(value, moment(value).format('yyyy-MM-DD'))); }
        // if (parseInt(type) === 73) { setItemSpecification(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 74) { setQuantitytoFinish(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 75) { setQuantityFinished(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 76) { setQuantityRemaining(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 77) { setQuantitytoTransfer(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 78) { setQuantityTransfered(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 79) { setOutstandingQuantity(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 80) { setDesignNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 81) { setJoin(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 82) { setJoinItemNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 83) { setBlanketOrderNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 84) { setTechnicalStandards(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 85) { setTechnicalDocs(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 86) { setDescription2(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 87) { setWorkShopCode(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 88) { setBatchNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 89) { setBOMNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 90) { setItemStatus(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 91) { setReleasedDate(AccessData.IsDBNULL(value, moment(value).format('yyyy-MM-DD'))); }
        // if (parseInt(type) === 92) { setStageCode(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 93) { setWorkingStep(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 94) { setTechnicalStandards2(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 95) { setTechnicalDocs2(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 96) { setEndWorkingStep(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 97) { setDes1(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 98) { setDes2(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 99) { setDes3(AccessData.IsDBNULL(value, '')); }

    }
   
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
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Work Order Line",
                "[Production BOM No_]=N'" + AccessData.IsDBNULL(ProductionBOMNo, '') + "'"+
                ",[Lot No_]=N'" + AccessData.IsDBNULL(LotNo, '') + "'"+
                ",[Routing No_]=N'" + AccessData.IsDBNULL(RoutingNo, '') + "'"+
                ",[Production BOM Version Code]=N'" + AccessData.IsDBNULL(ProductionBOMVersionCode, '') + "'"+
                ",[Lot Size]=" + AccessData.IsDBNULL(LotSize, 0) 
                ," [RowID]=" + RowID);
            // ",[RowID]=" + AccessData.IsDBNULL(RowID, 0)
                    // ",[Status]=" + AccessData.IsDBNULL(Status, 0)
                    // ",[Prod_ Order No_]=N'" + AccessData.IsDBNULL(ProdOrderNo, '') + "'"
                    // ",[Line No_]=" + AccessData.IsDBNULL(LineNo, 0)
                    // ",[Item No_]=N'" + AccessData.IsDBNULL(ItemNo, '') + "'"
                    // ",[Work Order No_]=N'" + AccessData.IsDBNULL(WorkOrderNo, '') + "'"
                    // ",[Variant Code]=N'" + AccessData.IsDBNULL(VariantCode, '') + "'"
                    // ",[Unit of Measure Code]=N'" + AccessData.IsDBNULL(UnitofMeasureCode, '') + "'"
                    // ",[Description]=N'" + AccessData.IsDBNULL(Description, '') + "'"
                    // ",[Location Code]=N'" + AccessData.IsDBNULL(LocationCode, '') + "'"
                    // ",[Source Code]=N'" + AccessData.IsDBNULL(SourceCode, '') + "'"
                    // ",[Quantity]=" + AccessData.IsDBNULL(Quantity, 0)
                    // ",[Finished Quantity]=" + AccessData.IsDBNULL(FinishedQuantity, 0)
                    // ",[Remaining Quantity]=" + AccessData.IsDBNULL(RemainingQuantity, 0)
                    // ",[Qty_ per Unit of Measure]=" + AccessData.IsDBNULL(QtyperUnitofMeasure, 0)
                    // ",[Scrap %]=" + AccessData.IsDBNULL(ScrapPer, 0)
                    // ",[Usage %]=" + AccessData.IsDBNULL(UsagePer, 0)
                    // ",[Due Date]='" + moment(DueDate).format('yyyy-MM-DD HH:mm') + "'"
                    // ",[Starting Date]='" + moment(StartingDate).format('yyyy-MM-DD HH:mm') + "'"
                    // ",[Starting Time]='" + moment(StartingTime).format('yyyy-MM-DD HH:mm') + "'"
                    // ",[Ending Date]='" + moment(EndingDate).format('yyyy-MM-DD HH:mm') + "'"
                    // ",[Ending Time]='" + moment(EndingTime).format('yyyy-MM-DD HH:mm') + "'"
                    // ",[Planning Level Code]=" + AccessData.IsDBNULL(PlanningLevelCode, 0)
                    // ",[Priority]=" + AccessData.IsDBNULL(Priority, 0)
                    // ",[Receipt No_]=N'" + AccessData.IsDBNULL(ReceiptNo, '') + "'"
                    // ",[Unit Cost]=" + AccessData.IsDBNULL(UnitCost, 0)
                    // ",[Unit Cost (LCY)]=" + AccessData.IsDBNULL(UnitCostLCY, 0)
                    // ",[Cost Amount]=" + AccessData.IsDBNULL(CostAmount, 0)
                    // ",[Cost Amount (LCY)]=" + AccessData.IsDBNULL(CostAmountLCY, 0)
                    // ",[Completely Invoiced]=" + AccessData.IsDBNULL(CompletelyInvoiced, 0)
                    // ",[Currency Code]=N'" + AccessData.IsDBNULL(CurrencyCode, '') + "'"
                    // ",[Single-Level Material Cost]=" + AccessData.IsDBNULL(SingleLevelMaterialCost, 0)
                    // ",[Single-Level Capacity Cost]=" + AccessData.IsDBNULL(SingleLevelCapacityCost, 0)
                    // ",[Single-Level Subcontrd_ Cost]=" + AccessData.IsDBNULL(SingleLevelSubcontrdCost, 0)
                    // ",[Single-Level Cap_ Ovhd Cost]=" + AccessData.IsDBNULL(SingleLevelCapOvhdCost, 0)
                    // ",[Single-Level Mfg_ Ovhd Cost]=" + AccessData.IsDBNULL(SingleLevelMfgOvhdCost, 0)
                    // ",[Starting Date-Time]=" + AccessData.IsDBNULL(StartingDateTime, 0)
                    // ",[Ending Date-Time]=" + AccessData.IsDBNULL(EndingDateTime, 0)
                    // ",[RM Location Code]=N'" + AccessData.IsDBNULL(RMLocationCode, '') + "'"
                    // ",[Routing Type]=" + AccessData.IsDBNULL(RoutingType, 0)
                    // ",[MPS Order]=" + AccessData.IsDBNULL(MPSOrder, 0)
                    // ",[Planning Flexibility]=" + AccessData.IsDBNULL(PlanningFlexibility, 0)
                    // ",[Indirect Cost %]=" + AccessData.IsDBNULL(IndirectCostPer, 0)
                    // ",[Overhead Rate]=" + AccessData.IsDBNULL(OverheadRate, 0)
                    // ",[Qty_ to Receive]=" + AccessData.IsDBNULL(QtytoReceive, 0)
                    // ",[Scrap Location]=N'" + AccessData.IsDBNULL(ScrapLocation, '') + "'"
                    // ",[Batch]=" + AccessData.IsDBNULL(Batch, 0)
                    // ",[BOR Version Code]=" + AccessData.IsDBNULL(BORVersionCode, 0)
                    // ",[Fixed Scrap Quantity]=" + AccessData.IsDBNULL(FixedScrapQuantity, 0)
                    // ",[Work Shift Code]=N'" + AccessData.IsDBNULL(WorkShiftCode, '') + "'"
                    // ",[Department Code]=N'" + AccessData.IsDBNULL(DepartmentCode, '') + "'"
                    // ",[Qty_ Remaining To Receive]=" + AccessData.IsDBNULL(QtyRemainingToReceive, 0)
                    // ",[Qty_ To Work Order]=" + AccessData.IsDBNULL(QtyToWorkOrder, 0)
                    // ",[Finished Defect Quantity]=" + AccessData.IsDBNULL(FinishedDefectQuantity, 0)
                    // ",[Qty_ Defect To Receive]=" + AccessData.IsDBNULL(QtyDefectToReceive, 0)
                    // ",[Defect Location Code]=N'" + AccessData.IsDBNULL(DefectLocationCode, '') + "'"
                    // ",[Transfer Location]=N'" + AccessData.IsDBNULL(TransferLocation, '') + "'"
                    // ",[Expiration Date]='" + moment(ExpirationDate).format('yyyy-MM-DD HH:mm') + "'"
                    // ",[Production Date]='" + moment(ProductionDate).format('yyyy-MM-DD HH:mm') + "'"
                    // ",[Checked]=" + AccessData.IsDBNULL(Checked, 0)
                    // ",[Sales Order No_]=N'" + AccessData.IsDBNULL(SalesOrderNo, '') + "'"
                    // ",[Login ID]=N'" + AccessData.IsDBNULL(LoginID, '') + "'"
                    // ",[Document No_]=N'" + AccessData.IsDBNULL(DocumentNo, '') + "'"
                    // ",[Transfered Quantity]=" + AccessData.IsDBNULL(TransferedQuantity, 0)
                    // ",[Qty_ to Transfer]=" + AccessData.IsDBNULL(QtytoTransfer, 0)
                    // ",[Item Name]=N'" + AccessData.IsDBNULL(ItemName, '') + "'"
                    // ",[Date of Manuf_ Finish]='" + moment(DateofManufFinish).format('yyyy-MM-DD') + "'"
                    // ",[Item Specification]=N'" + AccessData.IsDBNULL(ItemSpecification, '') + "'"
                    // ",[Quantity to Finish]=" + AccessData.IsDBNULL(QuantitytoFinish, 0)
                    // ",[Quantity Finished]=" + AccessData.IsDBNULL(QuantityFinished, 0)
                    // ",[Quantity Remaining]=" + AccessData.IsDBNULL(QuantityRemaining, 0)
                    // ",[Quantity to Transfer]=" + AccessData.IsDBNULL(QuantitytoTransfer, 0)
                    // ",[Quantity Transfered]=" + AccessData.IsDBNULL(QuantityTransfered, 0)
                    // ",[Outstanding Quantity]=" + AccessData.IsDBNULL(OutstandingQuantity, 0)
                    // ",[Design No_]=N'" + AccessData.IsDBNULL(DesignNo, '') + "'"
                    // ",[Join]=" + AccessData.IsDBNULL(Join, 0)
                    // ",[Join Item No_]=N'" + AccessData.IsDBNULL(JoinItemNo, '') + "'"
                    // ",[Blanket Order No_]=N'" + AccessData.IsDBNULL(BlanketOrderNo, '') + "'"
                    // ",[Technical Standards]=N'" + AccessData.IsDBNULL(TechnicalStandards, '') + "'"
                    // ",[Technical Docs]=N'" + AccessData.IsDBNULL(TechnicalDocs, '') + "'"
                    // ",[Description 2]=N'" + AccessData.IsDBNULL(Description2, '') + "'"
                    // ",[WorkShop Code]=N'" + AccessData.IsDBNULL(WorkShopCode, '') + "'"
                    // ",[Batch No_]=N'" + AccessData.IsDBNULL(BatchNo, '') + "'"
                    // ",[BOM No_]=N'" + AccessData.IsDBNULL(BOMNo, '') + "'"
                    // ",[Item Status]=" + AccessData.IsDBNULL(ItemStatus, 0)
                    // ",[Released Date]='" + moment(ReleasedDate).format('yyyy-MM-DD') + "'"
                    // ",[Stage Code]=N'" + AccessData.IsDBNULL(StageCode, '') + "'"
                    // ",[Working Step]=" + AccessData.IsDBNULL(WorkingStep, 0)
                    // ",[Technical Standards 2]=N'" + AccessData.IsDBNULL(TechnicalStandards2, '') + "'"
                    // ",[Technical Docs 2]=N'" + AccessData.IsDBNULL(TechnicalDocs2, '') + "'"
                    // ",[End Working Step]=" + AccessData.IsDBNULL(EndWorkingStep, 0)
                    // ",[Des 1]=N'" + AccessData.IsDBNULL(Des1, '') + "'"
                    // ",[Des 2]=N'" + AccessData.IsDBNULL(Des2, '') + "'"
                    // ",[Des 3]=N'" + AccessData.IsDBNULL(Des3, '') + "'"

            let pC = await AccessData.SetDatabase(idsql, idsql, sql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF);
                //OpenNotic(0, "Success", "Bạn đã cập nhật " + AccessData.IsDBNULL(itemSelect.ItemNo, '')+" " +AccessData.IsDBNULL(itemSelect.ItemName, '') + " thành công!!!\r\n", 's', null);            
                CloseModal();
                ResetValueColumn();
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể cập nhật dữ liệu??? " + pC.value[0].toString(), 'e', null);
            }            
        }
        setLoading(false);
    }
    // const Delete = async (item) => { 
    //     setLoading(true);       
    //     let check = 0;
    //     let error = '';
    //     let rid = 0;
    //     let eno = "";
    //     let ename = "";  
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
    //         error += "Chưa chọn nhân sự để xóa!!!.\r\n";
    //     }
    //     else{
    //         rid = AccessData.IsDBNULL(item.RowID,0); 
    //         eno = AccessData.IsDBNULL(item.ItemNo,''); 
    //         ename = AccessData.IsDBNULL(item.ItemName,'');
    //     }     
    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{
    //         let sql = "";
    //         sql += await AccessData.GetListColumnTableDatabaseDelete(idsql,pwsql,"Work Order Line"," [RowID]="+rid + ";"); 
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
    // const OpenModalAdd = async () =>{
    //     OpenModal(1,"Thêm mới dữ liệu","",'',null);
    // }
    const OpenModalEdit = async () =>{
        OpenModal(2, "Chỉnh sửa [#" + AccessData.IsDBNULL(itemSelect.ItemNo, '')+"] " +AccessData.IsDBNULL(itemSelect.ItemName, ''), "", '', itemSelect);
    }
    // const OpenModalDelete = async () =>{
    //     OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.ItemNo, '') + " " + AccessData.IsDBNULL(itemSelect.ItemName, ''), 'w', null);
    // }


    const [ListBOM, setListBOM] = useState([]);
    const [ListBOMVersion, setListBOMVersion] = useState([]);
    const GetListBOM = async (itemno) => {
        let strSQL = `SELECT [RowID],[No_] [Code],[Version],[Description],[Item No_] [ItemNo] FROM [Production BOM Header] 
                    WHERE [Blocked] = 0 AND [Item No_] = N'${itemno}' AND ([Status] = 4 OR [Status] = 100) 
                    ORDER BY [Item No_],[No_],[Version];`;
        let h = null;
        h = await AccessData.GetDataTable(idsql, pwsql, strSQL);     
        if(h){
            let list = h.value[0];   
            if(list){
                let newdt2 = list.map((item) => ({
                    label: item.Code +" ver "+ item.Version,
                    value: item.Code,
                    item: item
                }));
                setListBOM(newdt2);
                newdt2 = list.map((item) => ({
                    label: item.Version,
                    value: item.Version,
                    item: item
                }));
                setListBOMVersion(newdt2);
            }            
        }        
    }

    useEffect(() => {
        (async () => {
            await GetListDef(1);  
            setHeader(props.header);        
            let t = AccessData.CheckRolesUser(props.data.UserRoles, props.codemenu);
            setMenuRoles(t[0]);
        })();
    }, []);

    return (
        type === 0 ? (
            <div className={`flex flex-wrap w-full py-1 px-1`}>
                <div className='flex flex-wrap w-full bg-[#fff] overflow-x-hidden py-1'>
                    <div className="flex flex-wrap w-full items-center">
                        <Button type={0} {...props} item={null} hide={false} title={"Reload dữ liệu"} HandleButtonClick={RollBackMainPage} params={{bgstyle1:"bg-blue-800 hover:bg-blue-700",wh:""}}
                            icon={<BsArrowClockwise size={18} color='#fff' />}/>
                        {/* {((parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) && parseInt(header.Status) < 2) ? (
                            <Button type={0} {...props} item={null} hide={false} title={"Thêm mới dữ liệu"} HandleButtonClick={OpenModalAdd} params={{bgstyle1:"bg-green-600 hover:bg-green-400",wh:""}}
                            icon={<FaPlus size={18} color='#fff'/>}/>
                        ) : (null)} */}
                        {parseInt(itemSelect.RowID) > 0 && parseInt(header.Status) < 2 && parseInt(header.Open) === 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                           <Button type={2} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalEdit} params={{}}/>
                        ) : (null)}
                        {/* {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Position) !== 5 && parseInt(header.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <Button type={3} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalDelete} params={{}}/>
                        ) : (null)} */}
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
                            SumColumn={false}
                            indexCol={false}
                            FixColumn={0}
                            ArrayColumn={{
                                Title: ['Mã','Tên, quy cách','Số lượng','ĐVT','Số lô','Kích thước lô','Mã BOM','Phiên bản BOM','Mã quy trình','Slg dự nhập TP','Slg đã nhập TP','Slg còn lại','Đã kiểm','Batch'],
                                Column: ['ItemNo','ItemName','Quantity','UOMName','LotNo','LotSize','ProductionBOMNo','ProductionBOMVersionCode','RoutingNo','QtytoReceive','FinishedQuantity','RemainingQuantity','Checked','Batch'],
                                ColumnType: ['','','n|2','','','n|2','','','','n|2','n|2','n|2','checkbox|1','checkbox|1'],
                                ColumnClass: ['','','','','','','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','','','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Status','Status','Status','Status','Status','Status','Status','Status','Status','Status','Status',`>${header.Open?header.Open:"1"}`],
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
