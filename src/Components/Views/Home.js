import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from './Menu/Navbar';
import AccessData from '../../AccessData/AccessData';
import { GrClose } from "react-icons/gr";
import { debounce } from "lodash";
import { Outlet } from 'react-router-dom';
import SessionTimeout from './SessionTimeout';
import SystemMenu from '../Entities/SystemMenu';
import EmployeeUI from '../Entities/ERP/HR/Employee';
import DataIntLookup from '../Entities/DataIntLookup';
import UserSetup from '../Entities/UserSetup';
import SourceCode from '../Entities/SourceCode';
import ResponsibilityCenter from '../Entities/ResponsibilityCenter';
import Location from '../Entities/ERP/IV/Location';
// import WHReceiptment from '../Entities/WHReceiptment';
// import WHShipment from '../Entities/WHShipment';
// import WHReceiptmentPosted from '../Entities/WHReceiptmentPosted';
// import WHShipmentPosted from '../Entities/WHShipmentPosted';
import Project from '../Entities/ERP/PR/Project';
import Vendor from '../Entities/ERP/PM/Vendor';
import BHItem from '../Entities/ERP/IV/BHItem';
// import Employee from '../Entities/Employee';
import BankAccountPostingGroup from '../Entities/ERP/FA/BankAccountPostingGroup';
import BankAccount from '../Entities/ERP/FA/BankAccount';
import GLAccount from '../Entities/ERP/FA/GLAccount';
import SalesBarcodeHeaderRetailRun from '../Entities/ERP/SM/SalesBarcodeHeaderRetailRun';
import SalesOrder4Shipping001 from '../Entities/ERP/SM/SalesOrder4Shipping001';
import BHCustomerPriceGroup from '../Entities/ERP/SM/BHCustomerPriceGroup';
import SalesPriceShop from '../Entities/ERP/SM/SalesPriceShop';
import BHCustomer from '../Entities/ERP/SM/BHCustomer';
import OverDuePeriod from '../Entities/ERP/FA/OverDuePeriod';
import FinancialBalanceSheet from '../Entities/ERP/FA/FinancialBalanceSheet';
import FinancialIncomeStatement from '../Entities/ERP/FA/FinancialIncomeStatement';
import DHGCRMCampaignShop from '../Entities/ERP/SM/DHGCRMCampaignShop';
import CompanyInformation from '../Entities/CompanyInformation';
import DimensionValue from '../Entities/ERP/FA/DimensionValue';
import Department from '../Entities/ERP/HR/Department';
import VendorPostingGroup from '../Entities/ERP/PM/VendorPostingGroup';
import HistoryCostItemReceipt from '../Entities/ERP/PM/HistoryCostItemReceipt';
import SalaryStandardCostWorksheet from '../Entities/ERP/FA/SalaryStandardCostWorksheet';
import FinancialCashflow from '../Entities/ERP/FA/FinancialCashflow';
import Dimension from '../Entities/ERP/FA/Dimension';
import PurchaseBlanketOrderHeader from '../Entities/ERP/PM/PurchaseBlanketOrderHeader';
import DocumentType from '../Entities/DIOS/DocumentType';
import DIOSUserSetup from '../Entities/DIOS/DIOSUserSetup';
import DMeetingType from '../Entities/DIOS/DMeetingType';
import Organization from '../Entities/DIOS/Organization';
import DepartmentStructure from '../Entities/DIOS/DepartmentStructure';
import DMeetingDepartment from '../Entities/DIOS/DMeetingDepartment';
import DMeeting from '../Entities/DIOS/DMeeting';
import DMeetingVote from '../Entities/DIOS/DMeetingVote';
import ProcessGroup from '../Entities/DIOS/ProcessGroup';
import DMeeting2 from '../Entities/DIOS/DMeeting2';
import ProcessStepType from '../Entities/DIOS/ProcessStepType';
import Report from "../Entities/eOffice/Report/Report";
import RequirementDocumentQDQC from '../Entities/eOffice/QDQC/RequirementDocumentQDQC';
// import Building from '../Entities/Building/Building';
//import BuildingInfoCode from '../Entities/Building/BuildingInfoCode';
//import BuildingFloorType from '../Entities/Building/BuildingFloorType';
///import RequirementDocumentQDQC from '../Entities/eOffice/QDQC/RequirementDocumentQDQC';
import DIOSJobTitle from "../Entities/DIOS/DIOSJobTitle";
//import KeyEventDead from './KeyEventDead';
// import ProjectView from '../Entities/eOffice/WorkBase/ProjectView';
// import WorkLevel from '../Entities/eOffice/WorkBase/WorkLevel';
// import WorkPosition from '../Entities/eOffice/WorkBase/WorkPosition';
import { Label } from '../Common';
import ProjectView from '../Entities/eOffice/WorkBase/ProjectView';
import WorkLevel from '../Entities/eOffice/WorkBase/WorkLevel';
import WorkPosition from '../Entities/eOffice/WorkBase/WorkPosition';
import WorkBaseCategory from '../Entities/eOffice/WorkBase/WorkBaseCategory';
import WorkingHeader from '../Entities/eOffice/WorkBase/WorkingHeader';
import ReasonCode from '../Entities/ERP/FA/ReasonCode';
import RowInput from './RowInput/RowInput';
import RequirementType from '../Entities/eOffice/Category/RequirementType';
import ShipmentRequirementLineDepartment from '../Entities/eOffice/ShipmentRequirementLineDepartment/ShipmentRequirementLineDepartment';
import RequirementDocumentBKTT from '../Entities/eOffice/BKTT/RequirementDocumentBKTT';
import CTTN from "../Entities/eOffice/CTTN";
import WB1001 from '../Reports/WB1001';
import WB1002 from '../Reports/WB1002';
import WB1003 from '../Reports/WB1003';
import moment from 'moment';
import DB1101 from '../Dashboard/DB1101';
import DB1102 from '../Dashboard/DB1102';
import EM1001 from '../Reports/EM1001';
import EM1002 from '../Reports/EM1002';
import EM1003 from '../Reports/EM1003';
import EM1004 from '../Reports/EM1004';
import DE1001 from '../Dashboard/DE1001';
import DE1002 from '../Dashboard/DE1002';
import DE1003 from '../Dashboard/DE1003';


import NoSeriesSetup from '../Entities/NoSeriesSetup';

//FM
import SalesReceiptHeader from '../Entities/ERP/FA/SalesReceiptHeader';
import SalesReceiptBankHeader from '../Entities/ERP/FA/SalesReceiptBankHeader';
import PurchasePaymentHeader from '../Entities/ERP/FA/PurchasePaymentHeader';
import AccountingPeriod from '../Entities/ERP/FA/AccountingPeriod';
import PurchasePaymentBankHeader from '../Entities/ERP/FA/PurchasePaymentBankHeader';
import TRDGenJournalHeader from '../Entities/ERP/FA/TRDGenJournalHeader';
import TRDGenJournalHeaderPosted from '../Entities/ERP/FA/TRDGenJournalHeaderPosted';
import SalesReceiptHeaderPosted from '../Entities/ERP/FA/SalesReceiptHeaderPosted';
import PurchasePaymentHeaderPosted from '../Entities/ERP/FA/PurchasePaymentHeaderPosted';
import DeterminingthebusresultsLine from '../Entities/ERP/FA/DeterminingthebusresultsLine';
import SettingParaforTransfer from '../Entities/ERP/FA/SettingParaforTransfer';
import ItemAllocationJournal from '../Entities/ERP/FA/ItemAllocationJournal';
import ItemAllocationJournalPosted from '../Entities/ERP/FA/ItemAllocationJournalPosted';
import SuggestedPaymentHeader from '../Entities/ERP/FA/SuggestedPaymentHeader';
import SuggestedPaymentHeaderLeader from '../Entities/ERP/FA/SuggestedPaymentHeaderLeader';
import SuggestedPaymentHeaderAccounting from '../Entities/ERP/FA/SuggestedPaymentHeaderAccounting';
import SuggestedPaymentHeaderDirector from '../Entities/ERP/FA/SuggestedPaymentHeaderDirector';
import SuggestedPaymentHeaderCompleted from '../Entities/ERP/FA/SuggestedPaymentHeaderCompleted';
import FM3001 from '../Reports/ERP/FA/FM3001';
import FM2001 from '../Reports/ERP/FA/FM2001';
import FM0900 from '../Reports/ERP/FA/FM0900';
import FM0906 from '../Reports/ERP/FA/FM0906';
import FM0907 from '../Reports/ERP/FA/FM0907';
import FM0908 from '../Reports/ERP/FA/FM0908';
import FM0011 from '../Reports/ERP/FA/FM0011';
import DB0111 from '../Dashboard/ERP/FA/DB0111';


//
import HRPosition from '../Entities/ERP/HR/HRPosition';

// SM
import SalesQuoteHeader from '../Entities/ERP/SM/SalesQuoteHeader';
import SalesOrderHeader001 from '../Entities/ERP/SM/SalesOrderHeader001';
import SalesOrderHeader002 from '../Entities/ERP/SM/SalesOrderHeader002';
import SalesReturnOderHeader001 from '../Entities/ERP/SM/SalesReturnOrderHeader001';
import SalesReturnOrder4Receipt from '../Entities/ERP/SM/SalesReturnOrder4Receipt';
import SalesReturnOrder4Invoice from '../Entities/ERP/SM/SalesReturnOrder4Invoice'
import SalesReturnOrder4Shipping001 from '../Entities/ERP/IV/SalesReturnOrder4Shipping001';
import SalesCreditMemoHeader from '../Entities/ERP/SM/SalesCreditMemoHeader';
import SalesHeader from '../Entities/ERP/SM/SalesHeader';
import SalesOrder2Invoice001 from '../Entities/ERP/SM/SalesOrder2Invoice001';
import SalesBlanketOrder001 from '../Entities/ERP/SM/SalesBlanketOrder001';
import CRMCampaign from '../Entities/ERP/SM/CRMCampaign';
import SalesOrderHeaderRegister from '../Entities/ERP/SM/SalesOrderHeaderRegister';
import SalesOrderHeaderPosted from '../Entities/ERP/SM/SalesOrderHeaderPosted';
import SalesDeleteHeader from '../Entities/ERP/SM/SalesDeleteHeader';
import SalesInvoiceHeader from '../Entities/ERP/SM/SalesInvoiceHeader';
import SalesCreditMemoHeaderPosted from '../Entities/ERP/SM/SalesCreditMemoHeaderPosted';
import GifGroup from '../Entities/ERP/SM/GifGroup';
import MobileSalesOrderHeader from '../Entities/ERP/SM/MobileSalesOrderHeader';
import MobileSalesOrderHeaderRegister from '../Entities/ERP/SM/MobileSalesOrderHeaderRegister';
import MobileMasterKPIsHeader from '../Entities/ERP/SM/MobileMasterKPIsHeader';
import MobileKPIsHeader from '../Entities/ERP/SM/MobileKPIsHeader';
import SalespersonKPIs from '../Entities/ERP/SM/SalespersonKPIs';

import CustomerRequireUpdate from '../Entities/ERP/SM/CustomerRequireUpdate'; 
import CustomerRequireCreateNew from '../Entities/ERP/SM/CustomerRequireCreateNew';
import MasterCoveragePlan from '../Entities/ERP/SM/MasterCoveragePlan'; 


// MFG
import WorkCenter from '../Entities/ERP/MFG/WorkCenter';
import StandardTask from '../Entities/ERP/MFG/StandardTask';
import WorkOrderHeader from '../Entities/ERP/MFG/WorkOrderHeader';
import PlanningWOHeader from '../Entities/ERP/MFG/PlanningWOHeader';
import SuggestedProductionPlanHeader from '../Entities/ERP/MFG/SuggestedProductionPlanHeader';
import ProductionBOMHeader from '../Entities/ERP/MFG/ProductionBOMHeader';
import ProductionOrderHeader from '../Entities/ERP/MFG/ProductionOrderHeader';
import ProductionOrderHeaderTransfered from '../Entities/ERP/MFG/ProductionOrderHeaderTransfered';
import ProductionOrderHeaderFinished from '../Entities/ERP/MFG/ProductionOrderHeaderFinished';



//IV
import InventoryClasses from '../Entities/ERP/IV/InventoryClasses';
import ItemGroup3 from '../Entities/ERP/IV/ItemGroup3';
import ItemGroup4 from '../Entities/ERP/IV/ItemGroup4';
import ItemCategory from '../Entities/ERP/IV/ItemCategory';
import ItemGroup from '../Entities/ERP/IV/ItemGroup';
import ItemGroupPolicy from '../Entities/ERP/IV/ItemGroupPolicy';
import PharmacyType from '../Entities/ERP/IV/PharmacyType';
import SpecialControlGroup from '../Entities/ERP/IV/SpecialControlGroup';
import ItemJournalBatch from '../Entities/ERP/IV/ItemJournalBatch';
import MFGItemTransferJournalHeader from '../Entities/ERP/IV/MFGItemTransferJournalHeader';
import MFGItemFinishedJournalHeader from '../Entities/ERP/IV/MFGItemFinishedJournalHeader';
import MFGItemTransferJournalHeaderPosted from '../Entities/ERP/IV/MFGItemTransferJournalHeaderPosted';
import MFGItemFinishedJournalHeaderPosted from '../Entities/ERP/IV/MFGItemFinishedJournalHeaderPosted';
import WHShipmentHeader9 from '../Entities/ERP/IV/WHShipmentHeader9';
import WHShipmentHeader9Posted from '../Entities/ERP/IV/WHShipmentHeader9Posted';
import WHReceiptmentHeader10 from '../Entities/ERP/IV/WHReceiptmentHeader10';
import WHReceiptmentHeader10Posted from '../Entities/ERP/IV/WHReceiptmentHeader10Posted';
import WHShipmentHeader from '../Entities/ERP/IV/WHShipmentHeader';
import WHShipmentHeaderPosted from '../Entities/ERP/IV/WHShipmentHeaderPosted';
import WHReceiptmentHeader from '../Entities/ERP/IV/WHReceiptmentHeader';
import WHReceiptmentHeaderPosted from '../Entities/ERP/IV/WHReceiptmentHeaderPosted';
import ItemPositiveAdjustmentHeader from '../Entities/ERP/IV/ItemPositiveAdjustmentHeader';
import ItemNegativeAdjustmentHeader from '../Entities/ERP/IV/ItemNegativeAdjustmentHeader';
import ItemPositiveAdjustmentHeaderPosted from '../Entities/ERP/IV/ItemPositiveAdjustmentHeaderPosted';
import ItemNegativeAdjustmentHeaderPosted from '../Entities/ERP/IV/ItemNegativeAdjustmentHeaderPosted';
import TransferPlanningHeader from '../Entities/ERP/IV/TransferPlanningHeader';
import TransferPlanningHeaderCompleted from '../Entities/ERP/IV/TransferPlanningHeaderCompleted';
import TransferOrderHeader from '../Entities/ERP/IV/TransferOrderHeader';
import TransferOrderHeader4Ship from '../Entities/ERP/IV/TransferOrderHeader4Ship';
import TransferOrderHeader4Receipt from '../Entities/ERP/IV/TransferOrderHeader4Receipt';
import TransferDeleteHeader from '../Entities/ERP/IV/TransferDeleteHeader';
import TransferOrderHeaderRequirePosted from '../Entities/ERP/IV/TransferOrderHeaderRequirePosted';
import ItemLotNumber from '../Entities/ERP/IV/ItemLotNumber';
import IV1113 from '../Reports/ERP/IV/IV1113';





//PM
import PurchaseReturnOrderHeader from '../Entities/ERP/PM/PurchaseReturnOrderHeader';
import PurchaseReturnOrderPosted from '../Entities/ERP/PM/PurchaseReturnOrderPosted';
import PurchaseReturnOrder4Invoice from '../Entities/ERP/PM/PurchaseReturnOrder4Invoice';
import PurchaseOrderHeader001 from '../Entities/ERP/PM/PurchaseOrderHeader001';
import PurchaseCreditMemo from '../Entities/ERP/PM/PurchaseCreditMemo';
import PurchaseCreditMemoHeaderPosted from '../Entities/ERP/PM/PurchaseCreditMemoHeaderPosted';
import PurchaseOrderHeader003 from '../Entities/ERP/PM/PurchaseOrderHeader003';
import PurchaseHeader from '../Entities/ERP/PM/PurchaseHeader';
import PurchaseInvoiceHeader from '../Entities/ERP/PM/PurchaseInvoiceHeader';
import PurchaseOrder4Receive from '../Entities/ERP/PM/PurchaseOrder4Receive';
import PurchaseOrder4Invoice from '../Entities/ERP/PM/PurchaseOrder4Invoice';
import PurchaseDeleteHeader from '../Entities/ERP/PM/PurchaseDeleteHeader';
import PurchaseReturnOrder4Ship from '../Entities/ERP/PM/PurchaseReturnOrder4Ship'; 
import PurchaseOrderHeaderPosted from '../Entities/ERP/PM/PurchaseOrderHeaderPosted';






export default function Home(props) {
    const location = useLocation();
    const nagative = useNavigate();
    const params = location.state.params;
    const [idsql] = useState(params.tb[0].id);
    const [pwsql] = useState(params.tb[0].pw);
    //const [PageRecord] = useState(params.tb[0].PageRecord);
    const [userID] = useState(params.tb[0].UserID);
    const [userPWD] = useState(params.tb[0].MasterTable9);
    // const [FolderUploaded] = useState(params.tb[0].FolderUploaded);
    // const [URLDownload] = useState(params.tb[0].URLDownload);
    // const [URLUploadFile] = useState(params.tb[0].PathFTPUpload);
    // const [PathFTPUpload] = useState(params.tb[0].PathFTPUpload);
    // const [URLUploadMultiFile] = useState(params.tb[0].URLUploadMultiFile);
    // const [ServiceRespCtrFilter] = useState(params.tb[0].PathFTPUpload);
    // const [DefaultTicket] = useState(params.tb[0].DefaultTicket);
    // const [TicketFileUpload] = useState(params.tb[0].TicketFileUpload);
    const [Employee] = useState(params.tb[0].EmployeeNo);
    // const [srcOrder] = useState(params.tb[0].SourceCode);
    // const [resOrder] = useState(params.tb[0].ResponsibilityCenter);
    // const [userRole] = useState(params.tb[0].UserID+ "|" + params.tb[0].Role);
    const [Adminstrator] = useState(params.tb[0].Adminstrator);
    //const [sessionlog] = useState(params.tb[0].sessionlog);
    // const [SRT] = useState(params.tb[0].SystemRequestTime);
    // const [SRL] = useState(params.tb[0].SystemRequestLogin);
    // const [URLAPI] = useState(AccessData.getURLAPI());
    // const [locationOrder] = useState(params.tb[0].LocationCode);
    //const [employeeName] = useState(params.tb[0].empName);
    // const [PathCopyFrom] = useState(params.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(params.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(params.tb[0].MobilePathUpload);
    // const [PathExport] = useState(params.tb[0].MobilePathExport);   
    //const menu = location.state.menu;
    const [TabAct, setTabAct] = useState('');
    const [ScreenName, setScreenName] = useState('');
    const [ScreenCode, setScreenCode] = useState('');
    const HandlerMenu = (val, c, co, namesc) => {
        if (parseInt(c) < 0) {
            setTabAct('');
            setScreenName('');
            setScreenCode('');
        } else if (parseInt(Adminstrator) !== 1 && (parseInt(c) === 404 || val === 404)) {
            setTabAct('');
            nagative("/Login/404/");
        } else if (parseInt(Adminstrator) !== 1 && (parseInt(c) === 414 || parseInt(c) === 424 || parseInt(c) === 434 || parseInt(c) === 444)) {
            setTabAct('');
            nagative("/Login/" + c + "/");
        } else if (parseInt(c) === 666) {//Reload Notification
            if (val) {
                let item = val;
                if (item.Case === 0) {
                    (async () => {
                        let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "WorkingLine", "[Notification]=0,[LastDateModified]=GETDATE(),[LastUserModified]=N'" + AccessData.IsDBNULL(userID, "") + "' ", " [RowID]=" + AccessData.IsDBNULL(item.lRowID, 0) + ";");
                        let pC = await AccessData.SetDatabase(idsql, idsql, sql);
                        if (pC.value[0].toString() === "success") {
                            OpenModal(10, "[#" + AccessData.IsDBNULL(item.No, "") + "] " + AccessData.IsDBNULL(item.Name, ""), "", '', item);
                            await GetListNotification();
                        } else {
                            console.log(pC.value[0].toString());
                            OpenModal(0, "Error", "Lỗi không thể xem công việc??? " + pC.value[0].toString(), 'e', null);
                        }
                    })();
                } else if (item.Case === 1) {
                    (async () => {
                        let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "DMeetingLine", "[Notification]=0,[LastDateModified]=GETDATE(),[LastUserModified]=N'" + AccessData.IsDBNULL(userID, "") + "' ", " [RowID]=" + AccessData.IsDBNULL(item.lRowID, 0) + ";");
                        let pC = await AccessData.SetDatabase(idsql, idsql, sql);
                        if (pC.value[0].toString() === "success") {
                            OpenModal(11, "[#" + AccessData.IsDBNULL(item.No, "") + "] " + AccessData.IsDBNULL(item.Name, ""), "", '', item);
                            await GetListNotification();
                        } else {
                            console.log(pC.value[0].toString());
                            OpenModal(0, "Error", "Lỗi không thể xem công việc??? " + pC.value[0].toString(), 'e', null);
                        }
                    })();
                }
            }
        } else {
            setTabAct(val);
            setScreenCode(co);
            if (AccessData.IsDBNULL(namesc, "") !== "") {
                setScreenName(AccessData.IsDBNULL(namesc, ""));
            } else {
                setScreenName(val);
            }
        }
    }

    const ReturnFromChangePW = () => {
        return (
            <div className="modaldiv3">
                <div className={`headerModal `}>
                    <h3 className={`text-lg font-bold`}>Đổi mật khẩu</h3>
                    <button className="btnCloseModal"
                        onClick={() => { setTabAct(''); setChgPw(''); setChgPwRe(''); }}> <GrClose size={18} color="#787878" />
                    </button>
                </div>
                <div className="bodyModal2 items-center justify-center w-sm md:w-screen max-w-sm flex-wrap">
                    <div className="md:flex md:items-end mb-4 w-full">
                        <div className="md:w-2/5 pl-2">
                            <Label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]" name="Mật khẩu mới" required for="inline-pw" />
                        </div>
                        <div className="md:w-3/5 border-[#d6d6d6] border-b-[1px]">
                            <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline-pw" type="password" placeholder='new password' value={ChgPw} onChange={(e) => { setChgPw(e.target.value) }} />
                        </div>
                    </div>
                    <div className="md:flex md:items-end mb-4 w-full">
                        <div className="md:w-2/5 pl-2">
                            <Label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]" name="Xác nhận mật khẩu" required for="inline-cpw" />
                        </div>
                        <div className="md:w-3/5 border-[#d6d6d6] border-b-[1px]">
                            <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline-cpw" type="password" placeholder='confirm password' value={ChgPwRe} onChange={(e) => { setChgPwRe(e.target.value) }} />
                        </div>
                    </div>
                </div>
                <div className="footerModal">
                    <button className="flex bg-[#3a94e3] text-white hover:bg-[#4b93d2] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                        type="button" onClick={debounce(() => { ChangePassword(); }, 500)}>
                        Thực hiện
                    </button>
                    <button className="flex bg-[#f56f3f] text-white hover:bg-[#f56f3f] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                        type="button" onClick={() => { setTabAct(''); setChgPw(''); setChgPwRe(''); }}>
                        Hủy bỏ
                    </button>
                </div>
            </div>
        );
    }
    // const HandlerKeyboardEvent = (val, c) => {

    // }
    const [ChgPw, setChgPw] = useState('');
    const [ChgPwRe, setChgPwRe] = useState('');
    const ChangePassword = async () => {
        let check = 0;
        let error = '';
        let npw = '';
        if (AccessData.IsDBNULL(ChgPw, '') === '') {
            check = 1;
            error += 'Bạn chưa nhập mật khẩu mới??? ';
        } else {
            npw = AccessData.FormatStringMD5(ChgPw);
            if (npw === userPWD) {
                check = 1;
                error += 'Bạn đã nhập mật khẩu mới giống mật khẩu hiện tại??? ';
            }
        }
        if (AccessData.IsDBNULL(ChgPwRe, '') === '') {
            check = 1;
            error += 'Bạn chưa nhập đúng xác nhận mật khẩu mới??? ';
        }
        if (AccessData.IsDBNULL(ChgPwRe, '') !== AccessData.IsDBNULL(ChgPw, '')) {
            check = 1;
            error += 'Bạn chưa nhập đúng xác nhận mật khẩu với mật khẩu mới??? ';
        }
        if (check > 0) {
            OpenModal(0, "Lỗi", error, 'e', null);
        } else {
            // let strSql = "";
            // strSql = "UPDATE [User Setup] set [MasterTable9] = N'" + npw + "' ";
            // strSql += " WHERE [User ID] = N'" + userID + "'";
            let pC = await AccessData.ResetAuthentication(idsql, idsql, userID, ChgPw);
            if (pC) {
                let r = pC.value[0].toString();
                if (r === 'S00') {
                    OpenModal(100, "Success", "Bạn đã đổi mật khẩu thành công, cần phải login lại sau thông báo!!!", 's', null);
                } else if (r === 'F01') {
                    OpenModal(0, "Error", "Lỗi không xác định được người dùng???", 'e', null);
                } else if (r === 'F02') {
                    OpenModal(0, "Error", "Lỗi chưa nhập mật khẩu???", 'e', null);
                } else if (r === 'F03') {
                    OpenModal(0, "Error", "Lỗi không thể xác thực hệ thống??? ", 'e', null);
                } else if (r === 'F04') {
                    OpenModal(0, "Error", "Lỗi không thể tìm thấy người dùng??? ", 'e', null);
                } else if (r === 'F05') {
                    OpenModal(0, "Error", "Lỗi không thể cập nhật thay đổi mật khẩu??? ", 'e', null);
                } else {
                    OpenModal(0, "Error", r, 'e', null);
                }
            }
        }

    }
    const [showModal, setShowModal] = useState(false);
    const [typeModal, setTypeModal] = useState('');
    const [typeWModal, setTypeWModal] = useState('');
    const [titleModal, setTitleModal] = useState('');
    const [contentModal, setContentModal] = useState('');
    const [itemModal, setItemModal] = useState([]);
    const OpenModal = (type, title, content, typeW, item) => {
        setShowModal(true);
        setTypeModal(type);
        setTitleModal(title);
        setContentModal(content);
        setTypeWModal(typeW.toLowerCase());
        setItemModal(item);
    }
    const CloseModal = () => {
        setShowModal(false);
        setTypeModal('');
        setTitleModal('');
        setContentModal('');
        setTypeWModal('');
        setItemModal([]);
    }
    const ReturnModal = () => {
        if (typeModal === 0) {
            return (
                <div className="modaldiv3">
                    <div className={`headerModal0 ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseModal()}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal0">
                        <p className="leading-relaxed text-wrap">
                            {contentModal}
                        </p>
                    </div>
                    <div className="footerModal0">
                        <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => CloseModal()}>
                            Close
                        </button>
                    </div>
                </div>
            );
        } else if (typeModal === 10) {
            let status = parseInt(AccessData.IsDBNULL(itemModal.Status, 0));
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-sm font-bold text-wrap ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => { CloseModal(); }}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto pt-3 items-center justify-center max-w-[700px] md:w-screen flex-wrap px-1 pb-5">
                        <div className="flex items-center mb-1 w-full">
                            <RowInput valueinput={AccessData.IsDBNULL(itemModal.StatusName)} List={null} type={0} params={{
                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "RlbM012", mode: "",
                                title: "Trạng thái:", bgstyle1: "flex md:items-end mb-1 w-full", bgstyle2: "w-1/6 max-[799px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-5/6 max-[799px]:w-3/4 pl-1",
                                inputstyle: `text-center text-[13px] mb-1 md:mb-0 font-medium block px-2 py-1 w-auto rounded-sm ${status === 404 ? "BoxSt404" :
                                    (status === 100 ? "BoxSt100" : ((status === 2 ? "BoxSt2" : ((status === 3 ? "BoxSt3" :
                                        ((status === 4 ? "BoxSt4" : (status === 104 ? "BoxSt104" : (status === 105 ? "BoxSt105" : ("text-gray-600 bg-gray-200"))))))))))}`
                            }} />
                        </div>
                        <div className="flex items-center mb-1 w-full">
                            <RowInput valueinput={AccessData.IsDBNULL(itemModal.ProjectName)} List={null} type={0} params={{
                                readOnly: true, allowClear: false, showSearch: true, type: 1, kind: "textarea", id: "RlbM012", mode: "",
                                title: "Dự án:", bgstyle1: "flex md:items-end mb-1 w-full", bgstyle2: "w-1/6 max-[799px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-5/6 max-[799px]:w-3/4 pl-1", inputstyle: "w-full mb-1 md:mb-0 pr-3 text-black py-1 border-[#d6d6d6] border-b pl-1"
                            }} />
                        </div>
                        <div className="flex items-center mb-1 w-full">
                            <RowInput valueinput={AccessData.IsDBNULL(itemModal.CategoryName)} List={null} type={0} params={{
                                readOnly: true, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "RlbM02", mode: "",
                                title: "Phân loại", bgstyle1: "flex md:items-end mb-1 w-full", bgstyle2: "w-1/6 max-[799px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-5/6 max-[799px]:w-3/4 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 text-black py-1 border-[#d6d6d6] border-b pl-1"
                            }} />
                        </div>
                        <div className="flex items-center mb-1 w-full">
                            <RowInput valueinput={AccessData.IsDBNULL(itemModal.LevelName)} List={null} type={0} params={{
                                readOnly: true, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "RlbM03", mode: "",
                                title: "Mức độ:", bgstyle1: "flex md:items-end mb-1 w-full", bgstyle2: "w-1/6 max-[799px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-5/6 max-[799px]:w-3/4 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 text-black py-1 border-[#d6d6d6] border-b pl-1"
                            }} />
                        </div>
                        <div className="flex items-center mb-1 w-full">
                            <RowInput valueinput={moment(itemModal.StartingDate).format('DD/MM/yyyy HH:mm:ss')} List={null} type={0} params={{
                                readOnly: true, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "RlbM04", mode: "",
                                title: "Bắt đầu:", bgstyle1: "flex md:items-end mb-1 w-full", bgstyle2: "w-1/6 max-[799px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-5/6 max-[799px]:w-3/4 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 text-black py-1 border-[#d6d6d6] border-b pl-1"
                            }} />
                        </div>
                        {status !== 100 ? (
                            <div className="flex items-center mb-1 w-full">
                                <RowInput valueinput={moment(itemModal.EndingDate).format('DD/MM/yyyy HH:mm:ss')} List={null} type={0} params={{
                                    readOnly: true, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "RlbM05", mode: "",
                                    title: "Kết thúc:", bgstyle1: "flex md:items-end mb-1 w-full", bgstyle2: "w-1/6 max-[799px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-5/6 max-[799px]:w-3/4 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 text-black py-1 border-[#d6d6d6] border-b pl-1"
                                }} />
                            </div>
                        ) : (<></>)}
                        {status === 100 ? (
                            <div className="flex items-center mb-1 w-full">
                                <RowInput valueinput={moment(itemModal.CompletedDate).format('DD/MM/yyyy HH:mm:ss')} List={null} type={0} params={{
                                    readOnly: true, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "RlbM06", mode: "",
                                    title: "Hoàn thành:", bgstyle1: "flex md:items-end mb-1 w-full", bgstyle2: "w-1/6 max-[799px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-5/6 max-[799px]:w-3/4 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 text-black py-1 border-[#d6d6d6] border-b pl-1"
                                }} />
                            </div>
                        ) : (<></>)}
                        <div className="flex items-center mb-1 w-full">
                            <RowInput valueinput={AccessData.IsDBNULL(itemModal.LeaderName)} List={null} type={0} params={{
                                readOnly: true, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "RlbM07", mode: "",
                                title: "Leader:", bgstyle1: "flex md:items-end mb-1 w-full", bgstyle2: "w-1/6 max-[799px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-5/6 max-[799px]:w-3/4 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 text-black py-1 border-[#d6d6d6] border-b pl-1"
                            }} />
                        </div>
                        <div className="flex items-center mb-1 w-full">
                            <RowInput valueinput={AccessData.IsDBNULL(itemModal.DepartmentName)} List={null} type={0} params={{
                                readOnly: true, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "RlbM08", mode: "",
                                title: "Phòng ban:", bgstyle1: "flex md:items-end mb-1 w-full", bgstyle2: "w-1/6 max-[799px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-5/6 max-[799px]:w-3/4 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 text-black py-1 border-[#d6d6d6] border-b pl-1"
                            }} />
                        </div>
                        <div className="flex items-center mb-1 w-full">
                            <RowInput valueinput={AccessData.IsDBNULL(itemModal.Description)} List={null} type={0} params={{
                                readOnly: true, allowClear: false, showSearch: true, type: 1, kind: "textarea", id: "RlbM09", mode: "",
                                title: "Nội dung:", bgstyle1: "flex md:items-end mb-1 w-full", bgstyle2: "w-1/6 max-[799px]:w-1/4 pl-2 self-center", titlestyle: "", bgstyle3: "w-5/6 max-[799px]:w-3/4 pl-1", inputstyle: "w-full mb-1 md:mb-0 pr-3 text-black py-1 border-[#d6d6d6] border-b pl-1"
                            }} />
                        </div>
                        {status === 404 || status === 104 || status === 105 ? (
                            <>
                                <div className="flex items-center mb-1 w-full">
                                    <RowInput valueinput={AccessData.IsDBNULL(itemModal.ReasonName)} List={null} type={0} params={{
                                        readOnly: true, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "RlbM10", mode: "",
                                        title: "Nguyên do:", bgstyle1: "flex md:items-end mb-1 w-full", bgstyle2: "w-1/6 max-[799px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-5/6 max-[799px]:w-3/4 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 text-black py-1 border-[#d6d6d6] border-b pl-1"
                                    }} />
                                </div>
                                <div className="flex items-center mb-1 w-full">
                                    <RowInput valueinput={AccessData.IsDBNULL(itemModal.ReasonDes)} List={null} type={0} params={{
                                        readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "textarea", id: "RlbM11", mode: "",
                                        title: "Diễn giải:", bgstyle1: "flex md:items-end mb-1 w-full", bgstyle2: "w-1/6 max-[799px]:w-1/4 pl-2 self-center", titlestyle: "", bgstyle3: "w-5/6 max-[799px]:w-3/4 pl-1", inputstyle: "w-full mb-1 md:mb-0 pr-3 text-black py-1 border-[#d6d6d6] border-b pl-1"
                                    }} />
                                </div>
                            </>
                        ) : (<></>)}
                    </div>
                    {/* <div className="footerModal">
                        <button className="text-[#0300bd] background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { CloseModal(); }}>
                            Ok
                        </button>
                    </div> */}
                </div>
            );
        } else if (typeModal === 11) {
            let status = parseInt(AccessData.IsDBNULL(itemModal.Status, 0));
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-sm font-bold text-wrap ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => { CloseModal(); }}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto pt-3 items-center justify-center max-w-[700px] md:w-screen flex-wrap px-1 pb-5">
                        <div className="flex items-center mb-1 w-full">
                            <RowInput valueinput={AccessData.IsDBNULL(itemModal.StatusName)} List={null} type={0} params={{
                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "RlbM012", mode: "",
                                title: "Trạng thái:", bgstyle1: "flex md:items-end mb-1 w-full", bgstyle2: "w-1/6 max-[799px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-5/6 max-[799px]:w-3/4 pl-1",
                                inputstyle: `text-center text-[13px] mb-1 md:mb-0 font-medium block px-2 py-1 w-auto rounded-sm ${status === 404 ? "BoxSt404" :
                                    (status === 100 ? "BoxSt100" : ((status === 2 ? "BoxSt2" : ((status === 3 ? "BoxSt3" :
                                        ((status === 4 ? "BoxSt4" : (status === 104 ? "BoxSt104" : (status === 105 ? "BoxSt105" : ("text-gray-600 bg-gray-200"))))))))))}`
                            }} />
                        </div>
                        <div className="flex items-center mb-1 w-full">
                            <RowInput valueinput={AccessData.IsDBNULL(itemModal.CategoryName)} List={null} type={0} params={{
                                readOnly: true, allowClear: false, showSearch: true, type: 1, kind: "textarea", id: "RlbM012", mode: "",
                                title: "Phân loại:", bgstyle1: "flex md:items-end mb-1 w-full", bgstyle2: "w-1/6 max-[799px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-5/6 max-[799px]:w-3/4 pl-1", inputstyle: "w-full mb-1 md:mb-0 pr-3 text-black py-1 border-[#d6d6d6] border-b pl-1"
                            }} />
                        </div>
                        <div className="flex items-center mb-1 w-full">
                            <RowInput valueinput={moment(itemModal.StartingDate).format('DD/MM/yyyy HH:mm:ss')} List={null} type={0} params={{
                                readOnly: true, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "RlbM04", mode: "",
                                title: "Bắt đầu:", bgstyle1: "flex md:items-end mb-1 w-full", bgstyle2: "w-1/6 max-[799px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-5/6 max-[799px]:w-3/4 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 text-black py-1 border-[#d6d6d6] border-b pl-1"
                            }} />
                        </div>
                        <div className="flex items-center mb-1 w-full">
                            <RowInput valueinput={moment(itemModal.EndingDate).format('DD/MM/yyyy HH:mm:ss')} List={null} type={0} params={{
                                readOnly: true, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "RlbM05", mode: "",
                                title: "Kết thúc:", bgstyle1: "flex md:items-end mb-1 w-full", bgstyle2: "w-1/6 max-[799px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-5/6 max-[799px]:w-3/4 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 text-black py-1 border-[#d6d6d6] border-b pl-1"
                            }} />
                        </div>
                        <div className="flex items-center mb-1 w-full">
                            <RowInput valueinput={AccessData.IsDBNULL(itemModal.Description)} List={null} type={0} params={{
                                readOnly: true, allowClear: false, showSearch: true, type: 1, kind: "textarea", id: "RlbM09", mode: "",
                                title: "Địa điểm:", bgstyle1: "flex md:items-end mb-1 w-full", bgstyle2: "w-1/6 max-[799px]:w-1/4 pl-2 self-center", titlestyle: "", bgstyle3: "w-5/6 max-[799px]:w-3/4 pl-1", inputstyle: "w-full mb-1 md:mb-0 pr-3 text-black py-1 border-[#d6d6d6] border-b pl-1"
                            }} />
                        </div>
                    </div>
                    {/* <div className="footerModal">
                        <button className="text-[#0300bd] background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { CloseModal(); }}>
                            Ok
                        </button>
                    </div> */}
                </div>
            );
        } else if (typeModal === 100) {
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => { CloseModal(); nagative("/"); }}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentModal}
                        </p>
                    </div>
                    <div className="footerModal">
                        <button className="text-[#0300bd] background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { CloseModal(); nagative("/"); }}>
                            Ok
                        </button>
                    </div>
                </div>
            );
        } else if (typeModal === 404) {//Logout
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => { CloseModal(); nagative("/"); }}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentModal}
                        </p>
                    </div>
                    <div className="footerModal">
                        <button className="text-[#0013ba] background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { CloseModal(); nagative("/"); }}>
                            Ok
                        </button>
                    </div>
                </div>
            );
        }
    }

    //const [countNotification, setCountNotification] = useState(0);
    const [ListNotification, setListNotification] = useState([]);
    const HandlerNotification = (type, result) => {
        if (type === 0) {
            setListNotification([]);
            if (parseInt(result.length) > 0 || result) {
                setListNotification(result);
                //console.log("parseInt(result.length)",parseInt(result.length));
            }
        }
    }
    const GetListNotification = async () => {
        setListNotification([]);
        let EmpLG = AccessData.IsDBNULL(Employee, "");
        let uidLG = AccessData.IsDBNULL(userID, "");
        if (EmpLG !== "" && uidLG !== "") {
            // let strSQL = " SELECT a.[RowID] RowID,l.[RowID] [lRowID],a.[ProjectNo] ProjectNo,a.[CategoryCode] CategoryCode,a.[No] No,a.[Name] Name,a.[Level] Level,a.[StartingDate] StartingDate,a.[EndingDate] EndingDate,a.Description,p.[Name] [ProjectName],a.[ReasonCode],a.[ReasonDes],r.[Description] ReasonName, ";
            // strSQL += " a.[CompletedDate] CompletedDate,a.[EmployeeNo] LeaderNo,e.[Name] LeaderName,a.[Department] Department,g.[Name] DepartmentName,a.[SourceCode] SourceCode,a.[ResponsibilityCenter] ResponsibilityCenter,a.[PostingDate] PostingDate, ";
            // strSQL += " a.[Status] Status,a.[LastDateModified] LastDateModified,a.[LastUserModified] LastUserModified,a.[LoginID] LoginID,c.[Description] CategoryName,d.[Description] LevelName,s.[Description] StatusName ";
            // strSQL += " FROM [WorkingLine] l WITH(NOLOCK) LEFT JOIN [WorkingHeader] a WITH(NOLOCK) ON a.[No]=l.[DocumentNo] LEFT JOIN [Employee] e WITH(NOLOCK) ON a.[EmployeeNo]=e.[No_] LEFT JOIN [WorkBaseCategory] c WITH(NOLOCK) ON a.[CategoryCode]=c.[Code] ";
            // strSQL += " LEFT JOIN [DataIntLookup] d WITH(NOLOCK) ON a.[Level]=d.[Code] AND d.[Type]=2 AND d.[YourReference] = 'workbase' ";
            // strSQL += " LEFT JOIN [DataIntLookup] s WITH(NOLOCK) ON a.[Status]=s.[Code] AND s.[Type]=0 AND s.[YourReference] = 'workbase' ";
            // strSQL += " LEFT JOIN [Department] g WITH(NOLOCK) ON a.[Department]=g.[Code] LEFT JOIN [Project] p WITH(NOLOCK) ON a.[ProjectNo]=p.[No_] ";
            // strSQL += " LEFT JOIN [Reason Code] r WITH(NOLOCK) ON a.[ReasonCode]=r.[Code] ";
            // strSQL += " WHERE l.[EmployeeNo]=N'"+EmpLG+"' AND l.[Notification] > 0";
            // strSQL += " ORDER BY a.[EndingDate],a.[No],a.[RowID]";
            let strSQL = "EXECUTE [dbo].[GetNotificationSystem] ";
            strSQL += "N'" + EmpLG + "'";
            strSQL += ",N'" + uidLG + "'";

            let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
            if (h) {
                let list = h.value[0];
                if (list) {
                    setListNotification(list);
                }
            }
        }
    }

    useEffect(() => {
        (async () => {
            await GetListNotification();
        })();

        //Code dùng để tắt/bật Scroll trang dưới modal hoặc menu
        // const html = document.getElementById("html_root");
        // const observer = new MutationObserver(() => {
        //     const anyModal = document.querySelector(".modal");
        //     const anyULMenu = document.querySelector(".ulmenu");
        //     if (anyModal || anyULMenu) {
        //         html?.classList.add("overflow-y-hidden"); // ẩn scroll khi có modal
        //     } else {
        //         html?.classList.remove("overflow-y-hidden"); // bật scroll lại khi không có modal
        //     }
        // });

        
        // observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
        // return () => observer.disconnect();
        //End Code dùng để tắt/bật Scroll trang dưới modal hoặc menu
    }, []);
    return (
        <section className='h-full w-full md:bg-top bg-center'>
            <Navbar {...props} data={params} handler={HandlerMenu} ListNoti={ListNotification} type={0} />
            {/* <SessionTimeout {...props} HandlerNotification={HandlerNotification} handler={HandlerMenu} data={params}>
                <Outlet />
            </SessionTimeout> */}
            {/* <KeyEventDead HandlerKeyboardEvent={HandlerKeyboardEvent} data={params}>
                <Outlet />
            </KeyEventDead> */}
            <>
                {TabAct === '[SystemMenu]' ? (<SystemMenu data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[UserSetup]' ? (<UserSetup data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SourceCode]' ? (<SourceCode data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ResponsibilityCenter]' ? (<ResponsibilityCenter data={params} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[Location]' ? (<Location data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[DataIntLookup]' ? (<DataIntLookup data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {/* {TabAct === '[WHReceiptment]' ? (<WHReceiptment data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[WHShipment]' ? (<WHShipment data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[WHReceiptmentPosted]' ? (<WHReceiptmentPosted data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[WHShipmentPosted]' ? (<WHShipmentPosted data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)} */}
                {TabAct === '[Project]' ? (<Project data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[Vendor]' ? (<Vendor data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[BHItem]' ? (<BHItem data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[Employee]' ? (<EmployeeUI data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[BankAccount]' ? (<BankAccount data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalesBarcodeHeaderRetailRun]' ? (<SalesBarcodeHeaderRetailRun data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[BHCustomerPriceGroup]' ? (<BHCustomerPriceGroup data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalesPriceShop]' ? (<SalesPriceShop data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[BHCustomer]' ? (<BHCustomer data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[OverDuePeriod]' ? (<OverDuePeriod data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[FinancialBalanceSheet]' ? (<FinancialBalanceSheet data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[FinancialIncomeStatement]' ? (<FinancialIncomeStatement data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {/* {TabAct === '[Building]' ? (<Building data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)} */}
                {TabAct === '[DHGCRMCampaignShop]' ? (<DHGCRMCampaignShop data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[CompanyInformation]' ? (<CompanyInformation data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[DimensionValue]' ? (<DimensionValue data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[Department]' ? (<Department data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[BankAccountPostingGroup]' ? (<BankAccountPostingGroup data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[VendorPostingGroup]' ? (<VendorPostingGroup data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[HistoryCostItemReceipt]' ? (<HistoryCostItemReceipt data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SettingParaforTransfer]' ? (<SettingParaforTransfer data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalaryStandardCostWorksheet]' ? (<SalaryStandardCostWorksheet data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[FinancialCashflow]' ? (<FinancialCashflow data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[Dimension]' ? (<Dimension data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[PurchaseBlanketOrderHeader]' ? (<PurchaseBlanketOrderHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[DocumentType]' ? (<DocumentType data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[DIOSUserSetup]' ? (<DIOSUserSetup data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[DMeetingType]' ? (<DMeetingType data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[Organization]' ? (<Organization data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[DepartmentStructure]' ? (<DepartmentStructure data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[DMeetingDepartment]' ? (<DMeetingDepartment data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[DMeeting]' ? (<DMeeting data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[DMeetingVote]' ? (<DMeetingVote data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ProcessGroup]' ? (<ProcessGroup data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[DMeeting2]' ? (<DMeeting2 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ProcessStepType]' ? (<ProcessStepType data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[eOfficeReport]' ? (<Report data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[DIOSJobTitle]' ? (<DIOSJobTitle data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[RequirementDocumentQDQC]' ? (<RequirementDocumentQDQC data={params} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ProcessGroup]' ? (<ProcessGroup data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ProcessStepType]' ? (<ProcessStepType data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[RequirementType]' ? (<RequirementType data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[RequirementDocumentBKTT]' ? (<RequirementDocumentBKTT data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ShipmentRequirementLineDepartment]' ? (<ShipmentRequirementLineDepartment data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}


                {/* {TabAct === '[BuildingInfoCode]' ? (<BuildingInfoCode data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[BuildingFloorType]' ? (<BuildingFloorType data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)} */}
                {TabAct === '[ProjectView]' ? (<ProjectView data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[WorkLevel]' ? (<WorkLevel data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ReasonCode]' ? (<ReasonCode data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[WorkPosition]' ? (<WorkPosition data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[WorkBaseCategory]' ? (<WorkBaseCategory data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[WorkingHeader]' ? (<WorkingHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[WB1001]' ? (<WB1001 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[WB1002]' ? (<WB1002 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[WB1003]' ? (<WB1003 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}

                {TabAct === '[DB1101]' ? (<DB1101 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[DB1102]' ? (<DB1102 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[EM1001]' ? (<EM1001 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[EM1002]' ? (<EM1002 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[EM1003]' ? (<EM1003 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[EM1004]' ? (<EM1004 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[DE1001]' ? (<DE1001 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[DE1002]' ? (<DE1002 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[DE1003]' ? (<DE1003 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[CTTN]' ? (<CTTN data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}


                {TabAct === '[NoSeriesSetup]' ? (<NoSeriesSetup data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}

                {/* FM */}
                {TabAct === '[GLAccount]' ? (<GLAccount data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalesReceiptHeader]' ? (<SalesReceiptHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalesReceiptBankHeader]' ? (<SalesReceiptBankHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[PurchasePaymentHeader]' ? (<PurchasePaymentHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[AccountingPeriod]' ? (<AccountingPeriod data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[PurchasePaymentBankHeader]' ? (<PurchasePaymentBankHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[TRDGenJournalHeader]' ? (<TRDGenJournalHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[TRDGenJournalHeaderPosted]' ? (<TRDGenJournalHeaderPosted data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalesReceiptHeaderPosted]' ? (<SalesReceiptHeaderPosted data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[PurchasePaymentHeaderPosted]' ? (<PurchasePaymentHeaderPosted data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[DeterminingthebusresultsLine]' ? (<DeterminingthebusresultsLine data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ItemAllocationJournal]' ? (<ItemAllocationJournal data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ItemAllocationJournalPosted]' ? (<ItemAllocationJournalPosted data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SuggestedPaymentHeader]' ? (<SuggestedPaymentHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SuggestedPaymentHeaderLeader]' ? (<SuggestedPaymentHeaderLeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SuggestedPaymentHeaderAccounting]' ? (<SuggestedPaymentHeaderAccounting data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SuggestedPaymentHeaderDirector]' ? (<SuggestedPaymentHeaderDirector data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SuggestedPaymentHeaderCompleted]' ? (<SuggestedPaymentHeaderCompleted data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[FM3001]' ? (<FM3001 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[FM2001]' ? (<FM2001 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[FM0900]' ? (<FM0900 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[FM0906]' ? (<FM0906 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[FM0907]' ? (<FM0907 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[FM0908]' ? (<FM0908 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[FM0011]' ? (<FM0011 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[DB0111]' ? (<DB0111 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                


                {/* SM */}
                {TabAct === '[SalesQuoteHeader001]' ? (<SalesQuoteHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalesOrderHeader001]' ? (<SalesOrderHeader001 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalesOrderHeader002]' ? (<SalesOrderHeader002 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalesReturnOderHeader001]' ? (<SalesReturnOderHeader001 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalesCreditMemoHeader]' ? (<SalesCreditMemoHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalesOrder2Invoice001]' ? (<SalesOrder2Invoice001 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalesHeader]' ? (<SalesHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalesBlanketOrder001]' ? (<SalesBlanketOrder001 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalesOrder4Shipping001]' ? (<SalesOrder4Shipping001 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[CRMCampaign]' ? (<CRMCampaign data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalesOrderHeaderRegister]' ? (<SalesOrderHeaderRegister data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalesOrderHeaderPosted]' ? (<SalesOrderHeaderPosted data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalesDeleteHeader]' ? (<SalesDeleteHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalesInvoiceHeader]' ? (<SalesInvoiceHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalesReturnOrder4Receipt]' ? (<SalesReturnOrder4Receipt data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalesReturnOrder4Invoice]' ? (<SalesReturnOrder4Invoice data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalesCreditMemoHeaderPosted]' ? (<SalesCreditMemoHeaderPosted data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[CustomerRequireUpdate]' ? (<CustomerRequireUpdate data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[CustomerRequireCreateNew]' ? (<CustomerRequireCreateNew data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[GifGroup]' ? (<GifGroup data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[MobileSalesOrderHeader]' ? (<MobileSalesOrderHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[MobileSalesOrderHeaderRegister]' ? (<MobileSalesOrderHeaderRegister data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[MobileMasterKPIsHeader]' ? (<MobileMasterKPIsHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[MobileKPIsHeader]' ? (<MobileKPIsHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalespersonKPIs]' ? (<SalespersonKPIs data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}    
                {TabAct === '[MasterCoveragePlan]' ? (<MasterCoveragePlan data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}    



                {/* MFG */}
                {TabAct === '[WorkCenter]' ? (<WorkCenter data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[StandardTask]' ? (<StandardTask data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[WorkOrderHeader]' ? (<WorkOrderHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[PlanningWOHeader]' ? (<PlanningWOHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SuggestedProductionPlanHeader]' ? (<SuggestedProductionPlanHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ProductionBOMHeader]' ? (<ProductionBOMHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ProductionOrderHeader]' ? (<ProductionOrderHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ProductionOrderHeaderTransfered]' ? (<ProductionOrderHeaderTransfered data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ProductionOrderHeaderFinished]' ? (<ProductionOrderHeaderFinished data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}



                {/* IV */}
                {TabAct === '[InventoryClasses]' ? (<InventoryClasses data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ItemGroup3]' ? (<ItemGroup3 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ItemGroup4]' ? (<ItemGroup4 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ItemCategory]' ? (<ItemCategory data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ItemGroup]' ? (<ItemGroup data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ItemGroupPolicy]' ? (<ItemGroupPolicy data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[PharmacyType]' ? (<PharmacyType data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SpecialControlGroup]' ? (<SpecialControlGroup data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ItemJournalBatch]' ? (<ItemJournalBatch data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[MFGItemTransferJournalHeader]' ? (<MFGItemTransferJournalHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[SalesReturnOrder4Shipping001]' ? (<SalesReturnOrder4Shipping001 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[MFGItemFinishedJournalHeader]' ? (<MFGItemFinishedJournalHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[MFGItemTransferJournalHeaderPosted]' ? (<MFGItemTransferJournalHeaderPosted data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[MFGItemFinishedJournalHeaderPosted]' ? (<MFGItemFinishedJournalHeaderPosted data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[WHShipmentHeader]' ? (<WHShipmentHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[WHShipmentHeaderPosted]' ? (<WHShipmentHeaderPosted data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[WHReceiptmentHeader]' ? (<WHReceiptmentHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[WHReceiptmentHeaderPosted]' ? (<WHReceiptmentHeaderPosted data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ItemPositiveAdjustmentHeader]' ? (<ItemPositiveAdjustmentHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ItemNegativeAdjustmentHeader]' ? (<ItemNegativeAdjustmentHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ItemPositiveAdjustmentHeaderPosted]' ? (<ItemPositiveAdjustmentHeaderPosted data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ItemNegativeAdjustmentHeaderPosted]' ? (<ItemNegativeAdjustmentHeaderPosted data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[TransferPlanningHeader]' ? (<TransferPlanningHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[TransferPlanningHeaderCompleted]' ? (<TransferPlanningHeaderCompleted data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[TransferOrderHeader]' ? (<TransferOrderHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[TransferDeleteHeader]' ? (<TransferDeleteHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[TransferOrderHeader4Ship]' ? (<TransferOrderHeader4Ship data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[TransferOrderHeader4Receipt]' ? (<TransferOrderHeader4Receipt data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[TransferOrderHeaderRequirePosted]' ? (<TransferOrderHeaderRequirePosted data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[ItemLotNumber]' ? (<ItemLotNumber data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[WHShipmentHeader9]' ? (<WHShipmentHeader9 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[WHShipmentHeader9Posted]' ? (<WHShipmentHeader9Posted data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[WHReceiptmentHeader10]' ? (<WHReceiptmentHeader10 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[WHReceiptmentHeader10Posted]' ? (<WHReceiptmentHeader10Posted data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[IV1113]' ? (<IV1113 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                


                {/* PM */}
                {TabAct === '[PurchaseReturnOrderHeader]' ? (<PurchaseReturnOrderHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[PurchaseOrderHeaderPosted]' ? (<PurchaseOrderHeaderPosted data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[PurchaseReturnOrderPosted]' ? (<PurchaseReturnOrderPosted data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[PurchaseOrderHeader001]' ? (<PurchaseOrderHeader001 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[PurchaseCreditMemo]' ? (<PurchaseCreditMemo data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[PurchaseReturnOrder4Invoice]' ? (<PurchaseReturnOrder4Invoice data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[PurchaseOrderHeader003]' ? (<PurchaseOrderHeader003 data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[PurchaseHeader]' ? (<PurchaseHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[PurchaseOrder4Invoice]' ? (<PurchaseOrder4Invoice data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[PurchaseInvoiceHeader]' ? (<PurchaseInvoiceHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[PurchaseOrder4Receive]' ? (<PurchaseOrder4Receive data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[PurchaseDeleteHeader]' ? (<PurchaseDeleteHeader data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[PurchaseReturnOrder4Ship]' ? (<PurchaseReturnOrder4Ship data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                {TabAct === '[PurchaseCreditMemoHeaderPosted]' ? (<PurchaseCreditMemoHeaderPosted data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}
                
                {/* HR */}
                                
                {TabAct === '[HRPosition]' ? (<HRPosition data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)}


                {/* {TabAct === '[RequirementDocumentQDQC]' ? (<RequirementDocumentQDQC data={params} handler={HandlerMenu} scrname={ScreenName} codemenu={ScreenCode} />) : (null)} */}
                {TabAct === '[ResetPassword]' ? (
                    <>
                        <div className="modal">
                            <div className="modaldiv2">
                                {ReturnFromChangePW()}
                            </div>
                        </div>
                        <div className="opacity-60 fixed inset-0 z-40 bg-black"></div>
                    </>
                ) : (null)}
            </>
            {showModal === true ? (
                <>
                    <div className="modal">
                        <div className="modaldiv2">
                            {ReturnModal()}
                        </div>
                    </div>
                    <div className="opacity-20 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)}
        </section>
    );
}

