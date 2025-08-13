import { useState, useEffect } from "react";
import AccessData from '../../../../AccessData/AccessData';
// import logocmp from '../../Assets/Logo.png';
// import { TfiMenu } from "react-icons/tfi";
// import {MdOutlineCheckBox} from "react-icons/md";
import { GrClose } from "react-icons/gr";
//import {TfiFilter} from "react-icons/tfi";
import { FaList } from "react-icons/fa";
// import { MdOutlineLockReset } from "react-icons/md";
// import { MdKeyboardDoubleArrowUp } from "react-icons/md";
// import { MdKeyboardDoubleArrowDown } from "react-icons/md";
//import {BsArrowClockwise, BsSearch} from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsInfo } from "react-icons/bs";
// import {RiEdit2Line} from "react-icons/ri";
import { FaPlus } from "react-icons/fa";
// import { IoIosTrash } from "react-icons/io";//IoMdCheckbox,
//import moment from "moment";
import Pagination from "../../../Views/Pagination/Pagination";
// import { BsFillFlagFill } from "react-icons/bs";
// import AccessData from "../../../AccessData/AccessData";
// import { useNavigate} from "react-router-dom";
// import { debounce } from "lodash";
// import Loading2 from '../../../Assets/Loading2.gif';
import { debounce } from "lodash";
// import RowInput from "../../../Views/RowInput/RowInput";
import Button from "../../../Views/Button/Button";
//import IVShowBufferItemQuantity from './IVShowBufferItemQuantity';
import moment from "moment";
import RowInput from "../../../Views/RowInput/RowInput";
import IVShowBufferItemQuantity from "./IVShowBufferItemQuantity";
import { Loading } from "../../../Common";
import InputSearchList from "../../../Views/RowInput/InputSearchList";
import { TableAutomatic } from "../../../Common/TableAutomatic";

export default function ItemNegativeAdjustmentLine(props) {
    // const nagative = useNavigate(); 
    //const codemenu =  useState(props.codemenu);   
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [userID] = useState(props.data.tb[0].UserID);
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
    const tb = "Item Journal Line";
    const [showModal, setShowModal] = useState(false);
    const [typeModal, setTypeModal] = useState('');
    const [typeWModal, setTypeWModal] = useState('');
    const [titleModal, setTitleModal] = useState('');
    const [contentModal, setContentModal] = useState('');
    const [itemModal, setItemModal] = useState('');

    const OpenModal = (type,title,content,typeW,item) =>{
        setShowModal(true);
        setTypeModal(type);
        setTitleModal(title);
        setContentModal(content);
        setTypeWModal(typeW.toLowerCase());
        setItemModal(item);

        if(type===1){
            ResetValueColumn();
            // (async () => {
            //     //await GetListStandardTask("");
            // })();
        }else if(type===2 || type===22 || type === "d"){
            if(item){
                let no = AccessData.IsDBNULL(item.ItemNo, '');
                let qtyper = AccessData.IsDBNULL(item.QtyperUnitofMeasure, 0);
                setJournalTemplateName(AccessData.IsDBNULL(item.JournalTemplateName, ''));
                setJournalBatchName(AccessData.IsDBNULL(item.JournalBatchName, ''));
                setLineNo(AccessData.IsDBNULL(item.LineNo, 0));
                setItemNo(no);
                setVariantCode(AccessData.IsDBNULL(item.VariantCode, ''));
                setPostingDate(moment(item.PostingDate).format('yyyy-MM-DD'));
                setDocumentType(AccessData.IsDBNULL(item.DocumentType, 0));
                setSourceNo(AccessData.IsDBNULL(item.SourceNo, ''));
                setDocumentNo(AccessData.IsDBNULL(item.DocumentNo, ''));
                setDescription(AccessData.IsDBNULL(item.Description, ''));
                setLocationCode(AccessData.IsDBNULL(item.LocationCode, ''));
                setInventoryPostingGroup(AccessData.IsDBNULL(item.InventoryPostingGroup, ''));
                setCurrencyCode(AccessData.IsDBNULL(item.CurrencyCode, ''));
                setQuantity(AccessData.IsDBNULL(item.Quantity, 0));
                setInvoicedQuantity(AccessData.IsDBNULL(item.InvoicedQuantity, 0));
                setReasonCode(AccessData.IsDBNULL(item.ReasonCode, ''));
                setExpirationDate(moment(item.ExpirationDate).format('yyyy-MM-DD'));
                setDocumentDate(moment(item.DocumentDate).format('yyyy-MM-DD'));
                setPostingNoSeries(AccessData.IsDBNULL(item.PostingNoSeries, ''));
                setRowID(AccessData.IsDBNULL(item.RowID, 0));
                setLoginID(AccessData.IsDBNULL(item.LoginID, ''),);
                setUserID(AccessData.IsDBNULL(item.UserID, ''));
                setLotNo(AccessData.IsDBNULL(item.LotNo, ''));
                setUnitofMeasureCode(AccessData.IsDBNULL(item.UnitofMeasureCode, ''));
                setQtyperUnitofMeasure(qtyper);
                setUnitCost(AccessData.IsDBNULL(item.UnitCost, 0));
                setUnitCostLCY(AccessData.IsDBNULL(item.UnitCostLCY, 0));
                setAmount(AccessData.IsDBNULL(item.Amount, 0));
                setAmountLCY(AccessData.IsDBNULL(item.AmountLCY, 0));
                setSourceCode(AccessData.IsDBNULL(item.SourceCode, ''));
                setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, ''));
                setCurrencyFactor(AccessData.IsDBNULL(item.CurrencyFactor, 0));

                //setUnitAmount(AccessData.IsDBNULL(item.UnitAmount, 0));
                // setDiscountAmount(AccessData.IsDBNULL(item.DiscountAmount, 0));
                // setSalespersPurchCode(AccessData.IsDBNULL(item.SalespersPurchCode, ''));
                // setAppliestoEntry(AccessData.IsDBNULL(item.AppliestoEntry, 0));
                // setItemShptEntryNo(AccessData.IsDBNULL(item.ItemShptEntryNo, 0));
                // setIndirectCostPer(AccessData.IsDBNULL(item.IndirectCostPer, 0));
                // setSourceType(AccessData.IsDBNULL(item.SourceType, 0));
                //setRecurringMethod(AccessData.IsDBNULL(item.RecurringMethod, 0));
                // setRecurringFrequency(AccessData.IsDBNULL(item.RecurringFrequency, ''));
                // setDropShipment(AccessData.IsDBNULL(item.DropShipment, 0));
                // setTransactionType(AccessData.IsDBNULL(item.TransactionType, ''));
                // setTransportMethod(AccessData.IsDBNULL(item.TransportMethod, ''));
                // setCountryCode(AccessData.IsDBNULL(item.CountryCode, ''));
                // setNewLocationCode(AccessData.IsDBNULL(item.NewLocationCode, ''));
                // setQtyCalculated(AccessData.IsDBNULL(item.QtyCalculated, 0));
                // setQtyPhysInventory(AccessData.IsDBNULL(item.QtyPhysInventory, 0));
                // setLastItemLedgerEntryNo(AccessData.IsDBNULL(item.LastItemLedgerEntryNo, 0));
                // setPhysInventory(AccessData.IsDBNULL(item.PhysInventory, 0));
                // setGenProdPostingGroup(AccessData.IsDBNULL(item.GenProdPostingGroup, ''));
                // setEntryExitPoint(AccessData.IsDBNULL(item.EntryExitPoint, ''));
                // setExternalDocumentNo(AccessData.IsDBNULL(item.ExternalDocumentNo, ''));
                // setArea(AccessData.IsDBNULL(item.Area, ''));
                // setTransactionSpecification(AccessData.IsDBNULL(item.TransactionSpecification, ''));
                // setSourceCurrencyCode(AccessData.IsDBNULL(item.SourceCurrencyCode, ''));
                // setProdOrderNo(AccessData.IsDBNULL(item.ProdOrderNo, ''));
                // setBinCode(AccessData.IsDBNULL(item.BinCode, ''));
                //setNewBinCode(AccessData.IsDBNULL(item.NewBinCode, ''));
                // setDerivedfromBlanketOrder(AccessData.IsDBNULL(item.DerivedfromBlanketOrder, 0));
                // setQuantityBase(AccessData.IsDBNULL(item.QuantityBase, 0));
                // setInvoicedQtyBase(AccessData.IsDBNULL(item.InvoicedQtyBase, 0));
                // setLevel(AccessData.IsDBNULL(item.Level, 0));
                // setFlushingMethod(AccessData.IsDBNULL(item.FlushingMethod, 0));
                // setChangedbyUser(AccessData.IsDBNULL(item.ChangedbyUser, 0));
                // setCrossReferenceNo(AccessData.IsDBNULL(item.CrossReferenceNo, ''));
                // setOriginallyOrderedNo(AccessData.IsDBNULL(item.OriginallyOrderedNo, ''));
                // setOriginallyCountryCode(AccessData.IsDBNULL(item.OriginallyCountryCode, ''));
                // setOutofStockSubstitution(AccessData.IsDBNULL(item.OutofStockSubstitution, 0));
                // setItemCategoryCode(AccessData.IsDBNULL(item.ItemCategoryCode, ''));
                // setNonstock(AccessData.IsDBNULL(item.Nonstock, 0));
                // setPurchasingCode(AccessData.IsDBNULL(item.PurchasingCode, ''));
                // setProductGroupCode(AccessData.IsDBNULL(item.ProductGroupCode, ''));
                // setTransferOrderNo(AccessData.IsDBNULL(item.TransferOrderNo, ''));
                // setPlannedDeliveryDate(moment(item.PlannedDeliveryDate).format('yyyy-MM-DD HH:mm'));
                // setOrderDate(moment(item.OrderDate).format('yyyy-MM-DD HH:mm'));
                // setValueEntryType(AccessData.IsDBNULL(item.ValueEntryType, 0));
                // setItemChargeNo(AccessData.IsDBNULL(item.ItemChargeNo, ''));
                // setInventoryValueCalculated(AccessData.IsDBNULL(item.InventoryValueCalculated, 0));
                // setInventoryValueRevalued(AccessData.IsDBNULL(item.InventoryValueRevalued, 0));
                // setVarianceType(AccessData.IsDBNULL(item.VarianceType, 0));
                // setInventoryValuePer(AccessData.IsDBNULL(item.InventoryValuePer, 0));
                // setPartialRevaluation(AccessData.IsDBNULL(item.PartialRevaluation, 0));
                // setAppliesfromEntry(AccessData.IsDBNULL(item.AppliesfromEntry, 0));
                // setInvoiceNo(AccessData.IsDBNULL(item.InvoiceNo, ''));
                // setUnitCostCalculated(AccessData.IsDBNULL(item.UnitCostCalculated, 0));
                // setUnitCostRevalued(AccessData.IsDBNULL(item.UnitCostRevalued, 0));
                // setAppliedAmount(AccessData.IsDBNULL(item.AppliedAmount, 0));
                // setUpdateStandardCost(AccessData.IsDBNULL(item.UpdateStandardCost, 0));
                // setCorrection(AccessData.IsDBNULL(item.Correction, 0));
                // setAdjustment(AccessData.IsDBNULL(item.Adjustment, 0));
                // setAppliestoValueEntry(AccessData.IsDBNULL(item.AppliestoValueEntry, 0));
                // setType(AccessData.IsDBNULL(item.Type, 0));
                // setNo(AccessData.IsDBNULL(item.No, ''));
                // setOperationNo(AccessData.IsDBNULL(item.OperationNo, ''));
                // setWorkCenterNo(AccessData.IsDBNULL(item.WorkCenterNo, ''));
                // setSetupTime(AccessData.IsDBNULL(item.SetupTime, 0));
                // setRunTime(AccessData.IsDBNULL(item.RunTime, 0));
                // setStopTime(AccessData.IsDBNULL(item.StopTime, 0));
                // setOutputQuantity(AccessData.IsDBNULL(item.OutputQuantity, 0));
                // setScrapQuantity(AccessData.IsDBNULL(item.ScrapQuantity, 0));
                // setConcurrentCapacity(AccessData.IsDBNULL(item.ConcurrentCapacity, 0));
                // setSetupTimeBase(AccessData.IsDBNULL(item.SetupTimeBase, 0));
                // setRunTimeBase(AccessData.IsDBNULL(item.RunTimeBase, 0));
                // setStopTimeBase(AccessData.IsDBNULL(item.StopTimeBase, 0));
                // setOutputQuantityBase(AccessData.IsDBNULL(item.OutputQuantityBase, 0));
                // setScrapQuantityBase(AccessData.IsDBNULL(item.ScrapQuantityBase, 0));
                // setCapUnitofMeasureCode(AccessData.IsDBNULL(item.CapUnitofMeasureCode, ''));
                // setQtyperCapUnitofMeasure(AccessData.IsDBNULL(item.QtyperCapUnitofMeasure, 0));
                // setStartingTime(moment(item.StartingTime).format('yyyy-MM-DD HH:mm'));
                // setEndingTime(moment(item.EndingTime).format('yyyy-MM-DD HH:mm'));
                // setProdOrderLineNo(AccessData.IsDBNULL(item.ProdOrderLineNo, 0));
                // setRoutingNo(AccessData.IsDBNULL(item.RoutingNo, ''));
                // setRoutingReferenceNo(AccessData.IsDBNULL(item.RoutingReferenceNo, 0));
                // setProdOrderCompLineNo(AccessData.IsDBNULL(item.ProdOrderCompLineNo, 0));
                // setStatus(AccessData.IsDBNULL(item.Status, 0));
                // setUnitCostCalculation(AccessData.IsDBNULL(item.UnitCostCalculation, 0));
                // setSubcontracting(AccessData.IsDBNULL(item.Subcontracting, 0));
                // setStopCode(AccessData.IsDBNULL(item.StopCode, ''));
                // setScrapCode(AccessData.IsDBNULL(item.ScrapCode, ''));
                // setWorkCenterGroupCode(AccessData.IsDBNULL(item.WorkCenterGroupCode, ''));
                // setWorkShiftCode(AccessData.IsDBNULL(item.WorkShiftCode, ''));
                // setServiceOrderNo(AccessData.IsDBNULL(item.ServiceOrderNo, ''));
                // setSerialNo(AccessData.IsDBNULL(item.SerialNo, ''));
                // setWarrantyDate(moment(item.WarrantyDate).format('yyyy-MM-DD HH:mm'));
                // setNewSerialNo(AccessData.IsDBNULL(item.NewSerialNo, ''));
                // setNewLotNo(AccessData.IsDBNULL(item.NewLotNo, ''));
                // setReturnReasonCode(AccessData.IsDBNULL(item.ReturnReasonCode, ''));
                // setPhysInvtCountingPeriodCode(AccessData.IsDBNULL(item.PhysInvtCountingPeriodCode, ''));
                // setPhysInvtCountingPeriodType(AccessData.IsDBNULL(item.PhysInvtCountingPeriodType, 0));
                // setOverheadRate(AccessData.IsDBNULL(item.OverheadRate, 0));
                // setSingleLevelMaterialCost(AccessData.IsDBNULL(item.SingleLevelMaterialCost, 0));
                // setSingleLevelCapacityCost(AccessData.IsDBNULL(item.SingleLevelCapacityCost, 0));
                // setSingleLevelSubcontrdCost(AccessData.IsDBNULL(item.SingleLevelSubcontrdCost, 0));
                // setSingleLevelCapOvhdCost(AccessData.IsDBNULL(item.SingleLevelCapOvhdCost, 0));
                // setSingleLevelMfgOvhdCost(AccessData.IsDBNULL(item.SingleLevelMfgOvhdCost, 0));
                // setRolledupMaterialCost(AccessData.IsDBNULL(item.RolledupMaterialCost, 0));
                // setRolledupCapacityCost(AccessData.IsDBNULL(item.RolledupCapacityCost, 0));
                // setRolledupSubcontractedCost(AccessData.IsDBNULL(item.RolledupSubcontractedCost, 0));
                // setRolledupMfgOvhdCost(AccessData.IsDBNULL(item.RolledupMfgOvhdCost, 0));
                // setRolledupCapOverheadCost(AccessData.IsDBNULL(item.RolledupCapOverheadCost, 0));
                // setVATBaseAmount(AccessData.IsDBNULL(item.VATBaseAmount, 0));
                // setVATAmount(AccessData.IsDBNULL(item.VATAmount, 0));
                // setLineDiscountPer(AccessData.IsDBNULL(item.LineDiscountPer, 0));
                // setTaxPer(AccessData.IsDBNULL(item.TaxPer, 0));
                // setTaxBaseAmount(AccessData.IsDBNULL(item.TaxBaseAmount, 0));
                // setTaxAmount(AccessData.IsDBNULL(item.TaxAmount, 0));
                // setProductionDate(moment(item.ProductionDate).format('yyyy-MM-DD HH:mm'));
                // setAllowInvoiceDisc(AccessData.IsDBNULL(item.AllowInvoiceDisc, 0));
                // setVATPer(AccessData.IsDBNULL(item.VATPer, 0));
                // setShippingAgentCode(AccessData.IsDBNULL(item.ShippingAgentCode, ''));
                // setShippingAgentServiceCode(AccessData.IsDBNULL(item.ShippingAgentServiceCode, ''));
                // setDescription2(AccessData.IsDBNULL(item.Description2, ''));
                // setParentSourceNo(AccessData.IsDBNULL(item.ParentSourceNo, ''));
                // setVATProdPostingGroup(AccessData.IsDBNULL(item.VATProdPostingGroup, ''));
                // setVATBusPostingGroup(AccessData.IsDBNULL(item.VATBusPostingGroup, ''));
                // setQtytoInvoice(AccessData.IsDBNULL(item.QtytoInvoice, 0));
                // setCustomNo(AccessData.IsDBNULL(item.CustomNo, ''));
                // setCustomDate(moment(item.CustomDate).format('yyyy-MM-DD HH:mm'));
                // setParentLotNo(AccessData.IsDBNULL(item.ParentLotNo, ''));
                // setGLDebitAccount(AccessData.IsDBNULL(item.GLDebitAccount, ''));
                // setGLCreditAccount(AccessData.IsDBNULL(item.GLCreditAccount, ''));
                // setDepartmentCode(AccessData.IsDBNULL(item.DepartmentCode, ''));
                // setErrorCode(AccessData.IsDBNULL(item.ErrorCode, ''));
                // setErrorQuantity(AccessData.IsDBNULL(item.ErrorQuantity, 0));
                // setExperimentNo(AccessData.IsDBNULL(item.ExperimentNo, ''));
                // setErrorUnitofMeasure(AccessData.IsDBNULL(item.ErrorUnitofMeasure, ''));
                // setSampledUnitofMeasure(AccessData.IsDBNULL(item.SampledUnitofMeasure, ''));
                // setOpennedUnitofMeasure(AccessData.IsDBNULL(item.OpennedUnitofMeasure, ''));
                // setSampledQuantity(AccessData.IsDBNULL(item.SampledQuantity, 0));
                // setOpennedQuantity(AccessData.IsDBNULL(item.OpennedQuantity, 0));
                // setTransferedQuantity(AccessData.IsDBNULL(item.TransferedQuantity, 0));
                // setTransferedUnitofMeasure(AccessData.IsDBNULL(item.TransferedUnitofMeasure, ''));
                // setSalesQuantity(AccessData.IsDBNULL(item.SalesQuantity, 0));
                // setSalesUnitofMeasure(AccessData.IsDBNULL(item.SalesUnitofMeasure, ''));
                // setUseTax(AccessData.IsDBNULL(item.UseTax, 0));
                // setRetailUnitofMeasure(AccessData.IsDBNULL(item.RetailUnitofMeasure, ''));
                // setRetailQuantity(AccessData.IsDBNULL(item.RetailQuantity, 0));
                // setTransferedQtyperUnitofMeasure(AccessData.IsDBNULL(item.TransferedQtyperUnitofMeasure, 0));
                // setSalesQtyperUnitofMeasure(AccessData.IsDBNULL(item.SalesQtyperUnitofMeasure, 0));
                // setRetailQtyperUnitofMeasure(AccessData.IsDBNULL(item.RetailQtyperUnitofMeasure, 0));
                // setVisaNo(AccessData.IsDBNULL(item.VisaNo, ''));
                // setGoodQuantity(AccessData.IsDBNULL(item.GoodQuantity, 0));
                // setBinReceipt(AccessData.IsDBNULL(item.BinReceipt, 0));
                // setReatilQuantity(AccessData.IsDBNULL(item.ReatilQuantity, 0));
                // setDocumentLot(AccessData.IsDBNULL(item.DocumentLot, ''));
                // setVendorLotNo(AccessData.IsDBNULL(item.VendorLotNo, ''));
                // setUsagePer(AccessData.IsDBNULL(item.UsagePer, 0));
                // setGenBusPostingGroup(AccessData.IsDBNULL(item.GenBusPostingGroup, ''));
                // setOriginallyOrderedVarCode(AccessData.IsDBNULL(item.OriginallyOrderedVarCode, ''));
                // setExperimentCheck(AccessData.IsDBNULL(item.ExperimentCheck, 0));
                // setSampledQtyperUnitofMeasure(AccessData.IsDBNULL(item.SampledQtyperUnitofMeasure, 0));
                // setReceivedNo(AccessData.IsDBNULL(item.ReceivedNo, ''));
                // setDateReceived(moment(item.DateReceived).format('yyyy-MM-DD'));
                // setShippedNo(AccessData.IsDBNULL(item.ShippedNo, ''));
                // setDateShipped(moment(item.DateShipped).format('yyyy-MM-DD'));
                // setDueDate(moment(item.DueDate).format('yyyy-MM-DD HH:mm'));
                // setBatchNo(AccessData.IsDBNULL(item.BatchNo, ''));
                // setItemStatus(AccessData.IsDBNULL(item.ItemStatus, 0));
                // setVendorItemName(AccessData.IsDBNULL(item.VendorItemName, ''));
                // setOriginalLineNo(AccessData.IsDBNULL(item.OriginalLineNo, 0));
                // setManufacturingCountry(AccessData.IsDBNULL(item.ManufacturingCountry, ''));
                // setManufacturingDate(moment(item.ManufacturingDate).format('yyyy-MM-DD'));
                // setExpiryDate(moment(item.ExpiryDate).format('yyyy-MM-DD'));
                // setRetestDate(moment(item.RetestDate).format('yyyy-MM-DD'));
                // setQuantityBreakdown(AccessData.IsDBNULL(item.QuantityBreakdown, 0));
                // setDateofDocEntry(moment(item.DateofDocEntry).format('yyyy-MM-DD'));
                // setComments(AccessData.IsDBNULL(item.Comments, ''));
                // setSystemDate(moment(item.SystemDate).format('yyyy-MM-DD HH:mm'));
                // setRollLength(AccessData.IsDBNULL(item.RollLength, ''));
                // setQCDG(AccessData.IsDBNULL(item.QCDG, ''));
                // setQCVC(AccessData.IsDBNULL(item.QCVC, ''));
                // setQCH(AccessData.IsDBNULL(item.QCH, ''));
                // setQCTH(AccessData.IsDBNULL(item.QCTH, ''));
                // setLOAI(AccessData.IsDBNULL(item.LOAI, ''));
                // setMAU(AccessData.IsDBNULL(item.MAU, 0));
                // setTPH(AccessData.IsDBNULL(item.TPH, 0));
                // setMAUKHAC(AccessData.IsDBNULL(item.MAUKHAC, 0));
                // setDepartment(AccessData.IsDBNULL(item.Department, ''));
                // setSoPKN(AccessData.IsDBNULL(item.SoPKN, ''));
                // setLotNo2(AccessData.IsDBNULL(item.LotNo2, ''));
                // setDinhMucTP(AccessData.IsDBNULL(item.DinhMucTP, 0));
                // setLoPhu(AccessData.IsDBNULL(item.LoPhu, ''));
                // setTotalQuantity(AccessData.IsDBNULL(item.TotalQuantity, 0));
                // setWorkShopCode(AccessData.IsDBNULL(item.WorkShopCode, ''));
                // setStageCode(AccessData.IsDBNULL(item.StageCode, ''));
                // setWorkingStep(AccessData.IsDBNULL(item.WorkingStep, 0));
                // setOriginofMaterial(AccessData.IsDBNULL(item.OriginofMaterial, ''));
                // setPONo(AccessData.IsDBNULL(item.PONo, ''));
                // setJobNo(AccessData.IsDBNULL(item.JobNo, ''));

                (async () => {
                    await GetListLotNo(no,LocationCode,ResponsibilityCenter,SourceCode);
                    let typegroupby = ",.[Location Code],.[Source Code],.[Responsibility Center],.[Lot No_],.[Variant Code]";
                    let sqlBuff = await AccessData.ReturnSQLTableQuantityInOrder(idsql, pwsql, 1, typegroupby, "", no, LocationCode, ResponsibilityCenter, SourceCode, LotNo, VariantCode, "", 0, 0, "", 0);
                    let h = await AccessData.GetDataTable(idsql, pwsql, sqlBuff);
                    if (h) {
                        let list = h.value[0];
                        if (list) {
                            for (let i = 0; i < list.length; i++) {
                                let item = list[i];                                
                                let OQ = AccessData.IsDBNULL(item.OrderQuantity, 0) / qtyper;
                                let SQ = AccessData.IsDBNULL(item.Stock, 0) / qtyper;
                                setQuantityBase(SQ-OQ);
                            }
                        }
                    }  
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
                            onClick={() => {CloseModal();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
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
        else if (typeModal === 1 || typeModal === 2) {
            //let bgro = "";
            //if (typeModal === 2 || typeModal === 22) { bgro = "bg-gray-100 text-gray-500"; }
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => { CloseModal(); ResetValueColumn(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap px-1">
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={ItemNo} List={ListItem} type={0} params={{ readOnly: typeModal === 22 || typeModal === 2 ? true : false, allowClear: false, type: 4, kind: 'selectwitem', id: 'RowI4', mode: '',showSearch:true, 
                                title: 'Mã hàng hóa',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={UnitofMeasureCode} List={ListItemUOM} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:54,kind:'selectwitem',id:'RowI54',mode:'',showSearch:true,
                                title:'ĐVT',require:" (*)",bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={Quantity} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 14, kind: 'decimal', id: 'RowI14', mode: '', 
                                title: 'Số lượng',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={QuantityBase} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 14, kind: 'decimal', id: 'RowI14', mode: '', 
                                title: 'Slg khả dụng', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md bg-gray-100', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={UnitCost} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 17, kind: 'decimal', id: 'RowI17', mode: '', 
                                title: 'Giá vốn', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={Amount} List={null} type={0} params={{ readOnly:  true, allowClear: false, type: 19, kind: 'decimal', id: 'RowI19', mode: '', 
                                title: 'Thành tiền', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={LotNo} List={ListLotNo} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: true, type: 120, kind: 'selectwitem', id: 'RowI120', mode: '',showSearch:true, 
                                title: 'Số lô', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={ExpirationDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 30, kind: 'date', id: 'RowI30', mode: '', 
                                title: 'Hạn sử dụng', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={VariantCode} List={ListVendor} type={0} params={{ readOnly:true, allowClear: false, type: 5, kind: 'select', id: 'RowI5', mode: '', 
                                title: 'Nhà cung cấp', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md bg-gray-100', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={ReasonCode} List={ListReason} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 28, kind: 'select', id: 'RowI28', mode: '',showSearch:true, 
                                title: 'Nguyên do', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={Description} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 10, kind: 'textarea', id: 'RowI10', mode: '', 
                                title: 'Ghi chú', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={QtyperUnitofMeasure} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 52, kind: 'decimal', id: 'RowI52', mode: '', 
                                title: 'Slg quy đổi',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md bg-gray-100', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                    <>{/* <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={JournalTemplateName} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:1,kind:'input'	,id:'RowI1',mode:'',title:'Journal Template Name',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={JournalBatchName} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:2,kind:'input'	,id:'RowI2',mode:'',title:'Journal Batch Name',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={LineNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:3,kind:'int'	,id:'RowI3',mode:'',title:'Line No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PostingDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:6,kind:'datetime'	,id:'RowI6',mode:'',title:'Posting Date',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DocumentType} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:7,kind:'int'	,id:'RowI7',mode:'',title:'Document Type',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SourceNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:8,kind:'input'	,id:'RowI8',mode:'',title:'Source No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DocumentNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:9,kind:'input'	,id:'RowI9',mode:'',title:'Document No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={LocationCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:11,kind:'input'	,id:'RowI11',mode:'',title:'Location Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={InventoryPostingGroup} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:12,kind:'input'	,id:'RowI12',mode:'',title:'Inventory Posting Group',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CurrencyCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:13,kind:'input'	,id:'RowI13',mode:'',title:'Currency Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={InvoicedQuantity} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:15,kind:'decimal'	,id:'RowI15',mode:'',title:'Invoiced Quantity',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={UnitAmount} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:16,kind:'decimal'	,id:'RowI16',mode:'',title:'Unit Amount',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={UnitCostLCY} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:18,kind:'decimal'	,id:'RowI18',mode:'',title:'Unit Cost (LCY)',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={AmountLCY} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:20,kind:'decimal'	,id:'RowI20',mode:'',title:'Amount (LCY)',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DiscountAmount} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:21,kind:'decimal'	,id:'RowI21',mode:'',title:'Discount Amount',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SalespersPurchCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:22,kind:'input'	,id:'RowI22',mode:'',title:'Salespers__Purch_ Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SourceCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:23,kind:'input'	,id:'RowI23',mode:'',title:'Source Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={AppliestoEntry} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:24,kind:'int'	,id:'RowI24',mode:'',title:'Applies-to Entry',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ItemShptEntryNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:25,kind:'int'	,id:'RowI25',mode:'',title:'Item Shpt_ Entry No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={IndirectCostPer} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:26,kind:'decimal'	,id:'RowI26',mode:'',title:'Indirect Cost %',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SourceType} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:27,kind:'int'	,id:'RowI27',mode:'',title:'Source Type',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RecurringMethod} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:29,kind:'int'	,id:'RowI29',mode:'',title:'Recurring Method',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RecurringFrequency} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:31,kind:'input'	,id:'RowI31',mode:'',title:'Recurring Frequency',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DropShipment} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:32,kind:'int'	,id:'RowI32',mode:'',title:'Drop Shipment',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={TransactionType} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:33,kind:'input'	,id:'RowI33',mode:'',title:'Transaction Type',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={TransportMethod} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:34,kind:'input'	,id:'RowI34',mode:'',title:'Transport Method',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CountryCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:35,kind:'input'	,id:'RowI35',mode:'',title:'Country Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={NewLocationCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:36,kind:'input'	,id:'RowI36',mode:'',title:'New Location Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={QtyCalculated} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:37,kind:'decimal'	,id:'RowI37',mode:'',title:'Qty_ (Calculated)',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={QtyPhysInventory} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:38,kind:'decimal'	,id:'RowI38',mode:'',title:'Qty_ (Phys_ Inventory)',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={LastItemLedgerEntryNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:39,kind:'int'	,id:'RowI39',mode:'',title:'Last Item Ledger Entry No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PhysInventory} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:40,kind:'int'	,id:'RowI40',mode:'',title:'Phys_ Inventory',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ResponsibilityCenter} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:41,kind:'input'	,id:'RowI41',mode:'',title:'Responsibility Center',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={GenProdPostingGroup} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:42,kind:'input'	,id:'RowI42',mode:'',title:'Gen_ Prod_ Posting Group',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={EntryExitPoint} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:43,kind:'input'	,id:'RowI43',mode:'',title:'Entry_Exit Point',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DocumentDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:44,kind:'datetime'	,id:'RowI44',mode:'',title:'Document Date',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ExternalDocumentNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:45,kind:'input'	,id:'RowI45',mode:'',title:'External Document No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Area} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:46,kind:'input'	,id:'RowI46',mode:'',title:'Area',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={TransactionSpecification} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:47,kind:'input'	,id:'RowI47',mode:'',title:'Transaction Specification',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PostingNoSeries} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:48,kind:'input'	,id:'RowI48',mode:'',title:'Posting No_ Series',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SourceCurrencyCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:49,kind:'input'	,id:'RowI49',mode:'',title:'Source Currency Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ProdOrderNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:50,kind:'input'	,id:'RowI50',mode:'',title:'Prod_ Order No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BinCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:51,kind:'input'	,id:'RowI51',mode:'',title:'Bin Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={NewBinCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:53,kind:'input'	,id:'RowI53',mode:'',title:'New Bin Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DerivedfromBlanketOrder} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:55,kind:'int'	,id:'RowI55',mode:'',title:'Derived from Blanket Order',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={QuantityBase} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:56,kind:'decimal'	,id:'RowI56',mode:'',title:'Quantity (Base)',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={InvoicedQtyBase} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:57,kind:'decimal'	,id:'RowI57',mode:'',title:'Invoiced Qty_ (Base)',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Level} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:58,kind:'int'	,id:'RowI58',mode:'',title:'Level',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={FlushingMethod} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:59,kind:'int'	,id:'RowI59',mode:'',title:'Flushing Method',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ChangedbyUser} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:60,kind:'int'	,id:'RowI60',mode:'',title:'Changed by User',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CrossReferenceNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:61,kind:'input'	,id:'RowI61',mode:'',title:'Cross-Reference No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={OriginallyOrderedNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:62,kind:'input'	,id:'RowI62',mode:'',title:'Originally Ordered No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={OriginallyCountryCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:63,kind:'input'	,id:'RowI63',mode:'',title:'Originally Country Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={OutofStockSubstitution} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:64,kind:'int'	,id:'RowI64',mode:'',title:'Out-of-Stock Substitution',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ItemCategoryCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:65,kind:'input'	,id:'RowI65',mode:'',title:'Item Category Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Nonstock} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:66,kind:'int'	,id:'RowI66',mode:'',title:'Nonstock',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PurchasingCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:67,kind:'input'	,id:'RowI67',mode:'',title:'Purchasing Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ProductGroupCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:68,kind:'input'	,id:'RowI68',mode:'',title:'Product Group Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={TransferOrderNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:69,kind:'input'	,id:'RowI69',mode:'',title:'Transfer Order No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PlannedDeliveryDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:70,kind:'datetime'	,id:'RowI70',mode:'',title:'Planned Delivery Date',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={OrderDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:71,kind:'datetime'	,id:'RowI71',mode:'',title:'Order Date',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ValueEntryType} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:72,kind:'int'	,id:'RowI72',mode:'',title:'Value Entry Type',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ItemChargeNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:73,kind:'input'	,id:'RowI73',mode:'',title:'Item Charge No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={InventoryValueCalculated} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:74,kind:'decimal'	,id:'RowI74',mode:'',title:'Inventory Value (Calculated)',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={InventoryValueRevalued} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:75,kind:'decimal'	,id:'RowI75',mode:'',title:'Inventory Value (Revalued)',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VarianceType} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:76,kind:'int'	,id:'RowI76',mode:'',title:'Variance Type',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={InventoryValuePer} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:77,kind:'int'	,id:'RowI77',mode:'',title:'Inventory Value Per',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PartialRevaluation} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:78,kind:'int'	,id:'RowI78',mode:'',title:'Partial Revaluation',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={AppliesfromEntry} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:79,kind:'int'	,id:'RowI79',mode:'',title:'Applies-from Entry',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={InvoiceNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:80,kind:'input'	,id:'RowI80',mode:'',title:'Invoice No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={UnitCostCalculated} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:81,kind:'decimal'	,id:'RowI81',mode:'',title:'Unit Cost (Calculated)',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={UnitCostRevalued} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:82,kind:'decimal'	,id:'RowI82',mode:'',title:'Unit Cost (Revalued)',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={AppliedAmount} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:83,kind:'decimal'	,id:'RowI83',mode:'',title:'Applied Amount',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={UpdateStandardCost} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:84,kind:'int'	,id:'RowI84',mode:'',title:'Update Standard Cost',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Correction} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:85,kind:'int'	,id:'RowI85',mode:'',title:'Correction',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Adjustment} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:86,kind:'int'	,id:'RowI86',mode:'',title:'Adjustment',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={AppliestoValueEntry} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:87,kind:'int'	,id:'RowI87',mode:'',title:'Applies-to Value Entry',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Type} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:88,kind:'int'	,id:'RowI88',mode:'',title:'Type',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={No} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:89,kind:'input'	,id:'RowI89',mode:'',title:'No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={OperationNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:90,kind:'input'	,id:'RowI90',mode:'',title:'Operation No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={WorkCenterNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:91,kind:'input'	,id:'RowI91',mode:'',title:'Work Center No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SetupTime} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:92,kind:'decimal'	,id:'RowI92',mode:'',title:'Setup Time',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RunTime} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:93,kind:'decimal'	,id:'RowI93',mode:'',title:'Run Time',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={StopTime} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:94,kind:'decimal'	,id:'RowI94',mode:'',title:'Stop Time',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={OutputQuantity} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:95,kind:'decimal'	,id:'RowI95',mode:'',title:'Output Quantity',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ScrapQuantity} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:96,kind:'decimal'	,id:'RowI96',mode:'',title:'Scrap Quantity',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ConcurrentCapacity} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:97,kind:'decimal'	,id:'RowI97',mode:'',title:'Concurrent Capacity',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SetupTimeBase} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:98,kind:'decimal'	,id:'RowI98',mode:'',title:'Setup Time (Base)',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RunTimeBase} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:99,kind:'decimal'	,id:'RowI99',mode:'',title:'Run Time (Base)',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={StopTimeBase} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:100,kind:'decimal'	,id:'RowI100',mode:'',title:'Stop Time (Base)',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={OutputQuantityBase} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:101,kind:'decimal'	,id:'RowI101',mode:'',title:'Output Quantity (Base)',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ScrapQuantityBase} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:102,kind:'decimal'	,id:'RowI102',mode:'',title:'Scrap Quantity (Base)',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CapUnitofMeasureCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:103,kind:'input'	,id:'RowI103',mode:'',title:'Cap_ Unit of Measure Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={QtyperCapUnitofMeasure} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:104,kind:'decimal'	,id:'RowI104',mode:'',title:'Qty_ per Cap_ Unit of Measure',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={StartingTime} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:105,kind:'datetime'	,id:'RowI105',mode:'',title:'Starting Time',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={EndingTime} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:106,kind:'datetime'	,id:'RowI106',mode:'',title:'Ending Time',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ProdOrderLineNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:107,kind:'int'	,id:'RowI107',mode:'',title:'Prod_ Order Line No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RoutingNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:108,kind:'input'	,id:'RowI108',mode:'',title:'Routing No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RoutingReferenceNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:109,kind:'int'	,id:'RowI109',mode:'',title:'Routing Reference No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ProdOrderCompLineNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:110,kind:'int'	,id:'RowI110',mode:'',title:'Prod_ Order Comp_ Line No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Status} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:111,kind:'int'	,id:'RowI111',mode:'',title:'Status',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={UnitCostCalculation} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:112,kind:'int'	,id:'RowI112',mode:'',title:'Unit Cost Calculation',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Subcontracting} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:113,kind:'int'	,id:'RowI113',mode:'',title:'Subcontracting',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={StopCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:114,kind:'input'	,id:'RowI114',mode:'',title:'Stop Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ScrapCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:115,kind:'input'	,id:'RowI115',mode:'',title:'Scrap Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={WorkCenterGroupCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:116,kind:'input'	,id:'RowI116',mode:'',title:'Work Center Group Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={WorkShiftCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:117,kind:'input'	,id:'RowI117',mode:'',title:'Work Shift Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ServiceOrderNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:118,kind:'input'	,id:'RowI118',mode:'',title:'Service Order No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SerialNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:119,kind:'input'	,id:'RowI119',mode:'',title:'Serial No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={WarrantyDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:121,kind:'datetime'	,id:'RowI121',mode:'',title:'Warranty Date',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={NewSerialNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:122,kind:'input'	,id:'RowI122',mode:'',title:'New Serial No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={NewLotNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:123,kind:'input'	,id:'RowI123',mode:'',title:'New Lot No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ReturnReasonCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:124,kind:'input'	,id:'RowI124',mode:'',title:'Return Reason Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PhysInvtCountingPeriodCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:125,kind:'input'	,id:'RowI125',mode:'',title:'Phys Invt Counting Period Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PhysInvtCountingPeriodType} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:126,kind:'int'	,id:'RowI126',mode:'',title:'Phys Invt Counting Period Type',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={OverheadRate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:127,kind:'decimal'	,id:'RowI127',mode:'',title:'Overhead Rate',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SingleLevelMaterialCost} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:128,kind:'decimal'	,id:'RowI128',mode:'',title:'Single-Level Material Cost',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SingleLevelCapacityCost} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:129,kind:'decimal'	,id:'RowI129',mode:'',title:'Single-Level Capacity Cost',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SingleLevelSubcontrdCost} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:130,kind:'decimal'	,id:'RowI130',mode:'',title:'Single-Level Subcontrd_ Cost',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SingleLevelCapOvhdCost} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:131,kind:'decimal'	,id:'RowI131',mode:'',title:'Single-Level Cap_ Ovhd Cost',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SingleLevelMfgOvhdCost} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:132,kind:'decimal'	,id:'RowI132',mode:'',title:'Single-Level Mfg_ Ovhd Cost',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RolledupMaterialCost} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:133,kind:'decimal'	,id:'RowI133',mode:'',title:'Rolled-up Material Cost',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RolledupCapacityCost} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:134,kind:'decimal'	,id:'RowI134',mode:'',title:'Rolled-up Capacity Cost',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RolledupSubcontractedCost} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:135,kind:'decimal'	,id:'RowI135',mode:'',title:'Rolled-up Subcontracted Cost',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RolledupMfgOvhdCost} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:136,kind:'decimal'	,id:'RowI136',mode:'',title:'Rolled-up Mfg_ Ovhd Cost',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RolledupCapOverheadCost} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:137,kind:'decimal'	,id:'RowI137',mode:'',title:'Rolled-up Cap_ Overhead Cost',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATBaseAmount} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:138,kind:'decimal'	,id:'RowI138',mode:'',title:'VAT Base Amount',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATAmount} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:139,kind:'decimal'	,id:'RowI139',mode:'',title:'VAT Amount',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={LineDiscountPer} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:140,kind:'decimal'	,id:'RowI140',mode:'',title:'Line Discount %',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={TaxPer} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:141,kind:'decimal'	,id:'RowI141',mode:'',title:'Tax %',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={TaxBaseAmount} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:142,kind:'decimal'	,id:'RowI142',mode:'',title:'Tax Base Amount',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={TaxAmount} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:143,kind:'decimal'	,id:'RowI143',mode:'',title:'Tax Amount',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ProductionDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:144,kind:'datetime'	,id:'RowI144',mode:'',title:'Production Date',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={AllowInvoiceDisc} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:145,kind:'int'	,id:'RowI145',mode:'',title:'Allow Invoice Disc_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATPer} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:146,kind:'decimal'	,id:'RowI146',mode:'',title:'VAT %',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ShippingAgentCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:147,kind:'input'	,id:'RowI147',mode:'',title:'Shipping Agent Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ShippingAgentServiceCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:148,kind:'input'	,id:'RowI148',mode:'',title:'Shipping Agent Service Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Description2} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:149,kind:'input'	,id:'RowI149',mode:'',title:'Description 2',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ParentSourceNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:150,kind:'input'	,id:'RowI150',mode:'',title:'Parent Source No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATProdPostingGroup} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:151,kind:'input'	,id:'RowI151',mode:'',title:'VAT Prod_ Posting Group',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATBusPostingGroup} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:152,kind:'input'	,id:'RowI152',mode:'',title:'VAT Bus_ Posting Group',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={QtytoInvoice} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:153,kind:'decimal'	,id:'RowI153',mode:'',title:'Qty_ to Invoice',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CustomNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:154,kind:'input'	,id:'RowI154',mode:'',title:'Custom No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CustomDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:155,kind:'datetime'	,id:'RowI155',mode:'',title:'Custom Date',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ParentLotNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:156,kind:'input'	,id:'RowI156',mode:'',title:'Parent Lot No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CurrencyFactor} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:157,kind:'decimal'	,id:'RowI157',mode:'',title:'Currency Factor',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={GLDebitAccount} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:158,kind:'input'	,id:'RowI158',mode:'',title:'GL Debit Account',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={GLCreditAccount} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:159,kind:'input'	,id:'RowI159',mode:'',title:'GL Credit Account',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DepartmentCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:160,kind:'input'	,id:'RowI160',mode:'',title:'Department Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={UserID} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:161,kind:'input'	,id:'RowI161',mode:'',title:'User ID',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ErrorCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:162,kind:'input'	,id:'RowI162',mode:'',title:'Error Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ErrorQuantity} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:163,kind:'decimal'	,id:'RowI163',mode:'',title:'Error Quantity',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ExperimentNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:164,kind:'input'	,id:'RowI164',mode:'',title:'Experiment No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ErrorUnitofMeasure} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:165,kind:'input'	,id:'RowI165',mode:'',title:'Error Unit of Measure',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SampledUnitofMeasure} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:166,kind:'input'	,id:'RowI166',mode:'',title:'Sampled Unit of Measure',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={OpennedUnitofMeasure} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:167,kind:'input'	,id:'RowI167',mode:'',title:'Openned Unit of Measure',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SampledQuantity} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:168,kind:'decimal'	,id:'RowI168',mode:'',title:'Sampled Quantity',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={OpennedQuantity} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:169,kind:'decimal'	,id:'RowI169',mode:'',title:'Openned Quantity',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={TransferedQuantity} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:170,kind:'decimal'	,id:'RowI170',mode:'',title:'Transfered Quantity',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={TransferedUnitofMeasure} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:171,kind:'input'	,id:'RowI171',mode:'',title:'Transfered Unit of Measure',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SalesQuantity} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:172,kind:'decimal'	,id:'RowI172',mode:'',title:'Sales Quantity',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SalesUnitofMeasure} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:173,kind:'input'	,id:'RowI173',mode:'',title:'Sales Unit of Measure',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={UseTax} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:174,kind:'int'	,id:'RowI174',mode:'',title:'Use Tax',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RetailUnitofMeasure} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:175,kind:'input'	,id:'RowI175',mode:'',title:'Retail Unit of Measure',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RetailQuantity} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:176,kind:'decimal'	,id:'RowI176',mode:'',title:'Retail Quantity',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={TransferedQtyperUnitofMeasure} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:177,kind:'decimal'	,id:'RowI177',mode:'',title:'Transfered Qty_ per Unit of Measure',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SalesQtyperUnitofMeasure} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:178,kind:'decimal'	,id:'RowI178',mode:'',title:'Sales Qty_ per Unit of Measure',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RetailQtyperUnitofMeasure} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:179,kind:'decimal'	,id:'RowI179',mode:'',title:'Retail Qty_ per Unit of Measure',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VisaNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:180,kind:'input'	,id:'RowI180',mode:'',title:'Visa No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={GoodQuantity} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:181,kind:'decimal'	,id:'RowI181',mode:'',title:'Good Quantity',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BinReceipt} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:182,kind:'int'	,id:'RowI182',mode:'',title:'Bin Receipt',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ReatilQuantity} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:183,kind:'decimal'	,id:'RowI183',mode:'',title:'Reatil Quantity',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DocumentLot} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:184,kind:'input'	,id:'RowI184',mode:'',title:'Document Lot',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VendorLotNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:185,kind:'input'	,id:'RowI185',mode:'',title:'Vendor Lot No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={UsagePer} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:186,kind:'decimal'	,id:'RowI186',mode:'',title:'Usage %',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={GenBusPostingGroup} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:187,kind:'input'	,id:'RowI187',mode:'',title:'Gen_ Bus_ Posting Group',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={OriginallyOrderedVarCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:188,kind:'input'	,id:'RowI188',mode:'',title:'Originally Ordered Var_ Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ExperimentCheck} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:189,kind:'int'	,id:'RowI189',mode:'',title:'Experiment Check',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={LoginID} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:190,kind:'nchar'	,id:'RowI190',mode:'',title:'Login ID',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SampledQtyperUnitofMeasure} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:191,kind:'decimal'	,id:'RowI191',mode:'',title:'Sampled Qty_ per Unit of Measure',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ReceivedNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:192,kind:'input'	,id:'RowI192',mode:'',title:'Received No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DateReceived} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:193,kind:'date'	,id:'RowI193',mode:'',title:'Date Received',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ShippedNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:194,kind:'input'	,id:'RowI194',mode:'',title:'Shipped No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DateShipped} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:195,kind:'date'	,id:'RowI195',mode:'',title:'Date Shipped',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DueDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:196,kind:'datetime'	,id:'RowI196',mode:'',title:'Due Date',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BatchNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:197,kind:'input'	,id:'RowI197',mode:'',title:'Batch No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ItemStatus} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:198,kind:'int'	,id:'RowI198',mode:'',title:'Item Status',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VendorItemName} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:199,kind:'input'	,id:'RowI199',mode:'',title:'Vendor Item Name',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={OriginalLineNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:200,kind:'int'	,id:'RowI200',mode:'',title:'Original Line No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ManufacturingCountry} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:201,kind:'input'	,id:'RowI201',mode:'',title:'Manufacturing Country',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ManufacturingDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:202,kind:'date'	,id:'RowI202',mode:'',title:'Manufacturing Date',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ExpiryDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:203,kind:'date'	,id:'RowI203',mode:'',title:'Expiry Date',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RetestDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:204,kind:'date'	,id:'RowI204',mode:'',title:'Retest Date',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={QuantityBreakdown} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:205,kind:'decimal'	,id:'RowI205',mode:'',title:'Quantity Breakdown',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DateofDocEntry} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:206,kind:'date'	,id:'RowI206',mode:'',title:'Date of Doc_ Entry',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Comments} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:207,kind:'input'	,id:'RowI207',mode:'',title:'Comments',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SystemDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:208,kind:'datetime'	,id:'RowI208',mode:'',title:'System Date',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RollLength} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:209,kind:'input'	,id:'RowI209',mode:'',title:'Roll Length',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={QCDG} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:210,kind:'input'	,id:'RowI210',mode:'',title:'QCDG',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={QCVC} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:211,kind:'input'	,id:'RowI211',mode:'',title:'QCVC',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={QCH} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:212,kind:'input'	,id:'RowI212',mode:'',title:'QCH',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={QCTH} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:213,kind:'input'	,id:'RowI213',mode:'',title:'QCTH',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={LOAI} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:214,kind:'input'	,id:'RowI214',mode:'',title:'LOAI',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={MAU} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:215,kind:'decimal'	,id:'RowI215',mode:'',title:'MAU',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={TPH} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:216,kind:'decimal'	,id:'RowI216',mode:'',title:'TPH',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={MAUKHAC} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:217,kind:'decimal'	,id:'RowI217',mode:'',title:'MAUKHAC',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Department} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:218,kind:'input'	,id:'RowI218',mode:'',title:'Department',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SoPKN} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:219,kind:'input'	,id:'RowI219',mode:'',title:'SoPKN',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={LotNo2} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:220,kind:'input'	,id:'RowI220',mode:'',title:'Lot No_ 2',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DinhMucTP} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:221,kind:'decimal'	,id:'RowI221',mode:'',title:'DinhMucTP',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={LoPhu} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:222,kind:'input'	,id:'RowI222',mode:'',title:'LoPhu',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={TotalQuantity} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:223,kind:'decimal'	,id:'RowI223',mode:'',title:'Total Quantity',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={WorkShopCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:224,kind:'input'	,id:'RowI224',mode:'',title:'WorkShop Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={StageCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:225,kind:'input'	,id:'RowI225',mode:'',title:'Stage Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={WorkingStep} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:226,kind:'int'	,id:'RowI226',mode:'',title:'Working Step',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={OriginofMaterial} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:227,kind:'input'	,id:'RowI227',mode:'',title:'Origin of Material',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PONo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:228,kind:'input'	,id:'RowI228',mode:'',title:'PO No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RowID} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:229,kind:'int'	,id:'RowI229',mode:'',title:'RowID',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
<div className='flex items-center mb-2 w-full'>	<RowInput valueinput={JobNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:230,kind:'input'	,id:'RowI230',mode:'',title:'Job No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div> */}
</>

                    </div>
                    <div className="footerModal">
                        {parseInt(RowID) < 1 && typeModal === 1 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
                                Thêm mới
                            </button>
                        ) : (null)}
                        {parseInt(RowID) > 0 && typeModal === 2 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
                                Cập nhật
                            </button>
                        ) : (null)} 
                    </div>
                </div>
            );
        }
        else if (typeModal === 104) {
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => { CloseModal(); ResetValueColumn(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentModal}
                        </p>
                    </div>
                    <div className="footerModal">
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={debounce(() => { Delete(); CloseModal() }, 500)}>
                            Yes
                        </button>
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { CloseModal(); ResetValueColumn(); }}>
                            No
                        </button>
                    </div>
                </div>
            );
        }
        else if(typeModal===111){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="relative flex min-h-12 max-h-[calc(100vh-80px)] overflow-x-auto pb-2 items-center flex-wrap px-1 w-[calc(100vw-20px)]"> 
                        <IVShowBufferItemQuantity type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemModal} Doctype={1} 
                            params={{ItemNo:itemModal.ItemNo,ResponsibilityCenter:itemModal.ResponsibilityCenter,SourceCode:itemModal.SourceCode,LocationCode:itemModal.LocationCode
                                ,LotNo:itemModal.LotNo,VariantCode:itemModal.VariantCode,UOMName:itemModal.UOMName,QtyperUnitofMeasure:itemModal.QtyperUnitofMeasure
                            }} />
                    </div>
                </div>
            );
        }
        
        // else if(typeModal===500){//Form filter
        //     return(
        //         <div className="modaldiv3">
        //             <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
        //                 <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
        //                 <button className="btnCloseModal"
        //                     onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
        //                 </button>
        //             </div>
        //             <div className="bodyModal2 flex flexjustify-center items-center  max-w-2xl md:w-screen flex-wrap">
                        
        //             </div>
        //             <div className="footerModal">
        //                 <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
        //                     type="button" onClick={() => {setShowModal(false);GetListDef(1);}}>
        //                     <BsSearch size={16} color='#fff' className='mr-1'/>
        //                     Tìm kiếm
        //                 </button>
        //             </div>
        //         </div>
        //     );
        // }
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
        setJournalTemplateName(AccessData.IsDBNULL(header.JournalTemplateName,''));
        setJournalBatchName(AccessData.IsDBNULL(header.Name,''));
        setLineNo(0);
        setItemNo('');
        setVariantCode('');
        setPostingDate(moment(AccessData.IsDBNULL(header.PostingDate,'')).format('yyyy-MM-DD'));
        setDocumentType(AccessData.IsDBNULL(header.DocumentType,0));
        setSourceNo('');
        setDocumentNo(AccessData.IsDBNULL(header.No,''));
        setDescription('');
        setLocationCode(AccessData.IsDBNULL(header.LocationCode,''));
        setInventoryPostingGroup('');
        setCurrencyCode('VND');
        setQuantity(0);
        setQuantityBase(0);
        setInvoicedQuantity(0);
        setUnitCost(0);
        setUnitCostLCY(0);
        setAmount(0);
        setAmountLCY(0);
        setSourceCode(AccessData.IsDBNULL(header.SourceCode,''));
        setReasonCode('');
        setExpirationDate(moment(new Date()).format('yyyy-MM-DD'));
        setDocumentDate(moment(AccessData.IsDBNULL(header.DocumentDate,'')).format('yyyy-MM-DD'));
        setResponsibilityCenter(AccessData.IsDBNULL(header.ResponsibilityCenter,''));
        setPostingNoSeries(AccessData.IsDBNULL(header.PostingNoSeries,''));
        setQtyperUnitofMeasure(1);
        setUnitofMeasureCode('');        
        setLotNo('');
        setUserID(userID);
        setLoginID(userID);
        setRowID(0);
        setCurrencyFactor(1);

        // setUnitAmount(0);       
        // setDiscountAmount(0);
        // setSalespersPurchCode('');        
        // setAppliestoEntry(0);
        // setItemShptEntryNo(0);
        // setIndirectCostPer(0);
        // setSourceType(0);
        // setRecurringMethod(0);
        // setRecurringFrequency('');
        // setDropShipment(0);
        // setTransactionType('');
        // setTransportMethod('');
        // setCountryCode('');
        // setNewLocationCode('');
        // setQtyCalculated(0);
        // setQtyPhysInventory(0);
        // setLastItemLedgerEntryNo(0);
        // setPhysInventory(0);
        // setGenProdPostingGroup('');
        // setEntryExitPoint('');
        // setExternalDocumentNo('');
        // setArea('');
        // setTransactionSpecification('');
        // setSourceCurrencyCode('');
        // setProdOrderNo('');
        // setBinCode('');
        // setNewBinCode('');
        // setDerivedfromBlanketOrder(0);
        // setQuantityBase(0);
        // setInvoicedQtyBase(0);
        // setLevel(0);
        // setFlushingMethod(0);
        // setChangedbyUser(0);
        // setCrossReferenceNo('');
        // setOriginallyOrderedNo('');
        // setOriginallyCountryCode('');
        // setOutofStockSubstitution(0);
        // setItemCategoryCode('');
        // setNonstock(0);
        // setPurchasingCode('');
        // setProductGroupCode('');
        // setTransferOrderNo('');
        // setPlannedDeliveryDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setOrderDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setValueEntryType(0);
        // setItemChargeNo('');
        // setInventoryValueCalculated(0);
        // setInventoryValueRevalued(0);
        // setVarianceType(0);
        // setInventoryValuePer(0);
        // setPartialRevaluation(0);
        // setAppliesfromEntry(0);
        // setInvoiceNo('');
        // setUnitCostCalculated(0);
        // setUnitCostRevalued(0);
        // setAppliedAmount(0);
        // setUpdateStandardCost(0);
        // setCorrection(0);
        // setAdjustment(0);
        // setAppliestoValueEntry(0);
        // setType(0);
        // setNo('');
        // setOperationNo('');
        // setWorkCenterNo('');
        // setSetupTime(0);
        // setRunTime(0);
        // setStopTime(0);
        // setOutputQuantity(0);
        // setScrapQuantity(0);
        // setConcurrentCapacity(0);
        // setSetupTimeBase(0);
        // setRunTimeBase(0);
        // setStopTimeBase(0);
        // setOutputQuantityBase(0);
        // setScrapQuantityBase(0);
        // setCapUnitofMeasureCode('');
        // setQtyperCapUnitofMeasure(0);
        // setStartingTime(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setEndingTime(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setProdOrderLineNo(0);
        // setRoutingNo('');
        // setRoutingReferenceNo(0);
        // setProdOrderCompLineNo(0);
        // setStatus(0);
        // setUnitCostCalculation(0);
        // setSubcontracting(0);
        // setStopCode('');
        // setScrapCode('');
        // setWorkCenterGroupCode('');
        // setWorkShiftCode('');
        // setServiceOrderNo('');
        // setSerialNo('');
        // setWarrantyDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setNewSerialNo('');
        // setNewLotNo('');
        // setReturnReasonCode('');
        // setPhysInvtCountingPeriodCode('');
        // setPhysInvtCountingPeriodType(0);
        // setOverheadRate(0);
        // setSingleLevelMaterialCost(0);
        // setSingleLevelCapacityCost(0);
        // setSingleLevelSubcontrdCost(0);
        // setSingleLevelCapOvhdCost(0);
        // setSingleLevelMfgOvhdCost(0);
        // setRolledupMaterialCost(0);
        // setRolledupCapacityCost(0);
        // setRolledupSubcontractedCost(0);
        // setRolledupMfgOvhdCost(0);
        // setRolledupCapOverheadCost(0);
        // setVATBaseAmount(0);
        // setVATAmount(0);
        // setLineDiscountPer(0);
        // setTaxPer(0);
        // setTaxBaseAmount(0);
        // setTaxAmount(0);
        // setProductionDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setAllowInvoiceDisc(0);
        // setVATPer(0);
        // setShippingAgentCode('');
        // setShippingAgentServiceCode('');
        // setDescription2('');
        // setParentSourceNo('');
        // setVATProdPostingGroup('');
        // setVATBusPostingGroup('');
        // setQtytoInvoice(0);
        // setCustomNo('');
        // setCustomDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setParentLotNo('');
        // setGLDebitAccount('');
        // setGLCreditAccount('');
        // setDepartmentCode('');
        // setErrorCode('');
        // setErrorQuantity(0);
        // setExperimentNo('');
        // setErrorUnitofMeasure('');
        // setSampledUnitofMeasure('');
        // setOpennedUnitofMeasure('');
        // setSampledQuantity(0);
        // setOpennedQuantity(0);
        // setTransferedQuantity(0);
        // setTransferedUnitofMeasure('');
        // setSalesQuantity(0);
        // setSalesUnitofMeasure('');
        // setUseTax(0);
        // setRetailUnitofMeasure('');
        // setRetailQuantity(0);
        // setTransferedQtyperUnitofMeasure(0);
        // setSalesQtyperUnitofMeasure(0);
        // setRetailQtyperUnitofMeasure(0);
        // setVisaNo('');
        // setGoodQuantity(0);
        // setBinReceipt(0);
        // setReatilQuantity(0);
        // setDocumentLot('');
        // setVendorLotNo('');
        // setUsagePer(0);
        // setGenBusPostingGroup('');
        // setOriginallyOrderedVarCode('');
        // setExperimentCheck(0);
        // setSampledQtyperUnitofMeasure(0);
        // setReceivedNo('');
        // setDateReceived(moment(new Date()).format('yyyy-MM-DD'));
        // setShippedNo('');
        // setDateShipped(moment(new Date()).format('yyyy-MM-DD'));
        // setDueDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setBatchNo('');
        // setItemStatus(0);
        // setVendorItemName('');
        // setOriginalLineNo(0);
        // setManufacturingCountry('');
        // setManufacturingDate(moment(new Date()).format('yyyy-MM-DD'));
        // setExpiryDate(moment(new Date()).format('yyyy-MM-DD'));
        // setRetestDate(moment(new Date()).format('yyyy-MM-DD'));
        // setQuantityBreakdown(0);
        // setDateofDocEntry(moment(new Date()).format('yyyy-MM-DD'));
        // setComments('');
        // setSystemDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setRollLength('');
        // setQCDG('');
        // setQCVC('');
        // setQCH('');
        // setQCTH('');
        // setLOAI('');
        // setMAU(0);
        // setTPH(0);
        // setMAUKHAC(0);
        // setDepartment('');
        // setSoPKN('');
        // setLotNo2('');
        // setDinhMucTP(0);
        // setLoPhu('');
        // setTotalQuantity(0);
        // setWorkShopCode('');
        // setStageCode('');
        // setWorkingStep(0);
        // setOriginofMaterial('');
        // setPONo('');
        // setJobNo('');
        
        setItemSelect([]);
    }
    const [ffDocumentType] = useState(3);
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
        let n = AccessData.IsDBNULL(header.DocumentNo,"");
        if(n===""){            
            n = AccessData.IsDBNULL(header.No,"");
        }
        let typegroupby = ",.[Location Code],.[Source Code],.[Responsibility Center],.[Lot No_],.[Variant Code]";
        let sqlBuff = await AccessData.ReturnSQLTableQuantityInOrder(idsql,pwsql,1,typegroupby,"","","","","","","","",0,0,"",0);//Không loại trừ đơn hiện tại để Sum và group by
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
        a.[RowID],a.[Job No_] JobNo,i.[Name] [ItemName],u.[Description] UOMName,s.OrderQuantity,s.Stock StockQuantity
        FROM [${tb}] a LEFT JOIN [Item] i ON a.[Item No_]=i.[No_] LEFT JOIN [Unit of Measure] u ON a.[Unit of Measure Code]=u.[Code] 
        LEFT JOIN (${sqlBuff}) s ON a.[Item No_]=s.[ItemNo] AND a.[Responsibility Center]=s.[Responsibility Center] AND a.[Source Code]=s.[Source Code] AND a.[Location Code]=s.[Location Code] AND a.[Lot No_]=s.[Lot No_] AND a.[Variant Code] = s.[Variant Code]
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
                // let res = ({ Sum1: [],Sum2:[] }); 
                // let s1 = 0;
                // let s2 = 0;
                // for (let i = 0; i < list.length; i++) {
                //     let item = list[i];
                //     s1 += parseInt(AccessData.IsDBNULL(item.Quantity, 0));
                //     s2 += parseInt(AccessData.IsDBNULL(item.Amount, 0));
                // }
                // if (s1 !== 0) { res.Sum1.push(AccessData.FormatCurrency(s1, 2, ',')); }else{ res.Sum1.push(''); } 
                // if (s2 !== 0) { res.Sum2.push(AccessData.FormatCurrency(s2, 2, ',')); }else{ res.Sum2.push(''); }   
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

    const HandlerRowInputChange = (value,type,item) => {    
        if (parseInt(type) === 4) { 
            if(item){
                let t = item.item;
                let no = AccessData.IsDBNULL(t.No, '');
                let qtyper = AccessData.IsDBNULL(t.BaseQtyper, 1); 
                setItemNo(no); 
                setUnitofMeasureCode(AccessData.IsDBNULL(t.BaseUnitofMeasure, ''));
                setQtyperUnitofMeasure(qtyper);
                setQuantity(0);
                setInvoicedQuantity(0);
                setUnitCost(0);
                setUnitCostLCY(0);
                setAmount(0);
                setAmountLCY(0);
                (async () => {
                    await GetListItemUOM(no); 
                    await GetListLotNo(no,LocationCode,ResponsibilityCenter,SourceCode);
                    let typegroupby = ",.[Location Code],.[Source Code],.[Responsibility Center],.[Lot No_],.[Variant Code]";
                    let sqlBuff = await AccessData.ReturnSQLTableQuantityInOrder(idsql, pwsql, 1, typegroupby, "", no, LocationCode, ResponsibilityCenter, SourceCode, LotNo, VariantCode, "", 0, 0, "", 0);
                    let h = await AccessData.GetDataTable(idsql, pwsql, sqlBuff);
                    if (h) {
                        let list = h.value[0];
                        if (list) {
                            for (let i = 0; i < list.length; i++) {
                                let item = list[i];                                
                                let OQ = AccessData.IsDBNULL(item.OrderQuantity, 0) / qtyper;
                                let SQ = AccessData.IsDBNULL(item.Stock, 0) / qtyper;
                                setQuantityBase(SQ-OQ);
                            }
                        }
                    }  
                })();
            }
        }
        else if (parseInt(type) === 5) { 
            let vc = AccessData.IsDBNULL(value, '');
            setVariantCode(vc); 
            (async () => {
                let typegroupby = ",.[Location Code],.[Source Code],.[Responsibility Center],.[Lot No_],.[Variant Code]";
                let sqlBuff = await AccessData.ReturnSQLTableQuantityInOrder(idsql, pwsql, 1, typegroupby, "", ItemNo, LocationCode, ResponsibilityCenter, SourceCode, LotNo, vc, "", 0, 0, "", 0);
                let h = await AccessData.GetDataTable(idsql, pwsql, sqlBuff);
                if (h) {
                    let list = h.value[0];
                    if (list) {
                        for (let i = 0; i < list.length; i++) {
                            let item = list[i];
                            let qtyper = QtyperUnitofMeasure;
                            let OQ = AccessData.IsDBNULL(item.OrderQuantity, 0) / qtyper;
                            let SQ = AccessData.IsDBNULL(item.Stock, 0) / qtyper;
                            setQuantityBase(SQ-OQ);
                        }
                    }
                }  
            })();
        }
        else if (parseInt(type) === 10) { setDescription(AccessData.IsDBNULL(value, '')); }
        else if (parseInt(type) === 17) { 
            let u = AccessData.IsDBNULL(value, 0);
            setUnitCost(u); 
            let uLCY = u *  parseFloat(CurrencyFactor);
            setUnitCostLCY(uLCY); 
            let am = u * parseFloat(Quantity);
            let amLCY = uLCY * parseFloat(Quantity);
            setAmount(am);
            setAmountLCY(amLCY);            
        }
        //else if (parseInt(type) === 18) { setUnitCostLCY(AccessData.IsDBNULL(value, 0)); }
        else if (parseInt(type) === 14) { 
            let q = AccessData.IsDBNULL(value, 0);            
            setQuantity(q); 
            let am = q * parseFloat(UnitCost);
            let amLCY = q * parseFloat(UnitCostLCY);
            setAmount(am);
            setAmountLCY(amLCY);
        }
        //else if (parseInt(type) === 19) { setAmount(AccessData.IsDBNULL(value, 0)); }
        //else if (parseInt(type) === 20) { setAmountLCY(AccessData.IsDBNULL(value, 0)); }
        else if (parseInt(type) === 28) { setReasonCode(AccessData.IsDBNULL(value, '')); }
        else if (parseInt(type) === 54) {
            let qtyper = 1; 
            if(item){
                let t = item.item;
                setUnitofMeasureCode(AccessData.IsDBNULL(t.Code, '')); 
                qtyper=AccessData.IsDBNULL(t.QtyperUnitofMeasure, 1);
                setQtyperUnitofMeasure(qtyper);
            }
            (async () => {
                let typegroupby = ",.[Location Code],.[Source Code],.[Responsibility Center],.[Lot No_],.[Variant Code]";
                let sqlBuff = await AccessData.ReturnSQLTableQuantityInOrder(idsql, pwsql, 1, typegroupby, "", ItemNo, LocationCode, ResponsibilityCenter, SourceCode, LotNo, VariantCode, "", 0, 0, "", 0);
                let h = await AccessData.GetDataTable(idsql, pwsql, sqlBuff);
                if (h) {
                    let list = h.value[0];
                    if (list) {
                        for (let i = 0; i < list.length; i++) {
                            let item = list[i];
                            let OQ = AccessData.IsDBNULL(item.OrderQuantity, 0) / qtyper;
                            let SQ = AccessData.IsDBNULL(item.Stock, 0) / qtyper;
                            setQuantityBase(SQ-OQ);
                        }
                    }
                }  
            })();
            setQuantity(0);
            setInvoicedQuantity(0);
            setUnitCost(0);
            setUnitCostLCY(0);
            setAmount(0);
            setAmountLCY(0);
        }
        else if (parseInt(type) === 30) { setExpirationDate(moment(value).format('yyyy-MM-DD')); }
        else if (parseInt(type) === 120) { 
            if(item){
                let t = item.item;
                let ln = AccessData.IsDBNULL(t.LotNo, '');
                let ed = AccessData.IsDBNULL(moment(t.ExpirationDate).format('yyyy-MM-DD'), '');
                let vc = AccessData.IsDBNULL(t.VariantCode, '');
                setLotNo(ln); 
                setExpirationDate(ed);
                setVariantCode(vc);
                (async () => {
                    let typegroupby = ",.[Location Code],.[Source Code],.[Responsibility Center],.[Lot No_],.[Variant Code]";
                    let sqlBuff = await AccessData.ReturnSQLTableQuantityInOrder(idsql, pwsql, 1, typegroupby, "", ItemNo, LocationCode, ResponsibilityCenter, SourceCode, ln, vc, "", 0, 0, "", 0);
                    let h = await AccessData.GetDataTable(idsql, pwsql, sqlBuff);
                    if (h) {
                        let list = h.value[0];
                        if (list) {
                            for (let i = 0; i < list.length; i++) {
                                let item = list[i];
                                let qtyper = QtyperUnitofMeasure;
                                let OQ = AccessData.IsDBNULL(item.OrderQuantity, 0) / qtyper;
                                let SQ = AccessData.IsDBNULL(item.Stock, 0) / qtyper;
                                setQuantityBase(SQ-OQ);
                            }
                        }
                    }  
                })();
            }else{
                let ln = AccessData.IsDBNULL(value, ''); 
                let vc = "";
                setLotNo(ln); 
                setExpirationDate(moment(new Date()).format('yyyy-MM-DD'));
                setVariantCode(vc); 
                (async () => {
                    let typegroupby = ",.[Location Code],.[Source Code],.[Responsibility Center],.[Lot No_],.[Variant Code]";
                    let sqlBuff = await AccessData.ReturnSQLTableQuantityInOrder(idsql, pwsql, 1, typegroupby, "", ItemNo, LocationCode, ResponsibilityCenter, SourceCode, ln, vc, "", 0, 0, "", 0);
                    let h = await AccessData.GetDataTable(idsql, pwsql, sqlBuff);
                    if (h) {
                        let list = h.value[0];
                        if (list) {
                            for (let i = 0; i < list.length; i++) {
                                let item = list[i];
                                let qtyper = QtyperUnitofMeasure;
                                let OQ = AccessData.IsDBNULL(item.OrderQuantity, 0) / qtyper;
                                let SQ = AccessData.IsDBNULL(item.Stock, 0) / qtyper;
                                setQuantityBase(SQ-OQ);
                            }
                        }
                    }  
                })();
            }             
        }


    //     else if (parseInt(type) === 1) { setJournalTemplateName(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 2) { setJournalBatchName(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 3) { setLineNo(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 6) { setPostingDate(moment(value).format('yyyy-MM-DD HH:mm')); }
    // else if (parseInt(type) === 7) { setDocumentType(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 8) { setSourceNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 9) { setDocumentNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 11) { setLocationCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 12) { setInventoryPostingGroup(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 13) { setCurrencyCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 15) { setInvoicedQuantity(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 16) { setUnitAmount(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 21) { setDiscountAmount(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 22) { setSalespersPurchCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 23) { setSourceCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 24) { setAppliestoEntry(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 25) { setItemShptEntryNo(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 26) { setIndirectCostPer(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 27) { setSourceType(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 29) { setRecurringMethod(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 31) { setRecurringFrequency(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 32) { setDropShipment(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 33) { setTransactionType(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 34) { setTransportMethod(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 35) { setCountryCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 36) { setNewLocationCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 37) { setQtyCalculated(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 38) { setQtyPhysInventory(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 39) { setLastItemLedgerEntryNo(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 40) { setPhysInventory(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 41) { setResponsibilityCenter(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 42) { setGenProdPostingGroup(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 43) { setEntryExitPoint(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 44) { setDocumentDate(moment(value).format('yyyy-MM-DD HH:mm')); }
    // else if (parseInt(type) === 45) { setExternalDocumentNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 46) { setArea(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 47) { setTransactionSpecification(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 48) { setPostingNoSeries(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 49) { setSourceCurrencyCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 50) { setProdOrderNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 51) { setBinCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 52) { setQtyperUnitofMeasure(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 53) { setNewBinCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 55) { setDerivedfromBlanketOrder(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 56) { setQuantityBase(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 57) { setInvoicedQtyBase(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 58) { setLevel(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 59) { setFlushingMethod(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 60) { setChangedbyUser(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 61) { setCrossReferenceNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 62) { setOriginallyOrderedNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 63) { setOriginallyCountryCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 64) { setOutofStockSubstitution(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 65) { setItemCategoryCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 66) { setNonstock(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 67) { setPurchasingCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 68) { setProductGroupCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 69) { setTransferOrderNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 70) { setPlannedDeliveryDate(moment(value).format('yyyy-MM-DD HH:mm')); }
    // else if (parseInt(type) === 71) { setOrderDate(moment(value).format('yyyy-MM-DD HH:mm')); }
    // else if (parseInt(type) === 72) { setValueEntryType(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 73) { setItemChargeNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 74) { setInventoryValueCalculated(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 75) { setInventoryValueRevalued(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 76) { setVarianceType(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 77) { setInventoryValuePer(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 78) { setPartialRevaluation(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 79) { setAppliesfromEntry(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 80) { setInvoiceNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 81) { setUnitCostCalculated(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 82) { setUnitCostRevalued(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 83) { setAppliedAmount(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 84) { setUpdateStandardCost(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 85) { setCorrection(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 86) { setAdjustment(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 87) { setAppliestoValueEntry(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 88) { setType(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 89) { setNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 90) { setOperationNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 91) { setWorkCenterNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 92) { setSetupTime(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 93) { setRunTime(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 94) { setStopTime(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 95) { setOutputQuantity(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 96) { setScrapQuantity(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 97) { setConcurrentCapacity(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 98) { setSetupTimeBase(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 99) { setRunTimeBase(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 100) { setStopTimeBase(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 101) { setOutputQuantityBase(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 102) { setScrapQuantityBase(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 103) { setCapUnitofMeasureCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 104) { setQtyperCapUnitofMeasure(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 105) { setStartingTime(moment(value).format('yyyy-MM-DD HH:mm')); }
    // else if (parseInt(type) === 106) { setEndingTime(moment(value).format('yyyy-MM-DD HH:mm')); }
    // else if (parseInt(type) === 107) { setProdOrderLineNo(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 108) { setRoutingNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 109) { setRoutingReferenceNo(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 110) { setProdOrderCompLineNo(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 111) { setStatus(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 112) { setUnitCostCalculation(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 113) { setSubcontracting(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 114) { setStopCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 115) { setScrapCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 116) { setWorkCenterGroupCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 117) { setWorkShiftCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 118) { setServiceOrderNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 119) { setSerialNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 121) { setWarrantyDate(moment(value).format('yyyy-MM-DD HH:mm')); }
    // else if (parseInt(type) === 122) { setNewSerialNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 123) { setNewLotNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 124) { setReturnReasonCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 125) { setPhysInvtCountingPeriodCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 126) { setPhysInvtCountingPeriodType(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 127) { setOverheadRate(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 128) { setSingleLevelMaterialCost(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 129) { setSingleLevelCapacityCost(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 130) { setSingleLevelSubcontrdCost(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 131) { setSingleLevelCapOvhdCost(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 132) { setSingleLevelMfgOvhdCost(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 133) { setRolledupMaterialCost(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 134) { setRolledupCapacityCost(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 135) { setRolledupSubcontractedCost(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 136) { setRolledupMfgOvhdCost(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 137) { setRolledupCapOverheadCost(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 138) { setVATBaseAmount(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 139) { setVATAmount(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 140) { setLineDiscountPer(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 141) { setTaxPer(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 142) { setTaxBaseAmount(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 143) { setTaxAmount(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 144) { setProductionDate(moment(value).format('yyyy-MM-DD HH:mm')); }
    // else if (parseInt(type) === 145) { setAllowInvoiceDisc(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 146) { setVATPer(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 147) { setShippingAgentCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 148) { setShippingAgentServiceCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 149) { setDescription2(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 150) { setParentSourceNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 151) { setVATProdPostingGroup(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 152) { setVATBusPostingGroup(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 153) { setQtytoInvoice(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 154) { setCustomNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 155) { setCustomDate(moment(value).format('yyyy-MM-DD HH:mm')); }
    // else if (parseInt(type) === 156) { setParentLotNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 157) { setCurrencyFactor(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 158) { setGLDebitAccount(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 159) { setGLCreditAccount(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 160) { setDepartmentCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 161) { setUserID(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 162) { setErrorCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 163) { setErrorQuantity(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 164) { setExperimentNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 165) { setErrorUnitofMeasure(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 166) { setSampledUnitofMeasure(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 167) { setOpennedUnitofMeasure(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 168) { setSampledQuantity(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 169) { setOpennedQuantity(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 170) { setTransferedQuantity(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 171) { setTransferedUnitofMeasure(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 172) { setSalesQuantity(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 173) { setSalesUnitofMeasure(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 174) { setUseTax(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 175) { setRetailUnitofMeasure(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 176) { setRetailQuantity(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 177) { setTransferedQtyperUnitofMeasure(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 178) { setSalesQtyperUnitofMeasure(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 179) { setRetailQtyperUnitofMeasure(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 180) { setVisaNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 181) { setGoodQuantity(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 182) { setBinReceipt(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 183) { setReatilQuantity(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 184) { setDocumentLot(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 185) { setVendorLotNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 186) { setUsagePer(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 187) { setGenBusPostingGroup(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 188) { setOriginallyOrderedVarCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 189) { setExperimentCheck(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 190) { setLoginID(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 191) { setSampledQtyperUnitofMeasure(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 192) { setReceivedNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 193) { setDateReceived(moment(value).format('yyyy-MM-DD')); }
    // else if (parseInt(type) === 194) { setShippedNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 195) { setDateShipped(moment(value).format('yyyy-MM-DD')); }
    // else if (parseInt(type) === 196) { setDueDate(moment(value).format('yyyy-MM-DD HH:mm')); }
    // else if (parseInt(type) === 197) { setBatchNo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 198) { setItemStatus(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 199) { setVendorItemName(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 200) { setOriginalLineNo(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 201) { setManufacturingCountry(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 202) { setManufacturingDate(moment(value).format('yyyy-MM-DD')); }
    // else if (parseInt(type) === 203) { setExpiryDate(moment(value).format('yyyy-MM-DD')); }
    // else if (parseInt(type) === 204) { setRetestDate(moment(value).format('yyyy-MM-DD')); }
    // else if (parseInt(type) === 205) { setQuantityBreakdown(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 206) { setDateofDocEntry(moment(value).format('yyyy-MM-DD')); }
    // else if (parseInt(type) === 207) { setComments(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 208) { setSystemDate(moment(value).format('yyyy-MM-DD HH:mm')); }
    // else if (parseInt(type) === 209) { setRollLength(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 210) { setQCDG(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 211) { setQCVC(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 212) { setQCH(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 213) { setQCTH(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 214) { setLOAI(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 215) { setMAU(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 216) { setTPH(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 217) { setMAUKHAC(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 218) { setDepartment(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 219) { setSoPKN(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 220) { setLotNo2(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 221) { setDinhMucTP(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 222) { setLoPhu(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 223) { setTotalQuantity(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 224) { setWorkShopCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 225) { setStageCode(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 226) { setWorkingStep(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 227) { setOriginofMaterial(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 228) { setPONo(AccessData.IsDBNULL(value, '')); }
    // else if (parseInt(type) === 229) { setRowID(AccessData.IsDBNULL(value, 0)); }
    // else if (parseInt(type) === 230) { setJobNo(AccessData.IsDBNULL(value, '')); }

    }
      

    const [RowID, setRowID] = useState(0);
    const [JournalTemplateName, setJournalTemplateName] = useState('');
    const [JournalBatchName, setJournalBatchName] = useState('');
    const [LineNo, setLineNo] = useState(0);
    const [ItemNo, setItemNo] = useState('');
    const [VariantCode, setVariantCode] = useState('');
    const [PostingDate, setPostingDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [DocumentType, setDocumentType] = useState(0);
    const [SourceNo, setSourceNo] = useState('');
    const [DocumentNo, setDocumentNo] = useState('');
    const [Description, setDescription] = useState('');
    const [LocationCode, setLocationCode] = useState('');
    const [InventoryPostingGroup, setInventoryPostingGroup] = useState('');
    const [CurrencyCode, setCurrencyCode] = useState('');
    const [Quantity, setQuantity] = useState(0);
    const [InvoicedQuantity, setInvoicedQuantity] = useState(0);
    const [UnitCost, setUnitCost] = useState(0);
    const [UnitCostLCY, setUnitCostLCY] = useState(0);
    const [Amount, setAmount] = useState(0);
    const [AmountLCY, setAmountLCY] = useState(0);
    const [SourceCode, setSourceCode] = useState('');
    const [ReasonCode, setReasonCode] = useState('');
    const [ExpirationDate, setExpirationDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [PostingNoSeries, setPostingNoSeries] = useState('');
    const [UserID, setUserID] = useState('');
    const [LotNo, setLotNo] = useState('');
    const [LoginID, setLoginID] = useState('');
    const [CurrencyFactor, setCurrencyFactor] = useState(0);
    const [UnitofMeasureCode, setUnitofMeasureCode] = useState('');
    const [QtyperUnitofMeasure, setQtyperUnitofMeasure] = useState(0);
    const [ResponsibilityCenter,setResponsibilityCenter]=useState('');
    const [DocumentDate,setDocumentDate]=useState(moment(new Date()).format('yyyy-MM-DD'));
    const [QuantityBase, setQuantityBase] = useState(0);

    // const [UnitAmount,setUnitAmount]=useState(0);
    // const [DiscountAmount,setDiscountAmount]=useState(0);
    // const [SalespersPurchCode,setSalespersPurchCode]=useState('');
    // const [AppliestoEntry,setAppliestoEntry]=useState(0);
    // const [ItemShptEntryNo,setItemShptEntryNo]=useState(0);
    // const [IndirectCostPer,setIndirectCostPer]=useState(0);
    // const [SourceType,setSourceType]=useState(0);
    // const [RecurringMethod,setRecurringMethod]=useState(0);
    // const [RecurringFrequency,setRecurringFrequency]=useState('');
    // const [DropShipment,setDropShipment]=useState(0);
    // const [TransactionType,setTransactionType]=useState('');
    // const [TransportMethod,setTransportMethod]=useState('');
    // const [CountryCode,setCountryCode]=useState('');
    // const [NewLocationCode,setNewLocationCode]=useState('');
    // const [QtyCalculated,setQtyCalculated]=useState(0);
    // const [QtyPhysInventory,setQtyPhysInventory]=useState(0);
    // const [LastItemLedgerEntryNo,setLastItemLedgerEntryNo]=useState(0);
    // const [PhysInventory,setPhysInventory]=useState(0);
    // const [GenProdPostingGroup,setGenProdPostingGroup]=useState('');
    // const [EntryExitPoint,setEntryExitPoint]=useState('');
    // const [ExternalDocumentNo,setExternalDocumentNo]=useState('');
    // const [Area,setArea]=useState('');
    // const [TransactionSpecification,setTransactionSpecification]=useState('');
    // const [SourceCurrencyCode,setSourceCurrencyCode]=useState('');
    // const [ProdOrderNo,setProdOrderNo]=useState('');
    // const [BinCode,setBinCode]=useState('');
    // const [NewBinCode,setNewBinCode]=useState('');
    // const [DerivedfromBlanketOrder,setDerivedfromBlanketOrder]=useState(0);
    // const [QuantityBase,setQuantityBase]=useState(0);
    // const [InvoicedQtyBase,setInvoicedQtyBase]=useState(0);
    // const [Level,setLevel]=useState(0);
    // const [FlushingMethod,setFlushingMethod]=useState(0);
    // const [ChangedbyUser,setChangedbyUser]=useState(0);
    // const [CrossReferenceNo,setCrossReferenceNo]=useState('');
    // const [OriginallyOrderedNo,setOriginallyOrderedNo]=useState('');
    // const [OriginallyCountryCode,setOriginallyCountryCode]=useState('');
    // const [OutofStockSubstitution,setOutofStockSubstitution]=useState(0);
    // const [ItemCategoryCode,setItemCategoryCode]=useState('');
    // const [Nonstock,setNonstock]=useState(0);
    // const [PurchasingCode,setPurchasingCode]=useState('');
    // const [ProductGroupCode,setProductGroupCode]=useState('');
    // const [TransferOrderNo,setTransferOrderNo]=useState('');
    // const [PlannedDeliveryDate,setPlannedDeliveryDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [OrderDate,setOrderDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [ValueEntryType,setValueEntryType]=useState(0);
    // const [ItemChargeNo,setItemChargeNo]=useState('');
    // const [InventoryValueCalculated,setInventoryValueCalculated]=useState(0);
    // const [InventoryValueRevalued,setInventoryValueRevalued]=useState(0);
    // const [VarianceType,setVarianceType]=useState(0);
    // const [InventoryValuePer,setInventoryValuePer]=useState(0);
    // const [PartialRevaluation,setPartialRevaluation]=useState(0);
    // const [AppliesfromEntry,setAppliesfromEntry]=useState(0);
    // const [InvoiceNo,setInvoiceNo]=useState('');
    // const [UnitCostCalculated,setUnitCostCalculated]=useState(0);
    // const [UnitCostRevalued,setUnitCostRevalued]=useState(0);
    // const [AppliedAmount,setAppliedAmount]=useState(0);
    // const [UpdateStandardCost,setUpdateStandardCost]=useState(0);
    // const [Correction,setCorrection]=useState(0);
    // const [Adjustment,setAdjustment]=useState(0);
    // const [AppliestoValueEntry,setAppliestoValueEntry]=useState(0);
    // const [Type,setType]=useState(0);
    // const [No,setNo]=useState('');
    // const [OperationNo,setOperationNo]=useState('');
    // const [WorkCenterNo,setWorkCenterNo]=useState('');
    // const [SetupTime,setSetupTime]=useState(0);
    // const [RunTime,setRunTime]=useState(0);
    // const [StopTime,setStopTime]=useState(0);
    // const [OutputQuantity,setOutputQuantity]=useState(0);
    // const [ScrapQuantity,setScrapQuantity]=useState(0);
    // const [ConcurrentCapacity,setConcurrentCapacity]=useState(0);
    // const [SetupTimeBase,setSetupTimeBase]=useState(0);
    // const [RunTimeBase,setRunTimeBase]=useState(0);
    // const [StopTimeBase,setStopTimeBase]=useState(0);
    // const [OutputQuantityBase,setOutputQuantityBase]=useState(0);
    // const [ScrapQuantityBase,setScrapQuantityBase]=useState(0);
    // const [CapUnitofMeasureCode,setCapUnitofMeasureCode]=useState('');
    // const [QtyperCapUnitofMeasure,setQtyperCapUnitofMeasure]=useState(0);
    // const [StartingTime,setStartingTime]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [EndingTime,setEndingTime]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [ProdOrderLineNo,setProdOrderLineNo]=useState(0);
    // const [RoutingNo,setRoutingNo]=useState('');
    // const [RoutingReferenceNo,setRoutingReferenceNo]=useState(0);
    // const [ProdOrderCompLineNo,setProdOrderCompLineNo]=useState(0);
    // const [Status,setStatus]=useState(0);
    // const [UnitCostCalculation,setUnitCostCalculation]=useState(0);
    // const [Subcontracting,setSubcontracting]=useState(0);
    // const [StopCode,setStopCode]=useState('');
    // const [ScrapCode,setScrapCode]=useState('');
    // const [WorkCenterGroupCode,setWorkCenterGroupCode]=useState('');
    // const [WorkShiftCode,setWorkShiftCode]=useState('');
    // const [ServiceOrderNo,setServiceOrderNo]=useState('');
    // const [SerialNo,setSerialNo]=useState('');
    // const [WarrantyDate,setWarrantyDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [NewSerialNo,setNewSerialNo]=useState('');
    // const [NewLotNo,setNewLotNo]=useState('');
    // const [ReturnReasonCode,setReturnReasonCode]=useState('');
    // const [PhysInvtCountingPeriodCode,setPhysInvtCountingPeriodCode]=useState('');
    // const [PhysInvtCountingPeriodType,setPhysInvtCountingPeriodType]=useState(0);
    // const [OverheadRate,setOverheadRate]=useState(0);
    // const [SingleLevelMaterialCost,setSingleLevelMaterialCost]=useState(0);
    // const [SingleLevelCapacityCost,setSingleLevelCapacityCost]=useState(0);
    // const [SingleLevelSubcontrdCost,setSingleLevelSubcontrdCost]=useState(0);
    // const [SingleLevelCapOvhdCost,setSingleLevelCapOvhdCost]=useState(0);
    // const [SingleLevelMfgOvhdCost,setSingleLevelMfgOvhdCost]=useState(0);
    // const [RolledupMaterialCost,setRolledupMaterialCost]=useState(0);
    // const [RolledupCapacityCost,setRolledupCapacityCost]=useState(0);
    // const [RolledupSubcontractedCost,setRolledupSubcontractedCost]=useState(0);
    // const [RolledupMfgOvhdCost,setRolledupMfgOvhdCost]=useState(0);
    // const [RolledupCapOverheadCost,setRolledupCapOverheadCost]=useState(0);
    // const [VATBaseAmount,setVATBaseAmount]=useState(0);
    // const [VATAmount,setVATAmount]=useState(0);
    // const [LineDiscountPer,setLineDiscountPer]=useState(0);
    // const [TaxPer,setTaxPer]=useState(0);
    // const [TaxBaseAmount,setTaxBaseAmount]=useState(0);
    // const [TaxAmount,setTaxAmount]=useState(0);
    // const [ProductionDate,setProductionDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [AllowInvoiceDisc,setAllowInvoiceDisc]=useState(0);
    // const [VATPer,setVATPer]=useState(0);
    // const [ShippingAgentCode,setShippingAgentCode]=useState('');
    // const [ShippingAgentServiceCode,setShippingAgentServiceCode]=useState('');
    // const [Description2,setDescription2]=useState('');
    // const [ParentSourceNo,setParentSourceNo]=useState('');
    // const [VATProdPostingGroup,setVATProdPostingGroup]=useState('');
    // const [VATBusPostingGroup,setVATBusPostingGroup]=useState('');
    // const [QtytoInvoice,setQtytoInvoice]=useState(0);
    // const [CustomNo,setCustomNo]=useState('');
    // const [CustomDate,setCustomDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [ParentLotNo,setParentLotNo]=useState('');
    // const [GLDebitAccount,setGLDebitAccount]=useState('');
    // const [GLCreditAccount,setGLCreditAccount]=useState('');
    // const [DepartmentCode,setDepartmentCode]=useState('');
    // const [ErrorCode,setErrorCode]=useState('');
    // const [ErrorQuantity,setErrorQuantity]=useState(0);
    // const [ExperimentNo,setExperimentNo]=useState('');
    // const [ErrorUnitofMeasure,setErrorUnitofMeasure]=useState('');
    // const [SampledUnitofMeasure,setSampledUnitofMeasure]=useState('');
    // const [OpennedUnitofMeasure,setOpennedUnitofMeasure]=useState('');
    // const [SampledQuantity,setSampledQuantity]=useState(0);
    // const [OpennedQuantity,setOpennedQuantity]=useState(0);
    // const [TransferedQuantity,setTransferedQuantity]=useState(0);
    // const [TransferedUnitofMeasure,setTransferedUnitofMeasure]=useState('');
    // const [SalesQuantity,setSalesQuantity]=useState(0);
    // const [SalesUnitofMeasure,setSalesUnitofMeasure]=useState('');
    // const [UseTax,setUseTax]=useState(0);
    // const [RetailUnitofMeasure,setRetailUnitofMeasure]=useState('');
    // const [RetailQuantity,setRetailQuantity]=useState(0);
    // const [TransferedQtyperUnitofMeasure,setTransferedQtyperUnitofMeasure]=useState(0);
    // const [SalesQtyperUnitofMeasure,setSalesQtyperUnitofMeasure]=useState(0);
    // const [RetailQtyperUnitofMeasure,setRetailQtyperUnitofMeasure]=useState(0);
    // const [VisaNo,setVisaNo]=useState('');
    // const [GoodQuantity,setGoodQuantity]=useState(0);
    // const [BinReceipt,setBinReceipt]=useState(0);
    // const [ReatilQuantity,setReatilQuantity]=useState(0);
    // const [DocumentLot,setDocumentLot]=useState('');
    // const [VendorLotNo,setVendorLotNo]=useState('');
    // const [UsagePer,setUsagePer]=useState(0);
    // const [GenBusPostingGroup,setGenBusPostingGroup]=useState('');
    // const [OriginallyOrderedVarCode,setOriginallyOrderedVarCode]=useState('');
    // const [ExperimentCheck,setExperimentCheck]=useState(0);
    // const [SampledQtyperUnitofMeasure,setSampledQtyperUnitofMeasure]=useState(0);
    // const [ReceivedNo,setReceivedNo]=useState('');
    // const [DateReceived,setDateReceived]=useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [ShippedNo,setShippedNo]=useState('');
    // const [DateShipped,setDateShipped]=useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [DueDate,setDueDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [BatchNo,setBatchNo]=useState('');
    // const [ItemStatus,setItemStatus]=useState(0);
    // const [VendorItemName,setVendorItemName]=useState('');
    // const [OriginalLineNo,setOriginalLineNo]=useState(0);
    // const [ManufacturingCountry,setManufacturingCountry]=useState('');
    // const [ManufacturingDate,setManufacturingDate]=useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [ExpiryDate,setExpiryDate]=useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [RetestDate,setRetestDate]=useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [QuantityBreakdown,setQuantityBreakdown]=useState(0);
    // const [DateofDocEntry,setDateofDocEntry]=useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [Comments,setComments]=useState('');
    // const [SystemDate,setSystemDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [RollLength,setRollLength]=useState('');
    // const [QCDG,setQCDG]=useState('');
    // const [QCVC,setQCVC]=useState('');
    // const [QCH,setQCH]=useState('');
    // const [QCTH,setQCTH]=useState('');
    // const [LOAI,setLOAI]=useState('');
    // const [MAU,setMAU]=useState(0);
    // const [TPH,setTPH]=useState(0);
    // const [MAUKHAC,setMAUKHAC]=useState(0);
    // const [Department,setDepartment]=useState('');
    // const [SoPKN,setSoPKN]=useState('');
    // const [LotNo2,setLotNo2]=useState('');
    // const [DinhMucTP,setDinhMucTP]=useState(0);
    // const [LoPhu,setLoPhu]=useState('');
    // const [TotalQuantity,setTotalQuantity]=useState(0);
    // const [WorkShopCode,setWorkShopCode]=useState('');
    // const [StageCode,setStageCode]=useState('');
    // const [WorkingStep,setWorkingStep]=useState(0);
    // const [OriginofMaterial,setOriginofMaterial]=useState('');
    // const [PONo,setPONo]=useState('');
    // const [JobNo,setJobNo]=useState('');

    const AddNewRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        if(LocationCode === "" || SourceCode === "" || ResponsibilityCenter === "" ){
            check = 1;
            error += 'Bạn chưa chọn kho hoặc TTPP hoặc chi nhánh không được rỗng!!!\r\n';
        }            
        if(parseInt(Description.length)>100){
            check = 1;
            error += "Ghi chú đã vượt quá 100 ký tự.\r\n";
        } 
        if(parseInt(Quantity)<1){
            check = 1;
            error += "Số lượng chưa được nhập.\r\n";
        }      
        if(UnitofMeasureCode === "" || parseInt(QtyperUnitofMeasure)<1 ){
            check = 1;
            error += 'Bạn chưa chọn ĐVT hoặc ĐVT chưa có số lượng quy đổi!!!\r\n';
        }  
        if(parseFloat(UnitCostLCY)<0 || parseFloat(AmountLCY)<0){
            check = 1;
            error += "Giá vốn hoặc thành tiền phải dương.\r\n";
        } 
        if(check===0){
            if(parseInt(listDef.length)>0){
                let newData = listDef.filter((item) => {
                    return item.ItemNo===ItemNo && item.LotNo===LotNo && item.VariantCode===VariantCode && item.RowID!==RowID;
                });
                if(parseInt(newData.length)>0){
                    check = 1;
                    error += "Mã hàng "+ItemNo+" số lô "+LotNo+" nhà cung cấp "+VariantCode+" đã tồn tại không thể thêm tiếp.\r\n";
                }
            }
        }
        if(check===0 && LotNo !==""){
            let s = `SELECT TOP 1 Convert(date,[Expiration Date]) [ExpirationDate] FROM [Value Entry] WHERE [Item No_]=N'${ItemNo}' AND [Lot No_]=N'${LotNo}' AND Convert(date,[Expiration Date])!=Convert(date,'${ExpirationDate}');`;
            let h = await AccessData.GetDataTable(idsql,pwsql,s);      
            if(h){
                let list = h.value[0]; 
                if(parseInt(list.length)>0){
                    let expd = AccessData.IsDBNULL(list[0].ExpirationDate,'');
                    if(expd !== ""){
                        check = 1;
                        error += "Số lô đã tồn tại hạn sử dụng "+moment(expd).format('DD/MM/yyyy')+" không thể nhập hạn sử dụng khác tiếp.\r\n";
                    }
                }
            }
        }
        if(check===0){
            let q = parseFloat(Quantity);
            let typegroupby = ",.[Location Code],.[Source Code],.[Responsibility Center],.[Lot No_],.[Variant Code]";
            let sqlBuff = await AccessData.ReturnSQLTableQuantityInOrder(idsql, pwsql, 1, typegroupby, "", ItemNo, LocationCode,ResponsibilityCenter, SourceCode, LotNo, VariantCode, "", 0, 0, "", 0);
            let h = await AccessData.GetDataTable(idsql, pwsql, sqlBuff);
            if (h) {
                let list = h.value[0];
                if (list) {
                    for (let i = 0; i < list.length; i++) {
                        let item = list[i];
                        let qtyper = QtyperUnitofMeasure;
                        let OQ = AccessData.IsDBNULL(item.OrderQuantity, 0) / qtyper;
                        let SQ = AccessData.IsDBNULL(item.Stock, 0) / qtyper;
                        let ino = AccessData.IsDBNULL(item.ItemNo, '');
                        if (SQ - (OQ + q) < 0) {
                            check = 1;
                            error += "Hàng hóa " + ino + " không đủ số lượng tồn kho để xuất kho: \r\n "+ AccessData.FormatCurrency(SQ, 2, ",") +"-("+AccessData.FormatCurrency(OQ, 2, ",")+" +"+AccessData.FormatCurrency(q, 2, ",")+")=" + AccessData.FormatCurrency(SQ - (OQ + q), 2, ",") + "\r\n";
                            break;
                        }
                    }
                }
            }
        }
        
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{  
                let sql = colI.value[0];
                sql = sql.replaceAll('_0Journal Template Name0_', AccessData.IsDBNULL(JournalTemplateName, ''));
                sql = sql.replaceAll('_0Journal Batch Name0_', AccessData.IsDBNULL(JournalBatchName, ''));
                sql = sql.replaceAll('_0Line No_0_', AccessData.IsDBNULL(LineNo, 0));
                sql = sql.replaceAll('_0Item No_0_', AccessData.IsDBNULL(ItemNo, ''));
                sql = sql.replaceAll('_0Variant Code0_', AccessData.IsDBNULL(VariantCode, ''));
                sql = sql.replaceAll('_0Posting Date0_', moment(PostingDate).format('yyyy-MM-DD'));
                sql = sql.replaceAll('_0Document Type0_', AccessData.IsDBNULL(DocumentType, 0));
                sql = sql.replaceAll('_0Source No_0_', AccessData.IsDBNULL(SourceNo, ''));
                sql = sql.replaceAll('_0Document No_0_', AccessData.IsDBNULL(DocumentNo, ''));
                sql = sql.replaceAll('_0Description0_', AccessData.IsDBNULL(Description, ''));
                sql = sql.replaceAll('_0Location Code0_', AccessData.IsDBNULL(LocationCode, ''));
                sql = sql.replaceAll('_0Inventory Posting Group0_', AccessData.IsDBNULL(InventoryPostingGroup, ''));
                sql = sql.replaceAll('_0Currency Code0_', AccessData.IsDBNULL(CurrencyCode, ''));
                sql = sql.replaceAll('_0Quantity0_', AccessData.IsDBNULL(Quantity, 0));
                sql = sql.replaceAll('_0Invoiced Quantity0_', AccessData.IsDBNULL(InvoicedQuantity, 0));
                sql = sql.replaceAll('_0Unit Cost0_', AccessData.IsDBNULL(UnitCost, 0));
                sql = sql.replaceAll('_0Unit Cost (LCY)0_', AccessData.IsDBNULL(UnitCostLCY, 0));
                sql = sql.replaceAll('_0Amount0_', AccessData.IsDBNULL(Amount, 0));
                sql = sql.replaceAll('_0Amount (LCY)0_', AccessData.IsDBNULL(AmountLCY, 0));
                sql = sql.replaceAll('_0Reason Code0_', AccessData.IsDBNULL(ReasonCode, ''));
                sql = sql.replaceAll('_0Expiration Date0_', moment(ExpirationDate).format('yyyy-MM-DD'));
                sql = sql.replaceAll('_0Document Date0_', moment(DocumentDate).format('yyyy-MM-DD'));
                sql = sql.replaceAll('_0Posting No_ Series0_', AccessData.IsDBNULL(PostingNoSeries, ''));
                sql = sql.replaceAll('_0User ID0_', AccessData.IsDBNULL(UserID, ''));
                sql = sql.replaceAll('_0Login ID0_', AccessData.IsDBNULL(LoginID, ''));
                sql = sql.replaceAll('_0Responsibility Center0_', AccessData.IsDBNULL(ResponsibilityCenter, ''));
                sql = sql.replaceAll('_0Source Code0_', AccessData.IsDBNULL(SourceCode, ''));
                sql = sql.replaceAll('_0Qty_ per Unit of Measure0_', AccessData.IsDBNULL(QtyperUnitofMeasure, 0));
                sql = sql.replaceAll('_0Unit of Measure Code0_', AccessData.IsDBNULL(UnitofMeasureCode, ''));
                sql = sql.replaceAll('_0Lot No_0_', AccessData.IsDBNULL(LotNo, ''));
                sql = sql.replaceAll('_0Currency Factor0_',AccessData.IsDBNULL(CurrencyFactor,0));

                // sql = sql.replaceAll('_0Unit Amount0_',AccessData.IsDBNULL(UnitAmount,0));
                // sql = sql.replaceAll('_0Discount Amount0_',AccessData.IsDBNULL(DiscountAmount,0));
                // sql = sql.replaceAll('_0Salespers__Purch_ Code0_',AccessData.IsDBNULL(SalespersPurchCode,''));
                // sql = sql.replaceAll('_0Applies-to Entry0_',AccessData.IsDBNULL(AppliestoEntry,0));
                // sql = sql.replaceAll('_0Item Shpt_ Entry No_0_',AccessData.IsDBNULL(ItemShptEntryNo,0));
                // sql = sql.replaceAll('_0Indirect Cost %0_',AccessData.IsDBNULL(IndirectCostPer,0));
                // sql = sql.replaceAll('_0Source Type0_',AccessData.IsDBNULL(SourceType,0));
                // sql = sql.replaceAll('_0Recurring Method0_',AccessData.IsDBNULL(RecurringMethod,0));
                // sql = sql.replaceAll('_0Recurring Frequency0_',AccessData.IsDBNULL(RecurringFrequency,''));
                // sql = sql.replaceAll('_0Drop Shipment0_',AccessData.IsDBNULL(DropShipment,0));
                // sql = sql.replaceAll('_0Transaction Type0_',AccessData.IsDBNULL(TransactionType,''));
                // sql = sql.replaceAll('_0Transport Method0_',AccessData.IsDBNULL(TransportMethod,''));
                // sql = sql.replaceAll('_0Country Code0_',AccessData.IsDBNULL(CountryCode,''));
                // sql = sql.replaceAll('_0New Location Code0_',AccessData.IsDBNULL(NewLocationCode,''));
                // sql = sql.replaceAll('_0Qty_ (Calculated)0_',AccessData.IsDBNULL(QtyCalculated,0));
                // sql = sql.replaceAll('_0Qty_ (Phys_ Inventory)0_',AccessData.IsDBNULL(QtyPhysInventory,0));
                // sql = sql.replaceAll('_0Last Item Ledger Entry No_0_',AccessData.IsDBNULL(LastItemLedgerEntryNo,0));
                // sql = sql.replaceAll('_0Phys_ Inventory0_',AccessData.IsDBNULL(PhysInventory,0));
                // sql = sql.replaceAll('_0Gen_ Prod_ Posting Group0_',AccessData.IsDBNULL(GenProdPostingGroup,''));
                // sql = sql.replaceAll('_0Entry_Exit Point0_',AccessData.IsDBNULL(EntryExitPoint,''));
                // sql = sql.replaceAll('_0External Document No_0_',AccessData.IsDBNULL(ExternalDocumentNo,''));
                // sql = sql.replaceAll('_0Area0_',AccessData.IsDBNULL(Area,''));
                // sql = sql.replaceAll('_0Transaction Specification0_',AccessData.IsDBNULL(TransactionSpecification,''));
                // sql = sql.replaceAll('_0Source Currency Code0_',AccessData.IsDBNULL(SourceCurrencyCode,''));
                // sql = sql.replaceAll('_0Prod_ Order No_0_',AccessData.IsDBNULL(ProdOrderNo,''));
                // sql = sql.replaceAll('_0Bin Code0_',AccessData.IsDBNULL(BinCode,''));
                // sql = sql.replaceAll('_0New Bin Code0_',AccessData.IsDBNULL(NewBinCode,''));
                // sql = sql.replaceAll('_0Derived from Blanket Order0_',AccessData.IsDBNULL(DerivedfromBlanketOrder,0));
                // sql = sql.replaceAll('_0Quantity (Base)0_',AccessData.IsDBNULL(QuantityBase,0));
                // sql = sql.replaceAll('_0Invoiced Qty_ (Base)0_',AccessData.IsDBNULL(InvoicedQtyBase,0));
                // sql = sql.replaceAll('_0Level0_',AccessData.IsDBNULL(Level,0));
                // sql = sql.replaceAll('_0Flushing Method0_',AccessData.IsDBNULL(FlushingMethod,0));
                // sql = sql.replaceAll('_0Changed by User0_',AccessData.IsDBNULL(ChangedbyUser,0));
                // sql = sql.replaceAll('_0Cross-Reference No_0_',AccessData.IsDBNULL(CrossReferenceNo,''));
                // sql = sql.replaceAll('_0Originally Ordered No_0_',AccessData.IsDBNULL(OriginallyOrderedNo,''));
                // sql = sql.replaceAll('_0Originally Country Code0_',AccessData.IsDBNULL(OriginallyCountryCode,''));
                // sql = sql.replaceAll('_0Out-of-Stock Substitution0_',AccessData.IsDBNULL(OutofStockSubstitution,0));
                // sql = sql.replaceAll('_0Item Category Code0_',AccessData.IsDBNULL(ItemCategoryCode,''));
                // sql = sql.replaceAll('_0Nonstock0_',AccessData.IsDBNULL(Nonstock,0));
                // sql = sql.replaceAll('_0Purchasing Code0_',AccessData.IsDBNULL(PurchasingCode,''));
                // sql = sql.replaceAll('_0Product Group Code0_',AccessData.IsDBNULL(ProductGroupCode,''));
                // sql = sql.replaceAll('_0Transfer Order No_0_',AccessData.IsDBNULL(TransferOrderNo,''));
                // sql = sql.replaceAll('_0Planned Delivery Date0_',moment(PlannedDeliveryDate).format('yyyy-MM-DD HH:mm'));
                // sql = sql.replaceAll('_0Order Date0_',moment(OrderDate).format('yyyy-MM-DD HH:mm'));
                // sql = sql.replaceAll('_0Value Entry Type0_',AccessData.IsDBNULL(ValueEntryType,0));
                // sql = sql.replaceAll('_0Item Charge No_0_',AccessData.IsDBNULL(ItemChargeNo,''));
                // sql = sql.replaceAll('_0Inventory Value (Calculated)0_',AccessData.IsDBNULL(InventoryValueCalculated,0));
                // sql = sql.replaceAll('_0Inventory Value (Revalued)0_',AccessData.IsDBNULL(InventoryValueRevalued,0));
                // sql = sql.replaceAll('_0Variance Type0_',AccessData.IsDBNULL(VarianceType,0));
                // sql = sql.replaceAll('_0Inventory Value Per0_',AccessData.IsDBNULL(InventoryValuePer,0));
                // sql = sql.replaceAll('_0Partial Revaluation0_',AccessData.IsDBNULL(PartialRevaluation,0));
                // sql = sql.replaceAll('_0Applies-from Entry0_',AccessData.IsDBNULL(AppliesfromEntry,0));
                // sql = sql.replaceAll('_0Invoice No_0_',AccessData.IsDBNULL(InvoiceNo,''));
                // sql = sql.replaceAll('_0Unit Cost (Calculated)0_',AccessData.IsDBNULL(UnitCostCalculated,0));
                // sql = sql.replaceAll('_0Unit Cost (Revalued)0_',AccessData.IsDBNULL(UnitCostRevalued,0));
                // sql = sql.replaceAll('_0Applied Amount0_',AccessData.IsDBNULL(AppliedAmount,0));
                // sql = sql.replaceAll('_0Update Standard Cost0_',AccessData.IsDBNULL(UpdateStandardCost,0));
                // sql = sql.replaceAll('_0Correction0_',AccessData.IsDBNULL(Correction,0));
                // sql = sql.replaceAll('_0Adjustment0_',AccessData.IsDBNULL(Adjustment,0));
                // sql = sql.replaceAll('_0Applies-to Value Entry0_',AccessData.IsDBNULL(AppliestoValueEntry,0));
                // sql = sql.replaceAll('_0Type0_',AccessData.IsDBNULL(Type,0));
                // sql = sql.replaceAll('_0No_0_',AccessData.IsDBNULL(No,''));
                // sql = sql.replaceAll('_0Operation No_0_',AccessData.IsDBNULL(OperationNo,''));
                // sql = sql.replaceAll('_0Work Center No_0_',AccessData.IsDBNULL(WorkCenterNo,''));
                // sql = sql.replaceAll('_0Setup Time0_',AccessData.IsDBNULL(SetupTime,0));
                // sql = sql.replaceAll('_0Run Time0_',AccessData.IsDBNULL(RunTime,0));
                // sql = sql.replaceAll('_0Stop Time0_',AccessData.IsDBNULL(StopTime,0));
                // sql = sql.replaceAll('_0Output Quantity0_',AccessData.IsDBNULL(OutputQuantity,0));
                // sql = sql.replaceAll('_0Scrap Quantity0_',AccessData.IsDBNULL(ScrapQuantity,0));
                // sql = sql.replaceAll('_0Concurrent Capacity0_',AccessData.IsDBNULL(ConcurrentCapacity,0));
                // sql = sql.replaceAll('_0Setup Time (Base)0_',AccessData.IsDBNULL(SetupTimeBase,0));
                // sql = sql.replaceAll('_0Run Time (Base)0_',AccessData.IsDBNULL(RunTimeBase,0));
                // sql = sql.replaceAll('_0Stop Time (Base)0_',AccessData.IsDBNULL(StopTimeBase,0));
                // sql = sql.replaceAll('_0Output Quantity (Base)0_',AccessData.IsDBNULL(OutputQuantityBase,0));
                // sql = sql.replaceAll('_0Scrap Quantity (Base)0_',AccessData.IsDBNULL(ScrapQuantityBase,0));
                // sql = sql.replaceAll('_0Cap_ Unit of Measure Code0_',AccessData.IsDBNULL(CapUnitofMeasureCode,''));
                // sql = sql.replaceAll('_0Qty_ per Cap_ Unit of Measure0_',AccessData.IsDBNULL(QtyperCapUnitofMeasure,0));
                // sql = sql.replaceAll('_0Starting Time0_',moment(StartingTime).format('yyyy-MM-DD HH:mm'));
                // sql = sql.replaceAll('_0Ending Time0_',moment(EndingTime).format('yyyy-MM-DD HH:mm'));
                // sql = sql.replaceAll('_0Prod_ Order Line No_0_',AccessData.IsDBNULL(ProdOrderLineNo,0));
                // sql = sql.replaceAll('_0Routing No_0_',AccessData.IsDBNULL(RoutingNo,''));
                // sql = sql.replaceAll('_0Routing Reference No_0_',AccessData.IsDBNULL(RoutingReferenceNo,0));
                // sql = sql.replaceAll('_0Prod_ Order Comp_ Line No_0_',AccessData.IsDBNULL(ProdOrderCompLineNo,0));
                // sql = sql.replaceAll('_0Status0_',AccessData.IsDBNULL(Status,0));
                // sql = sql.replaceAll('_0Unit Cost Calculation0_',AccessData.IsDBNULL(UnitCostCalculation,0));
                // sql = sql.replaceAll('_0Subcontracting0_',AccessData.IsDBNULL(Subcontracting,0));
                // sql = sql.replaceAll('_0Stop Code0_',AccessData.IsDBNULL(StopCode,''));
                // sql = sql.replaceAll('_0Scrap Code0_',AccessData.IsDBNULL(ScrapCode,''));
                // sql = sql.replaceAll('_0Work Center Group Code0_',AccessData.IsDBNULL(WorkCenterGroupCode,''));
                // sql = sql.replaceAll('_0Work Shift Code0_',AccessData.IsDBNULL(WorkShiftCode,''));
                // sql = sql.replaceAll('_0Service Order No_0_',AccessData.IsDBNULL(ServiceOrderNo,''));
                // sql = sql.replaceAll('_0Serial No_0_',AccessData.IsDBNULL(SerialNo,''));
                // sql = sql.replaceAll('_0Warranty Date0_',moment(WarrantyDate).format('yyyy-MM-DD HH:mm'));
                // sql = sql.replaceAll('_0New Serial No_0_',AccessData.IsDBNULL(NewSerialNo,''));
                // sql = sql.replaceAll('_0New Lot No_0_',AccessData.IsDBNULL(NewLotNo,''));
                // sql = sql.replaceAll('_0Return Reason Code0_',AccessData.IsDBNULL(ReturnReasonCode,''));
                // sql = sql.replaceAll('_0Phys Invt Counting Period Code0_',AccessData.IsDBNULL(PhysInvtCountingPeriodCode,''));
                // sql = sql.replaceAll('_0Phys Invt Counting Period Type0_',AccessData.IsDBNULL(PhysInvtCountingPeriodType,0));
                // sql = sql.replaceAll('_0Overhead Rate0_',AccessData.IsDBNULL(OverheadRate,0));
                // sql = sql.replaceAll('_0Single-Level Material Cost0_',AccessData.IsDBNULL(SingleLevelMaterialCost,0));
                // sql = sql.replaceAll('_0Single-Level Capacity Cost0_',AccessData.IsDBNULL(SingleLevelCapacityCost,0));
                // sql = sql.replaceAll('_0Single-Level Subcontrd_ Cost0_',AccessData.IsDBNULL(SingleLevelSubcontrdCost,0));
                // sql = sql.replaceAll('_0Single-Level Cap_ Ovhd Cost0_',AccessData.IsDBNULL(SingleLevelCapOvhdCost,0));
                // sql = sql.replaceAll('_0Single-Level Mfg_ Ovhd Cost0_',AccessData.IsDBNULL(SingleLevelMfgOvhdCost,0));
                // sql = sql.replaceAll('_0Rolled-up Material Cost0_',AccessData.IsDBNULL(RolledupMaterialCost,0));
                // sql = sql.replaceAll('_0Rolled-up Capacity Cost0_',AccessData.IsDBNULL(RolledupCapacityCost,0));
                // sql = sql.replaceAll('_0Rolled-up Subcontracted Cost0_',AccessData.IsDBNULL(RolledupSubcontractedCost,0));
                // sql = sql.replaceAll('_0Rolled-up Mfg_ Ovhd Cost0_',AccessData.IsDBNULL(RolledupMfgOvhdCost,0));
                // sql = sql.replaceAll('_0Rolled-up Cap_ Overhead Cost0_',AccessData.IsDBNULL(RolledupCapOverheadCost,0));
                // sql = sql.replaceAll('_0VAT Base Amount0_',AccessData.IsDBNULL(VATBaseAmount,0));
                // sql = sql.replaceAll('_0VAT Amount0_',AccessData.IsDBNULL(VATAmount,0));
                // sql = sql.replaceAll('_0Line Discount %0_',AccessData.IsDBNULL(LineDiscountPer,0));
                // sql = sql.replaceAll('_0Tax %0_',AccessData.IsDBNULL(TaxPer,0));
                // sql = sql.replaceAll('_0Tax Base Amount0_',AccessData.IsDBNULL(TaxBaseAmount,0));
                // sql = sql.replaceAll('_0Tax Amount0_',AccessData.IsDBNULL(TaxAmount,0));
                // sql = sql.replaceAll('_0Production Date0_',moment(ProductionDate).format('yyyy-MM-DD HH:mm'));
                // sql = sql.replaceAll('_0Allow Invoice Disc_0_',AccessData.IsDBNULL(AllowInvoiceDisc,0));
                // sql = sql.replaceAll('_0VAT %0_',AccessData.IsDBNULL(VATPer,0));
                // sql = sql.replaceAll('_0Shipping Agent Code0_',AccessData.IsDBNULL(ShippingAgentCode,''));
                // sql = sql.replaceAll('_0Shipping Agent Service Code0_',AccessData.IsDBNULL(ShippingAgentServiceCode,''));
                // sql = sql.replaceAll('_0Description 20_',AccessData.IsDBNULL(Description2,''));
                // sql = sql.replaceAll('_0Parent Source No_0_',AccessData.IsDBNULL(ParentSourceNo,''));
                // sql = sql.replaceAll('_0VAT Prod_ Posting Group0_',AccessData.IsDBNULL(VATProdPostingGroup,''));
                // sql = sql.replaceAll('_0VAT Bus_ Posting Group0_',AccessData.IsDBNULL(VATBusPostingGroup,''));
                // sql = sql.replaceAll('_0Qty_ to Invoice0_',AccessData.IsDBNULL(QtytoInvoice,0));
                // sql = sql.replaceAll('_0Custom No_0_',AccessData.IsDBNULL(CustomNo,''));
                // sql = sql.replaceAll('_0Custom Date0_',moment(CustomDate).format('yyyy-MM-DD HH:mm'));
                // sql = sql.replaceAll('_0Parent Lot No_0_',AccessData.IsDBNULL(ParentLotNo,''));
                // sql = sql.replaceAll('_0GL Debit Account0_',AccessData.IsDBNULL(GLDebitAccount,''));
                // sql = sql.replaceAll('_0GL Credit Account0_',AccessData.IsDBNULL(GLCreditAccount,''));
                // sql = sql.replaceAll('_0Department Code0_',AccessData.IsDBNULL(DepartmentCode,''));
                // sql = sql.replaceAll('_0Error Code0_',AccessData.IsDBNULL(ErrorCode,''));
                // sql = sql.replaceAll('_0Error Quantity0_',AccessData.IsDBNULL(ErrorQuantity,0));
                // sql = sql.replaceAll('_0Experiment No_0_',AccessData.IsDBNULL(ExperimentNo,''));
                // sql = sql.replaceAll('_0Error Unit of Measure0_',AccessData.IsDBNULL(ErrorUnitofMeasure,''));
                // sql = sql.replaceAll('_0Sampled Unit of Measure0_',AccessData.IsDBNULL(SampledUnitofMeasure,''));
                // sql = sql.replaceAll('_0Openned Unit of Measure0_',AccessData.IsDBNULL(OpennedUnitofMeasure,''));
                // sql = sql.replaceAll('_0Sampled Quantity0_',AccessData.IsDBNULL(SampledQuantity,0));
                // sql = sql.replaceAll('_0Openned Quantity0_',AccessData.IsDBNULL(OpennedQuantity,0));
                // sql = sql.replaceAll('_0Transfered Quantity0_',AccessData.IsDBNULL(TransferedQuantity,0));
                // sql = sql.replaceAll('_0Transfered Unit of Measure0_',AccessData.IsDBNULL(TransferedUnitofMeasure,''));
                // sql = sql.replaceAll('_0Sales Quantity0_',AccessData.IsDBNULL(SalesQuantity,0));
                // sql = sql.replaceAll('_0Sales Unit of Measure0_',AccessData.IsDBNULL(SalesUnitofMeasure,''));
                // sql = sql.replaceAll('_0Use Tax0_',AccessData.IsDBNULL(UseTax,0));
                // sql = sql.replaceAll('_0Retail Unit of Measure0_',AccessData.IsDBNULL(RetailUnitofMeasure,''));
                // sql = sql.replaceAll('_0Retail Quantity0_',AccessData.IsDBNULL(RetailQuantity,0));
                // sql = sql.replaceAll('_0Transfered Qty_ per Unit of Measure0_',AccessData.IsDBNULL(TransferedQtyperUnitofMeasure,0));
                // sql = sql.replaceAll('_0Sales Qty_ per Unit of Measure0_',AccessData.IsDBNULL(SalesQtyperUnitofMeasure,0));
                // sql = sql.replaceAll('_0Retail Qty_ per Unit of Measure0_',AccessData.IsDBNULL(RetailQtyperUnitofMeasure,0));
                // sql = sql.replaceAll('_0Visa No_0_',AccessData.IsDBNULL(VisaNo,''));
                // sql = sql.replaceAll('_0Good Quantity0_',AccessData.IsDBNULL(GoodQuantity,0));
                // sql = sql.replaceAll('_0Bin Receipt0_',AccessData.IsDBNULL(BinReceipt,0));
                // sql = sql.replaceAll('_0Reatil Quantity0_',AccessData.IsDBNULL(ReatilQuantity,0));
                // sql = sql.replaceAll('_0Document Lot0_',AccessData.IsDBNULL(DocumentLot,''));
                // sql = sql.replaceAll('_0Vendor Lot No_0_',AccessData.IsDBNULL(VendorLotNo,''));
                // sql = sql.replaceAll('_0Usage %0_',AccessData.IsDBNULL(UsagePer,0));
                // sql = sql.replaceAll('_0Gen_ Bus_ Posting Group0_',AccessData.IsDBNULL(GenBusPostingGroup,''));
                // sql = sql.replaceAll('_0Originally Ordered Var_ Code0_',AccessData.IsDBNULL(OriginallyOrderedVarCode,''));
                // sql = sql.replaceAll('_0Experiment Check0_',AccessData.IsDBNULL(ExperimentCheck,0));
                // sql = sql.replaceAll('_0Sampled Qty_ per Unit of Measure0_',AccessData.IsDBNULL(SampledQtyperUnitofMeasure,0));
                // sql = sql.replaceAll('_0Received No_0_',AccessData.IsDBNULL(ReceivedNo,''));
                // sql = sql.replaceAll('_0Date Received0_',moment(DateReceived).format('yyyy-MM-DD'));
                // sql = sql.replaceAll('_0Shipped No_0_',AccessData.IsDBNULL(ShippedNo,''));
                // sql = sql.replaceAll('_0Date Shipped0_',moment(DateShipped).format('yyyy-MM-DD'));
                // sql = sql.replaceAll('_0Due Date0_',moment(DueDate).format('yyyy-MM-DD HH:mm'));
                // sql = sql.replaceAll('_0Batch No_0_',AccessData.IsDBNULL(BatchNo,''));
                // sql = sql.replaceAll('_0Item Status0_',AccessData.IsDBNULL(ItemStatus,0));
                // sql = sql.replaceAll('_0Vendor Item Name0_',AccessData.IsDBNULL(VendorItemName,''));
                // sql = sql.replaceAll('_0Original Line No_0_',AccessData.IsDBNULL(OriginalLineNo,0));
                // sql = sql.replaceAll('_0Manufacturing Country0_',AccessData.IsDBNULL(ManufacturingCountry,''));
                // sql = sql.replaceAll('_0Manufacturing Date0_',moment(ManufacturingDate).format('yyyy-MM-DD'));
                // sql = sql.replaceAll('_0Expiry Date0_',moment(ExpiryDate).format('yyyy-MM-DD'));
                // sql = sql.replaceAll('_0Retest Date0_',moment(RetestDate).format('yyyy-MM-DD'));
                // sql = sql.replaceAll('_0Quantity Breakdown0_',AccessData.IsDBNULL(QuantityBreakdown,0));
                // sql = sql.replaceAll('_0Date of Doc_ Entry0_',moment(DateofDocEntry).format('yyyy-MM-DD'));
                // sql = sql.replaceAll('_0Comments0_',AccessData.IsDBNULL(Comments,''));
                // sql = sql.replaceAll('_0System Date0_',moment(SystemDate).format('yyyy-MM-DD HH:mm'));
                // sql = sql.replaceAll('_0Roll Length0_',AccessData.IsDBNULL(RollLength,''));
                // sql = sql.replaceAll('_0QCDG0_',AccessData.IsDBNULL(QCDG,''));
                // sql = sql.replaceAll('_0QCVC0_',AccessData.IsDBNULL(QCVC,''));
                // sql = sql.replaceAll('_0QCH0_',AccessData.IsDBNULL(QCH,''));
                // sql = sql.replaceAll('_0QCTH0_',AccessData.IsDBNULL(QCTH,''));
                // sql = sql.replaceAll('_0LOAI0_',AccessData.IsDBNULL(LOAI,''));
                // sql = sql.replaceAll('_0MAU0_',AccessData.IsDBNULL(MAU,0));
                // sql = sql.replaceAll('_0TPH0_',AccessData.IsDBNULL(TPH,0));
                // sql = sql.replaceAll('_0MAUKHAC0_',AccessData.IsDBNULL(MAUKHAC,0));
                // sql = sql.replaceAll('_0Department0_',AccessData.IsDBNULL(Department,''));
                // sql = sql.replaceAll('_0SoPKN0_',AccessData.IsDBNULL(SoPKN,''));
                // sql = sql.replaceAll('_0Lot No_ 20_',AccessData.IsDBNULL(LotNo2,''));
                // sql = sql.replaceAll('_0DinhMucTP0_',AccessData.IsDBNULL(DinhMucTP,0));
                // sql = sql.replaceAll('_0LoPhu0_',AccessData.IsDBNULL(LoPhu,''));
                // sql = sql.replaceAll('_0Total Quantity0_',AccessData.IsDBNULL(TotalQuantity,0));
                // sql = sql.replaceAll('_0WorkShop Code0_',AccessData.IsDBNULL(WorkShopCode,''));
                // sql = sql.replaceAll('_0Stage Code0_',AccessData.IsDBNULL(StageCode,''));
                // sql = sql.replaceAll('_0Working Step0_',AccessData.IsDBNULL(WorkingStep,0));
                // sql = sql.replaceAll('_0Origin of Material0_',AccessData.IsDBNULL(OriginofMaterial,''));
                // sql = sql.replaceAll('_0PO No_0_',AccessData.IsDBNULL(PONo,''));
                // sql = sql.replaceAll('_0RowID0_',AccessData.IsDBNULL(RowID,0));
                // sql = sql.replaceAll('_0Job No_0_',AccessData.IsDBNULL(JobNo,''));


                let pC = await AccessData.SetDatabase(idsql, pwsql, sql);
                if (pC.value[0].toString() === "success") {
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
        //let n = AccessData.IsDBNULL(No,"");
        let rid  = AccessData.IsDBNULL(RowID,0);
        if(rid < 1){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu để cập nhật!!!\r\n';
        }    
        if(header.Status > 1){
            check = 1;
            error += 'Trạng thái dữ liệu không thể cập nhật???\r\n';
        }   
        if(parseInt(Description.length)>100){
            check = 1;
            error += "Ghi chú đã vượt quá 100 ký tự.\r\n";
        }    
        if(LocationCode === "" || SourceCode === "" || ResponsibilityCenter === "" ){
            check = 1;
            error += 'Bạn chưa chọn kho hoặc TTPP hoặc chi nhánh không được rỗng!!!\r\n';
        }            
        if(parseInt(Description.length)>100){
            check = 1;
            error += "Ghi chú đã vượt quá 100 ký tự.\r\n";
        } 
        if(parseInt(Quantity)<1){
            check = 1;
            error += "Số lượng chưa được nhập.\r\n";
        }      
        if(UnitofMeasureCode === "" || parseInt(QtyperUnitofMeasure)<1 ){
            check = 1;
            error += 'Bạn chưa chọn ĐVT hoặc ĐVT chưa có số lượng quy đổi!!!\r\n';
        }  
        if(parseFloat(UnitCostLCY)<0 || parseFloat(AmountLCY)<0){
            check = 1;
            error += "Giá vốn hoặc thành tiền phải dương.\r\n";
        } 
        if(check===0){
            if(parseInt(listDef.length)>0){
                let newData = listDef.filter((item) => {
                    return item.ItemNo===ItemNo && item.LotNo===LotNo && item.VariantCode===VariantCode && item.RowID!==RowID;
                });
                if(parseInt(newData.length)>0){
                    check = 1;
                    error += "Mã hàng "+ItemNo+" số lô "+LotNo+" nhà cung cấp "+VariantCode+" đã tồn tại không thể thêm tiếp.\r\n";
                }
            }
        }
        if(check===0 && LotNo !==""){
            let s = `SELECT TOP 1 Convert(date,[Expiration Date]) [ExpirationDate] FROM [Value Entry] WHERE [Item No_]=N'${ItemNo}' AND [Lot No_]=N'${LotNo}' AND Convert(date,[Expiration Date])!=Convert(date,'${ExpirationDate}');`;
            let h = await AccessData.GetDataTable(idsql,pwsql,s);      
            if(h){
                let list = h.value[0]; 
                if(parseInt(list.length)>0){
                    let expd = AccessData.IsDBNULL(list[0].ExpirationDate,'');
                    if(expd !== ""){
                        check = 1;
                        error += "Số lô đã tồn tại hạn sử dụng "+moment(expd).format('DD/MM/yyyy')+" không thể nhập hạn sử dụng khác tiếp.\r\n";
                    }
                }
            }
        }   
        if(check===0){
            let q = parseFloat(Quantity);
            let typegroupby = ",.[Location Code],.[Source Code],.[Responsibility Center],.[Lot No_],.[Variant Code]";
            let sqlBuff = await AccessData.ReturnSQLTableQuantityInOrder(idsql, pwsql, 1, typegroupby, "", ItemNo, LocationCode,ResponsibilityCenter, SourceCode, LotNo, VariantCode, "", 0, 0, "", 0);
            let h = await AccessData.GetDataTable(idsql, pwsql, sqlBuff);
            if (h) {
                let list = h.value[0];
                if (list) {
                    for (let i = 0; i < list.length; i++) {
                        let item = list[i];
                        let qtyper = QtyperUnitofMeasure;
                        let OQ = AccessData.IsDBNULL(item.OrderQuantity, 0) / qtyper;
                        let SQ = AccessData.IsDBNULL(item.Stock, 0) / qtyper;
                        let ino = AccessData.IsDBNULL(item.ItemNo, '');
                        if (SQ - (OQ + q) < 0) {
                            check = 1;
                            error += "Hàng hóa " + ino + " không đủ số lượng tồn kho để xuất kho: \r\n "+ AccessData.FormatCurrency(SQ, 2, ",") +"-("+AccessData.FormatCurrency(OQ, 2, ",")+" +"+AccessData.FormatCurrency(q, 2, ",")+")=" + AccessData.FormatCurrency(SQ - (OQ + q), 2, ",") + "\r\n";
                            break;
                        }
                    }
                }
            }
        }   
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{   
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,tb,                
                "[Variant Code]=N'" + AccessData.IsDBNULL(VariantCode, '') + "'"
                + ",[Description]=N'" + AccessData.IsDBNULL(Description, '') + "'"
                + ",[Quantity]=" + AccessData.IsDBNULL(Quantity, 0)
                + ",[Invoiced Quantity]=" + AccessData.IsDBNULL(InvoicedQuantity, 0)
                + ",[Unit Cost]=" + AccessData.IsDBNULL(UnitCost, 0)
                + ",[Unit Cost (LCY)]=" + AccessData.IsDBNULL(UnitCostLCY, 0)
                + ",[Amount]=" + AccessData.IsDBNULL(Amount, 0)
                + ",[Amount (LCY)]=" + AccessData.IsDBNULL(AmountLCY, 0)
                + ",[Qty_ per Unit of Measure]=" + AccessData.IsDBNULL(QtyperUnitofMeasure, 0)
                + ",[Unit of Measure Code]=N'" + AccessData.IsDBNULL(UnitofMeasureCode, '') + "'"
                + ",[Lot No_]=N'" + AccessData.IsDBNULL(LotNo, '') + "'"
                + ",[User ID]=N'" + AccessData.IsDBNULL(UserID, '') + "'"
                +",[Reason Code]=N'"+AccessData.IsDBNULL(ReasonCode,'')+"'"

                //                 +"[Journal Template Name]=N'"+AccessData.IsDBNULL(JournalTemplateName,'')+"'"
                // +"[Journal Batch Name]=N'"+AccessData.IsDBNULL(JournalBatchName,'')+"'"
                // +"[Line No_]="+AccessData.IsDBNULL(LineNo,0)
                // +"[Item No_]=N'"+AccessData.IsDBNULL(ItemNo,'')+"'"
                // +"[Posting Date]='"+moment(PostingDate).format('yyyy-MM-DD HH:mm')+"'"
                // +"[Document Type]="+AccessData.IsDBNULL(DocumentType,0)
                // +"[Source No_]=N'"+AccessData.IsDBNULL(SourceNo,'')+"'"
                // +"[Document No_]=N'"+AccessData.IsDBNULL(DocumentNo,'')+"'"
                // +"[Location Code]=N'"+AccessData.IsDBNULL(LocationCode,'')+"'"
                // +"[Inventory Posting Group]=N'"+AccessData.IsDBNULL(InventoryPostingGroup,'')+"'"
                // +"[Currency Code]=N'"+AccessData.IsDBNULL(CurrencyCode,'')+"'"
                // +"[Unit Amount]="+AccessData.IsDBNULL(UnitAmount,0)
                // +"[Discount Amount]="+AccessData.IsDBNULL(DiscountAmount,0)
                // +"[Salespers__Purch_ Code]=N'"+AccessData.IsDBNULL(SalespersPurchCode,'')+"'"
                // +"[Source Code]=N'"+AccessData.IsDBNULL(SourceCode,'')+"'"
                // +"[Applies-to Entry]="+AccessData.IsDBNULL(AppliestoEntry,0)
                // +"[Item Shpt_ Entry No_]="+AccessData.IsDBNULL(ItemShptEntryNo,0)
                // +"[Indirect Cost %]="+AccessData.IsDBNULL(IndirectCostPer,0)
                // +"[Source Type]="+AccessData.IsDBNULL(SourceType,0)
                // +"[Recurring Method]="+AccessData.IsDBNULL(RecurringMethod,0)
                // +"[Expiration Date]='"+moment(ExpirationDate).format('yyyy-MM-DD HH:mm')+"'"
                // +"[Recurring Frequency]=N'"+AccessData.IsDBNULL(RecurringFrequency,'')+"'"
                // +"[Drop Shipment]="+AccessData.IsDBNULL(DropShipment,0)
                // +"[Transaction Type]=N'"+AccessData.IsDBNULL(TransactionType,'')+"'"
                // +"[Transport Method]=N'"+AccessData.IsDBNULL(TransportMethod,'')+"'"
                // +"[Country Code]=N'"+AccessData.IsDBNULL(CountryCode,'')+"'"
                // +"[New Location Code]=N'"+AccessData.IsDBNULL(NewLocationCode,'')+"'"
                // +"[Qty_ (Calculated)]="+AccessData.IsDBNULL(QtyCalculated,0)
                // +"[Qty_ (Phys_ Inventory)]="+AccessData.IsDBNULL(QtyPhysInventory,0)
                // +"[Last Item Ledger Entry No_]="+AccessData.IsDBNULL(LastItemLedgerEntryNo,0)
                // +"[Phys_ Inventory]="+AccessData.IsDBNULL(PhysInventory,0)
                // +"[Responsibility Center]=N'"+AccessData.IsDBNULL(ResponsibilityCenter,'')+"'"
                // +"[Gen_ Prod_ Posting Group]=N'"+AccessData.IsDBNULL(GenProdPostingGroup,'')+"'"
                // +"[Entry_Exit Point]=N'"+AccessData.IsDBNULL(EntryExitPoint,'')+"'"
                // +"[Document Date]='"+moment(DocumentDate).format('yyyy-MM-DD HH:mm')+"'"
                // +"[External Document No_]=N'"+AccessData.IsDBNULL(ExternalDocumentNo,'')+"'"
                // +"[Area]=N'"+AccessData.IsDBNULL(Area,'')+"'"
                // +"[Transaction Specification]=N'"+AccessData.IsDBNULL(TransactionSpecification,'')+"'"
                // +"[Posting No_ Series]=N'"+AccessData.IsDBNULL(PostingNoSeries,'')+"'"
                // +"[Source Currency Code]=N'"+AccessData.IsDBNULL(SourceCurrencyCode,'')+"'"
                // +"[Prod_ Order No_]=N'"+AccessData.IsDBNULL(ProdOrderNo,'')+"'"
                // +"[Bin Code]=N'"+AccessData.IsDBNULL(BinCode,'')+"'"
                // +"[New Bin Code]=N'"+AccessData.IsDBNULL(NewBinCode,'')+"'"
                // +"[Derived from Blanket Order]="+AccessData.IsDBNULL(DerivedfromBlanketOrder,0)
                // +"[Quantity (Base)]="+AccessData.IsDBNULL(QuantityBase,0)
                // +"[Invoiced Qty_ (Base)]="+AccessData.IsDBNULL(InvoicedQtyBase,0)
                // +"[Level]="+AccessData.IsDBNULL(Level,0)
                // +"[Flushing Method]="+AccessData.IsDBNULL(FlushingMethod,0)
                // +"[Changed by User]="+AccessData.IsDBNULL(ChangedbyUser,0)
                // +"[Cross-Reference No_]=N'"+AccessData.IsDBNULL(CrossReferenceNo,'')+"'"
                // +"[Originally Ordered No_]=N'"+AccessData.IsDBNULL(OriginallyOrderedNo,'')+"'"
                // +"[Originally Country Code]=N'"+AccessData.IsDBNULL(OriginallyCountryCode,'')+"'"
                // +"[Out-of-Stock Substitution]="+AccessData.IsDBNULL(OutofStockSubstitution,0)
                // +"[Item Category Code]=N'"+AccessData.IsDBNULL(ItemCategoryCode,'')+"'"
                // +"[Nonstock]="+AccessData.IsDBNULL(Nonstock,0)
                // +"[Purchasing Code]=N'"+AccessData.IsDBNULL(PurchasingCode,'')+"'"
                // +"[Product Group Code]=N'"+AccessData.IsDBNULL(ProductGroupCode,'')+"'"
                // +"[Transfer Order No_]=N'"+AccessData.IsDBNULL(TransferOrderNo,'')+"'"
                // +"[Planned Delivery Date]='"+moment(PlannedDeliveryDate).format('yyyy-MM-DD HH:mm')+"'"
                // +"[Order Date]='"+moment(OrderDate).format('yyyy-MM-DD HH:mm')+"'"
                // +"[Value Entry Type]="+AccessData.IsDBNULL(ValueEntryType,0)
                // +"[Item Charge No_]=N'"+AccessData.IsDBNULL(ItemChargeNo,'')+"'"
                // +"[Inventory Value (Calculated)]="+AccessData.IsDBNULL(InventoryValueCalculated,0)
                // +"[Inventory Value (Revalued)]="+AccessData.IsDBNULL(InventoryValueRevalued,0)
                // +"[Variance Type]="+AccessData.IsDBNULL(VarianceType,0)
                // +"[Inventory Value Per]="+AccessData.IsDBNULL(InventoryValuePer,0)
                // +"[Partial Revaluation]="+AccessData.IsDBNULL(PartialRevaluation,0)
                // +"[Applies-from Entry]="+AccessData.IsDBNULL(AppliesfromEntry,0)
                // +"[Invoice No_]=N'"+AccessData.IsDBNULL(InvoiceNo,'')+"'"
                // +"[Unit Cost (Calculated)]="+AccessData.IsDBNULL(UnitCostCalculated,0)
                // +"[Unit Cost (Revalued)]="+AccessData.IsDBNULL(UnitCostRevalued,0)
                // +"[Applied Amount]="+AccessData.IsDBNULL(AppliedAmount,0)
                // +"[Update Standard Cost]="+AccessData.IsDBNULL(UpdateStandardCost,0)
                // +"[Correction]="+AccessData.IsDBNULL(Correction,0)
                // +"[Adjustment]="+AccessData.IsDBNULL(Adjustment,0)
                // +"[Applies-to Value Entry]="+AccessData.IsDBNULL(AppliestoValueEntry,0)
                // +"[Type]="+AccessData.IsDBNULL(Type,0)
                // +"[No_]=N'"+AccessData.IsDBNULL(No,'')+"'"
                // +"[Operation No_]=N'"+AccessData.IsDBNULL(OperationNo,'')+"'"
                // +"[Work Center No_]=N'"+AccessData.IsDBNULL(WorkCenterNo,'')+"'"
                // +"[Setup Time]="+AccessData.IsDBNULL(SetupTime,0)
                // +"[Run Time]="+AccessData.IsDBNULL(RunTime,0)
                // +"[Stop Time]="+AccessData.IsDBNULL(StopTime,0)
                // +"[Output Quantity]="+AccessData.IsDBNULL(OutputQuantity,0)
                // +"[Scrap Quantity]="+AccessData.IsDBNULL(ScrapQuantity,0)
                // +"[Concurrent Capacity]="+AccessData.IsDBNULL(ConcurrentCapacity,0)
                // +"[Setup Time (Base)]="+AccessData.IsDBNULL(SetupTimeBase,0)
                // +"[Run Time (Base)]="+AccessData.IsDBNULL(RunTimeBase,0)
                // +"[Stop Time (Base)]="+AccessData.IsDBNULL(StopTimeBase,0)
                // +"[Output Quantity (Base)]="+AccessData.IsDBNULL(OutputQuantityBase,0)
                // +"[Scrap Quantity (Base)]="+AccessData.IsDBNULL(ScrapQuantityBase,0)
                // +"[Cap_ Unit of Measure Code]=N'"+AccessData.IsDBNULL(CapUnitofMeasureCode,'')+"'"
                // +"[Qty_ per Cap_ Unit of Measure]="+AccessData.IsDBNULL(QtyperCapUnitofMeasure,0)
                // +"[Starting Time]='"+moment(StartingTime).format('yyyy-MM-DD HH:mm')+"'"
                // +"[Ending Time]='"+moment(EndingTime).format('yyyy-MM-DD HH:mm')+"'"
                // +"[Prod_ Order Line No_]="+AccessData.IsDBNULL(ProdOrderLineNo,0)
                // +"[Routing No_]=N'"+AccessData.IsDBNULL(RoutingNo,'')+"'"
                // +"[Routing Reference No_]="+AccessData.IsDBNULL(RoutingReferenceNo,0)
                // +"[Prod_ Order Comp_ Line No_]="+AccessData.IsDBNULL(ProdOrderCompLineNo,0)
                // +"[Status]="+AccessData.IsDBNULL(Status,0)
                // +"[Unit Cost Calculation]="+AccessData.IsDBNULL(UnitCostCalculation,0)
                // +"[Subcontracting]="+AccessData.IsDBNULL(Subcontracting,0)
                // +"[Stop Code]=N'"+AccessData.IsDBNULL(StopCode,'')+"'"
                // +"[Scrap Code]=N'"+AccessData.IsDBNULL(ScrapCode,'')+"'"
                // +"[Work Center Group Code]=N'"+AccessData.IsDBNULL(WorkCenterGroupCode,'')+"'"
                // +"[Work Shift Code]=N'"+AccessData.IsDBNULL(WorkShiftCode,'')+"'"
                // +"[Service Order No_]=N'"+AccessData.IsDBNULL(ServiceOrderNo,'')+"'"
                // +"[Serial No_]=N'"+AccessData.IsDBNULL(SerialNo,'')+"'"
                // +"[Warranty Date]='"+moment(WarrantyDate).format('yyyy-MM-DD HH:mm')+"'"
                // +"[New Serial No_]=N'"+AccessData.IsDBNULL(NewSerialNo,'')+"'"
                // +"[New Lot No_]=N'"+AccessData.IsDBNULL(NewLotNo,'')+"'"
                // +"[Return Reason Code]=N'"+AccessData.IsDBNULL(ReturnReasonCode,'')+"'"
                // +"[Phys Invt Counting Period Code]=N'"+AccessData.IsDBNULL(PhysInvtCountingPeriodCode,'')+"'"
                // +"[Phys Invt Counting Period Type]="+AccessData.IsDBNULL(PhysInvtCountingPeriodType,0)
                // +"[Overhead Rate]="+AccessData.IsDBNULL(OverheadRate,0)
                // +"[Single-Level Material Cost]="+AccessData.IsDBNULL(SingleLevelMaterialCost,0)
                // +"[Single-Level Capacity Cost]="+AccessData.IsDBNULL(SingleLevelCapacityCost,0)
                // +"[Single-Level Subcontrd_ Cost]="+AccessData.IsDBNULL(SingleLevelSubcontrdCost,0)
                // +"[Single-Level Cap_ Ovhd Cost]="+AccessData.IsDBNULL(SingleLevelCapOvhdCost,0)
                // +"[Single-Level Mfg_ Ovhd Cost]="+AccessData.IsDBNULL(SingleLevelMfgOvhdCost,0)
                // +"[Rolled-up Material Cost]="+AccessData.IsDBNULL(RolledupMaterialCost,0)
                // +"[Rolled-up Capacity Cost]="+AccessData.IsDBNULL(RolledupCapacityCost,0)
                // +"[Rolled-up Subcontracted Cost]="+AccessData.IsDBNULL(RolledupSubcontractedCost,0)
                // +"[Rolled-up Mfg_ Ovhd Cost]="+AccessData.IsDBNULL(RolledupMfgOvhdCost,0)
                // +"[Rolled-up Cap_ Overhead Cost]="+AccessData.IsDBNULL(RolledupCapOverheadCost,0)
                // +"[VAT Base Amount]="+AccessData.IsDBNULL(VATBaseAmount,0)
                // +"[VAT Amount]="+AccessData.IsDBNULL(VATAmount,0)
                // +"[Line Discount %]="+AccessData.IsDBNULL(LineDiscountPer,0)
                // +"[Tax %]="+AccessData.IsDBNULL(TaxPer,0)
                // +"[Tax Base Amount]="+AccessData.IsDBNULL(TaxBaseAmount,0)
                // +"[Tax Amount]="+AccessData.IsDBNULL(TaxAmount,0)
                // +"[Production Date]='"+moment(ProductionDate).format('yyyy-MM-DD HH:mm')+"'"
                // +"[Allow Invoice Disc_]="+AccessData.IsDBNULL(AllowInvoiceDisc,0)
                // +"[VAT %]="+AccessData.IsDBNULL(VATPer,0)
                // +"[Shipping Agent Code]=N'"+AccessData.IsDBNULL(ShippingAgentCode,'')+"'"
                // +"[Shipping Agent Service Code]=N'"+AccessData.IsDBNULL(ShippingAgentServiceCode,'')+"'"
                // +"[Description 2]=N'"+AccessData.IsDBNULL(Description2,'')+"'"
                // +"[Parent Source No_]=N'"+AccessData.IsDBNULL(ParentSourceNo,'')+"'"
                // +"[VAT Prod_ Posting Group]=N'"+AccessData.IsDBNULL(VATProdPostingGroup,'')+"'"
                // +"[VAT Bus_ Posting Group]=N'"+AccessData.IsDBNULL(VATBusPostingGroup,'')+"'"
                // +"[Qty_ to Invoice]="+AccessData.IsDBNULL(QtytoInvoice,0)
                // +"[Custom No_]=N'"+AccessData.IsDBNULL(CustomNo,'')+"'"
                // +"[Custom Date]='"+moment(CustomDate).format('yyyy-MM-DD HH:mm')+"'"
                // +"[Parent Lot No_]=N'"+AccessData.IsDBNULL(ParentLotNo,'')+"'"
                // +"[Currency Factor]="+AccessData.IsDBNULL(CurrencyFactor,0)
                // +"[GL Debit Account]=N'"+AccessData.IsDBNULL(GLDebitAccount,'')+"'"
                // +"[GL Credit Account]=N'"+AccessData.IsDBNULL(GLCreditAccount,'')+"'"
                // +"[Department Code]=N'"+AccessData.IsDBNULL(DepartmentCode,'')+"'"
                // +"[Error Code]=N'"+AccessData.IsDBNULL(ErrorCode,'')+"'"
                // +"[Error Quantity]="+AccessData.IsDBNULL(ErrorQuantity,0)
                // +"[Experiment No_]=N'"+AccessData.IsDBNULL(ExperimentNo,'')+"'"
                // +"[Error Unit of Measure]=N'"+AccessData.IsDBNULL(ErrorUnitofMeasure,'')+"'"
                // +"[Sampled Unit of Measure]=N'"+AccessData.IsDBNULL(SampledUnitofMeasure,'')+"'"
                // +"[Openned Unit of Measure]=N'"+AccessData.IsDBNULL(OpennedUnitofMeasure,'')+"'"
                // +"[Sampled Quantity]="+AccessData.IsDBNULL(SampledQuantity,0)
                // +"[Openned Quantity]="+AccessData.IsDBNULL(OpennedQuantity,0)
                // +"[Transfered Quantity]="+AccessData.IsDBNULL(TransferedQuantity,0)
                // +"[Transfered Unit of Measure]=N'"+AccessData.IsDBNULL(TransferedUnitofMeasure,'')+"'"
                // +"[Sales Quantity]="+AccessData.IsDBNULL(SalesQuantity,0)
                // +"[Sales Unit of Measure]=N'"+AccessData.IsDBNULL(SalesUnitofMeasure,'')+"'"
                // +"[Use Tax]="+AccessData.IsDBNULL(UseTax,0)
                // +"[Retail Unit of Measure]=N'"+AccessData.IsDBNULL(RetailUnitofMeasure,'')+"'"
                // +"[Retail Quantity]="+AccessData.IsDBNULL(RetailQuantity,0)
                // +"[Transfered Qty_ per Unit of Measure]="+AccessData.IsDBNULL(TransferedQtyperUnitofMeasure,0)
                // +"[Sales Qty_ per Unit of Measure]="+AccessData.IsDBNULL(SalesQtyperUnitofMeasure,0)
                // +"[Retail Qty_ per Unit of Measure]="+AccessData.IsDBNULL(RetailQtyperUnitofMeasure,0)
                // +"[Visa No_]=N'"+AccessData.IsDBNULL(VisaNo,'')+"'"
                // +"[Good Quantity]="+AccessData.IsDBNULL(GoodQuantity,0)
                // +"[Bin Receipt]="+AccessData.IsDBNULL(BinReceipt,0)
                // +"[Reatil Quantity]="+AccessData.IsDBNULL(ReatilQuantity,0)
                // +"[Document Lot]=N'"+AccessData.IsDBNULL(DocumentLot,'')+"'"
                // +"[Vendor Lot No_]=N'"+AccessData.IsDBNULL(VendorLotNo,'')+"'"
                // +"[Usage %]="+AccessData.IsDBNULL(UsagePer,0)
                // +"[Gen_ Bus_ Posting Group]=N'"+AccessData.IsDBNULL(GenBusPostingGroup,'')+"'"
                // +"[Originally Ordered Var_ Code]=N'"+AccessData.IsDBNULL(OriginallyOrderedVarCode,'')+"'"
                // +"[Experiment Check]="+AccessData.IsDBNULL(ExperimentCheck,0)
                // +"[Login ID]=N'"+AccessData.IsDBNULL(LoginID,'')+"'"
                // +"[Sampled Qty_ per Unit of Measure]="+AccessData.IsDBNULL(SampledQtyperUnitofMeasure,0)
                // +"[Received No_]=N'"+AccessData.IsDBNULL(ReceivedNo,'')+"'"
                // +"[Date Received]='"+moment(DateReceived).format('yyyy-MM-DD')+"'"
                // +"[Shipped No_]=N'"+AccessData.IsDBNULL(ShippedNo,'')+"'"
                // +"[Date Shipped]='"+moment(DateShipped).format('yyyy-MM-DD')+"'"
                // +"[Due Date]='"+moment(DueDate).format('yyyy-MM-DD HH:mm')+"'"
                // +"[Batch No_]=N'"+AccessData.IsDBNULL(BatchNo,'')+"'"
                // +"[Item Status]="+AccessData.IsDBNULL(ItemStatus,0)
                // +"[Vendor Item Name]=N'"+AccessData.IsDBNULL(VendorItemName,'')+"'"
                // +"[Original Line No_]="+AccessData.IsDBNULL(OriginalLineNo,0)
                // +"[Manufacturing Country]=N'"+AccessData.IsDBNULL(ManufacturingCountry,'')+"'"
                // +"[Manufacturing Date]='"+moment(ManufacturingDate).format('yyyy-MM-DD')+"'"
                // +"[Expiry Date]='"+moment(ExpiryDate).format('yyyy-MM-DD')+"'"
                // +"[Retest Date]='"+moment(RetestDate).format('yyyy-MM-DD')+"'"
                // +"[Quantity Breakdown]="+AccessData.IsDBNULL(QuantityBreakdown,0)
                // +"[Date of Doc_ Entry]='"+moment(DateofDocEntry).format('yyyy-MM-DD')+"'"
                // +"[Comments]=N'"+AccessData.IsDBNULL(Comments,'')+"'"
                // +"[System Date]='"+moment(SystemDate).format('yyyy-MM-DD HH:mm')+"'"
                // +"[Roll Length]=N'"+AccessData.IsDBNULL(RollLength,'')+"'"
                // +"[QCDG]=N'"+AccessData.IsDBNULL(QCDG,'')+"'"
                // +"[QCVC]=N'"+AccessData.IsDBNULL(QCVC,'')+"'"
                // +"[QCH]=N'"+AccessData.IsDBNULL(QCH,'')+"'"
                // +"[QCTH]=N'"+AccessData.IsDBNULL(QCTH,'')+"'"
                // +"[LOAI]=N'"+AccessData.IsDBNULL(LOAI,'')+"'"
                // +"[MAU]="+AccessData.IsDBNULL(MAU,0)
                // +"[TPH]="+AccessData.IsDBNULL(TPH,0)
                // +"[MAUKHAC]="+AccessData.IsDBNULL(MAUKHAC,0)
                // +"[Department]=N'"+AccessData.IsDBNULL(Department,'')+"'"
                // +"[SoPKN]=N'"+AccessData.IsDBNULL(SoPKN,'')+"'"
                // +"[Lot No_ 2]=N'"+AccessData.IsDBNULL(LotNo2,'')+"'"
                // +"[DinhMucTP]="+AccessData.IsDBNULL(DinhMucTP,0)
                // +"[LoPhu]=N'"+AccessData.IsDBNULL(LoPhu,'')+"'"
                // +"[Total Quantity]="+AccessData.IsDBNULL(TotalQuantity,0)
                // +"[WorkShop Code]=N'"+AccessData.IsDBNULL(WorkShopCode,'')+"'"
                // +"[Stage Code]=N'"+AccessData.IsDBNULL(StageCode,'')+"'"
                // +"[Working Step]="+AccessData.IsDBNULL(WorkingStep,0)
                // +"[Origin of Material]=N'"+AccessData.IsDBNULL(OriginofMaterial,'')+"'"
                // +"[PO No_]=N'"+AccessData.IsDBNULL(PONo,'')+"'"
                // +"[RowID]="+AccessData.IsDBNULL(RowID,0)
                // +"[Job No_]=N'"+AccessData.IsDBNULL(JobNo,'')+"'"

                ," [RowID]=" +rid +" ");  
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                CloseModal();
                await GetListDef(PageF);
                //await ReloadDataSelected(n);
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
        //let n = AccessData.IsDBNULL(itemSelect.No,"");
        let rid  = AccessData.IsDBNULL(itemSelect.RowID,0);
        if(!itemSelect || rid < 1){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu xóa???\r\n';
        } 
        if(header.Status > 1){
            check = 1;
            error += 'Trạng thái dữ liệu không thể xóa???\r\n';
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = await AccessData.GetListColumnTableDatabaseDelete(idsql,pwsql,"Item Journal Line"," [RowID]=" +rid +"");
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                CloseModal();
                await GetListDef(1);
                //OpenNotic(0,"Success", "Bạn đã xóa "+ n +" thành công!!!", 's', null);
                //RollBackMainPage();
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể xóa??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const OpenModalAdd = async () =>{
        OpenModal(1,"Thêm mới dữ liệu","",'',null);
    }
    const OpenModalEdit = async () =>{
        OpenModal(2, "Chỉnh sửa dữ liệu [#" +  AccessData.IsDBNULL(itemSelect.ItemNo, '') +"]", "", '', itemSelect);
    }
    const OpenModalDelete = async () =>{
        OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n" + AccessData.IsDBNULL(itemSelect.ItemNo, '') , 'w', null);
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
        let strSQL = ` SELECT a.[Item No_] [ItemNo],a.[Code],b.[Description] Name,a.[Qty_ per Unit of Measure] [QtyperUnitofMeasure],a.[Length],a.[Width],a.[Height],a.[Cubage],a.[Weight],a.[Description],a.[Type],a.[Status],a.[Diameter],a.[Thick],a.[Base Weight] [BaseWeight],a.[RowID],a.[Last Date Modified] [LastDateModified],a.[LoginID]
            FROM [Item Unit of Measure] a LEFT JOIN [Unit of Measure] b ON a.[Code]=b.[Code]
            WHERE a.[ItemNo] = N'${itemno}'
            ORDER BY a.[QtyperUnitofMeasure] DESC`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0]; 
            if(list){
                let newdt2 = list.map((item) => ({
                    label: item.Name + " " + item.Code, 
                    value: item.Code,
                    item:item
                }));
                setListItemUOM(newdt2);
            }  
        }
        setLoading(false); 
    }
    const [ListReason, setListReason] = useState([]);
    const GetListReason = async () => {
        let strSQL = `SELECT a.[RowID],a.[Code],a.[Description],a.[Posting Group Code] 
            FROM [Reason Code] a WITH(NOLOCK) 
            WHERE len(a.[Code])>0 AND len(a.[Description])>0 
            ORDER BY a.[Code],a.[Description];`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0];              
            let newdt = list.map((item) => ({
                label: item.Description + " " + item.Code , 
                value: item.Code,
                item:item
            }));
            setListReason(newdt);
        }        
    } 
    





    
    const [ListLotNo, setListLotNo] = useState([]);
    const GetListLotNo = async (ino,lc,rc,sc) => {
        let strSQL = " ";
        strSQL = `SELECT v.[Item No_] [ItemNo],v.[Lot No_] [LotNo],v.[Expiration Date] [ExpirationDate],v.[Variant Code] [VariantCode],
            v.[Location Code] [LocationCode],v.[Responsibility Center] [ResponsibilityCenter],v.[Source Code] [SourceCode] 
            FROM [Value Entry] v WITH(NOLOCK)
            WHERE v.[Item No_]=N'${ino}' AND v.[Location Code]=N'${lc}' AND v.[Responsibility Center]=N'${rc}' AND v.[Source Code]=N'${sc}' AND LEN(v.[Lot No_]) > 0
            GROUP BY v.[Item No_],v.[Lot No_],v.[Expiration Date],v.[Variant Code],v.[Location Code],v.[Responsibility Center],v.[Source Code] 
            ORDER BY v.[Item No_],v.[Expiration Date],v.[Lot No_],v.[Variant Code],v.[Location Code],v.[Responsibility Center],v.[Source Code]`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0];              
            let newdt = list.map((item) => ({
                label: item.LotNo + " (HSD:" + moment(item.ExpirationDate).format('DD/MM/yyyy') +")" , 
                value: item.LotNo,
                item:item
            }));
            setListLotNo(newdt);
        }        
    } 
 const [ListVendor, setListVendor] = useState([]);
    const [colI,setColI]=useState([]);
    useEffect(() => {
        (async () => {
            await GetListDef(1);  
            await GetListItem();
            await GetListReason();
            setHeader(props.header);        
            // let t = AccessData.CheckRolesUser(props.data.UserRoles, props.codemenu);
            // setMenuRoles(t[0]);
            let strI = "[Journal Template Name],[Journal Batch Name],[Line No_],[Item No_],[Variant Code],[Posting Date],[Document Type],[Source No_],[Document No_],[Description],[Location Code],[Inventory Posting Group],[Currency Code],[Quantity],[Invoiced Quantity],[Login ID],[Unit Cost],[Unit Cost (LCY)],[Amount],[Amount (LCY)],[Source Code],[Reason Code],[Responsibility Center],[Qty_ per Unit of Measure],[Unit of Measure Code],[Currency Factor],[User ID],[Expiration Date],[Document Date],[Posting No_ Series],[Lot No_]";
            let I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, tb, strI);
            setColI(I);

            let l = await AccessData.GetListVendor(idsql, pwsql, "AND LEN(c.[No_])>0");
            if(l){
                setListVendor(l.value[0]);
            }
        })();
    }, []);

    return (
        type === 0 ? (
            <div className={`flex flex-wrap w-full py-1 px-1`}>
                <div className='flex flex-wrap w-full bg-[#fff] overflow-x-hidden py-1'>
                    <div className="flex flex-wrap w-full items-center">
                       
                        {(parseInt(header.Status) < 2) ? (
                            <Button type={0} {...props} item={null} hide={false} title={"Thêm mới dữ liệu"} HandleButtonClick={OpenModalAdd} params={{bgstyle1:"bg-green-600 hover:bg-green-400",wh:""}}
                            icon={<FaPlus size={18} color='#fff'/>}/>
                        ) : (null)}
                        {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(header.Status) < 2 ? (
                           <Button type={2} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalEdit} params={{}}/>
                        ) : (null)}
                        {itemSelect && parseInt(itemSelect.RowID) > 0 ? (
                            <Button type={3} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalDelete} params={{}}/>
                        ) : (null)}
                        {itemSelect && parseInt(itemSelect.RowID) > 0 ? (
                            <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin đơn hàng treo' onClick={() => { OpenModal(111, "Danh sách đơn hàng treo", "", "", itemSelect); }}>
                                <FaList size={14} color='#fff' />
                            </div> 
                        ) : (null)}
                        <div className='flex ml-auto flex-row flex-wrap'>
                            {/* <label className='colnowrap text-xs max-[600px]:text-[10px] text-red-600 content-center min-[600px]:pr-3'>
                                {"**(B): Tổng số lượng tất cả chứng từ, bao gồm phiếu đang xử lý."}</label> */}
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            {/* <div className='divSearchH'>
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e) => { searchListDef(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                            </div> */}
                            {/*<div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                                <TfiFilter size={16} color='#000' />
                            </div> */}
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
                            FixColumn={2}
                            ArrayColumn={{
                                Title: ['Mã','Tên, quy cách','ĐVT','Số lượng','Đơn giá','Thành tiền','Slg tồn(A)','Slg treo(B)','Slg khả dụng(A-B)','Số lô','Hạn sử dụng','Mã NCC','Nguyên do','Ghi chú'],
                                Column: ['ItemNo','ItemName','UOMName','Quantity','UnitCost','Amount','+(StockQuantity/QtyperUnitofMeasure)','+(OrderQuantity/QtyperUnitofMeasure)','+((StockQuantity-OrderQuantity)/QtyperUnitofMeasure)','LotNo','ExpirationDate','VariantCode','ReasonCode','Description'],
                                ColumnType: ['','','','n|2','n|2','n|2','n|2','n|2','n|2','','d','','',''],
                                ColumnClass: ['left-0 min-w-20 max-w-20','left-20','','bg2Light2 font-bold','bg2Light2 font-bold','bg2Light2 font-bold','font-bold','font-bold','font-bold','','','','',''],
                                ColumnFormat: ['','','','','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','Quantity','','Amount','+(StockQuantity/QtyperUnitofMeasure)','+(OrderQuantity/QtyperUnitofMeasure)','+((StockQuantity-OrderQuantity)/QtyperUnitofMeasure)','','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status],
                                Logic: ['=','=','=','=','=','=','=','=','=','=','='],
                                ValueLogic: [2,3,4,5,6,7,8,9,104,404,100],
                                Style: ['trSt2','trSt2','trSt2','trSt100','trSt2','trSt2','trSt2','trSt2','trDeleted','trDeleted','trSt100']
                            }}
                        />  
                        
                    </div>
                    <div className="flex flex-wrap w-full items-center">
                        <div className='flex ml-auto flex-row flex-wrap'>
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
