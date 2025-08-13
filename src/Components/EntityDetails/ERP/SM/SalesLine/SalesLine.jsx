import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Pagination from "../../../../Views/Pagination/Pagination";
import AccessData from "../../../../../AccessData/AccessData";
import InputSearchList from "../../../../Views/RowInput/InputSearchList";
import { Input, Label, Loading, SelectList } from "../../../../Common";
import { debounce } from 'lodash';
import moment from "moment";
import { TableAutomatic } from "../../../../Common/TableAutomatic";
import RowInput from "../../../../Views/RowInput/RowInput";
import { InputContainer } from "../../../../Container";
import { GrClose } from "react-icons/gr";
import {
  strSQLNo,
  strSQLUnitofMeasure,
  strSQLDocumentType,
  strSQLVATBusPostingGroup,
  strSQLVATProdPostingGroup,
} from "../../../../../SQLQueries/ERP/SM/SalesOrderLine001Queries";
import { RiEdit2Line } from "react-icons/ri";
import Button from "../../../../Views/Button/Button";
function SalesLine({ PageRecord, docNo, MenuRoles, parentRow,data }) {
  const { id, pw } = useLocation().state.params.tb[0];
  //const [textSearch, setTextSearch] = useState("");
  const [Page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [listDef, setListDef] = useState([]);
  const [listDefFilter, setListDefFilter] = useState([]);
  const [frRecord, setFrRecord] = useState(0);
  const [toRecord, setToRecord] = useState(0);
  const [ListRecord, setListRecord] = useState(0);
  const [itemSelect, setItemSelect] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [typeModal, setTypeModal] = useState('');
  const [typeWModal, setTypeWModal] = useState('');
  const [titleModal, setTitleModal] = useState('');
  const [contentModal, setContentModal] = useState('');
  const OpenModal = async (type, title, content, typeW, item) => {
    setShowModal(true);
    setTypeModal(type);
    setTitleModal(title);
    setContentModal(content);
    setTypeWModal(typeW.toLowerCase());
    if (type === 2) {
      setSalesLine(item);
      await GetListItem2();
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
              <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 px-2 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap">
                <RowInput valueinput={SalesLine.No} List={ListItem} type={0} params={{
                  type: 2, kind: 'selectwitem', id: 'RowI2', mode: '', showSearch: true, readOnly: true,
                  title: 'Mã', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                  titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                }} HandlerChange={HandlerRowInputChange} />
                <InputContainer>
                  <div className="w-1/4 max-[599px]:w-full">
                    <Label name="ĐVT:" required />
                  </div>
                  <div className="w-3/4 max-[599px]:w-full">
                    <SelectList
                      defaultValue={SalesLine.UnitofMeasure}
                      name="UnitofMeasure"
                      onChange={handleSelect}
                      loading={setLoading}
                      id={id}
                      pw={pw}
                      value={SalesLine.UnitofMeasure}
                      strSQL={strSQLUnitofMeasure(SalesLine.No)}
                      trigger={SalesLine.No}
                      disabled
                    />
                  </div>
                </InputContainer>
                <InputContainer>
                  <div className="w-1/4 max-[599px]:w-full">
                    <Label name="Số lượng:" required />
                  </div>
                  <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                    <Input
                      id="Quantity"
                      name="Quantity"
                      value={SalesLine.Quantity}
                      onChange={handleChange}
                      type="number"
                      className="font-bold"
                      toFixed={2}
                      readOnly
                    />
                  </div>
                </InputContainer>
                <InputContainer>
                  <div className="w-1/4 max-[599px]:w-full">
                    <Label name="Tổng thanh toán:" />
                  </div>
                  <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                    <Input
                      id="AmountIncludingVAT"
                      name="AmountIncludingVAT"
                      value={SalesLine.AmountIncludingVAT}
                      onChange={handleChange}
                      type="number"
                      highlight
                      className="font-bold"
                      readOnly
                    />
                  </div>
                </InputContainer>
                <InputContainer>
                  <div className="w-1/4 max-[599px]:w-full">
                    <Label name="Giá bán:" required={SalesLine.DocumentType === 0 ? true : false} />
                  </div>
                  <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                    <Input
                      id="UnitPrice"
                      name="UnitPrice"
                      value={SalesLine.UnitPrice}
                      onChange={handleChange}
                      type="number"
                      readOnly
                    />
                  </div>
                </InputContainer>
                <InputContainer>
                  <div className="w-1/4 max-[599px]:w-full">
                    <Label name="Loại bán:" />
                  </div>
                  <div className="w-3/4 max-[599px]:w-full">
                    <SelectList
                      defaultValue={SalesLine.DocumentType}
                      name="DocumentType"
                      onChange={handleSelect}
                      loading={setLoading}
                      id={id}
                      pw={pw}
                      value={SalesLine.DocumentType}
                      strSQL={strSQLDocumentType}
                      disabled
                    />
                  </div>
                </InputContainer>
                <InputContainer>
                  <div className="w-1/4 max-[599px]:w-full">
                    <Label name="Số tiền:" />
                  </div>
                  <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                    <Input
                      id="Amount"
                      name="Amount"
                      value={SalesLine.Amount}
                      type="number"
                      onChange={handleChange}
                      readOnly
                    />
                  </div>
                </InputContainer>
                <InputContainer>
                  <div className="w-1/4 max-[599px]:w-full">
                    <Label name="Chiết khấu (%):" />
                  </div>
                  <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                    <Input
                      id="LineDiscountPer"
                      name="LineDiscountPer"
                      value={SalesLine.LineDiscountPer}
                      type="number"
                      onChange={handleChange}
                      readOnly
                    />
                  </div>
                </InputContainer>
                <InputContainer>
                  <div className="w-1/4 max-[599px]:w-full">
                    <Label name="Số tiền chiết khấu:" />
                  </div>
                  <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                    <Input
                      id="LineDiscountAmount"
                      name="LineDiscountAmount"
                      value={SalesLine.LineDiscountAmount}
                      type="number"
                      onChange={handleChange}
                      readOnly
                    />
                  </div>
                </InputContainer>
                <InputContainer>
                  <div className="w-1/4 max-[599px]:w-full">
                    <Label name="Số tiền tính VAT:" />
                  </div>
                  <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                    <Input
                      id="VATBaseAmount"
                      name="VATBaseAmount"
                      value={SalesLine.VATBaseAmount}
                      onChange={handleChange}
                      type="number"
                      readOnly
                    />
                  </div>
                </InputContainer>
                <InputContainer>
                  <div className="w-1/4 max-[599px]:w-full">
                    <Label name="Số tiền VAT:" />
                  </div>
                  <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                    <Input
                      id="VATAmount"
                      name="VATAmount"
                      value={SalesLine.VATAmount}
                      onChange={handleChange}
                      type="number"
                      readOnly
                    />
                  </div>
                </InputContainer>
                <InputContainer>
                  <div className="w-1/4 max-[599px]:w-full">
                    <Label name="VAT %:" />
                  </div>
                  <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                    <Input
                      id="VATPer"
                      name="VATPer"
                      value={SalesLine.VATPer}
                      onChange={handleChange}
                      type="number"
                      readOnly
                    />
                  </div>
                </InputContainer>
                <InputContainer>
                  <div className="w-1/4 max-[599px]:w-full">
                    <Label name="Nhóm VAT:" required />
                  </div>
                  <div className="w-3/4 max-[599px]:w-full">
                    <SelectList
                      defaultValue={SalesLine.VATBusPostingGroup}
                      name="VATBusPostingGroup"
                      onChange={handleSelect}
                      loading={setLoading}
                      id={id}
                      pw={pw}
                      value={SalesLine.VATBusPostingGroup}
                      strSQL={strSQLVATBusPostingGroup}
                    />
                  </div>
                </InputContainer>
                <InputContainer>
                  <div className="w-1/4 max-[599px]:w-full">
                    <Label name="Loại VAT:" required />
                  </div>
                  <div className="w-3/4 max-[599px]:w-full">
                    <SelectList
                      defaultValue={SalesLine.VATProdPostingGroup}
                      name="VATProdPostingGroup"
                      onChange={handleSelect}
                      loading={setLoading}
                      id={id}
                      pw={pw}
                      value={SalesLine.VATProdPostingGroup}
                      strSQL={strSQLVATProdPostingGroup}
                    />
                  </div>
                </InputContainer>
              </div>
                  <div className="footerModal">
                      {SalesLine && parseInt(SalesLine.RowID) > 0 &&  typeModal === 2 ? (
                          <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                              type="button" onClick={debounce(() => { handleUpdate(); }, 500)}>
                              Cập nhật
                          </button>
                      ) : (null)}                           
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
  const OpenNotic = (type, title, content, typeW, item) => {
      setShowNotic(true);
      setTypeNotic(type);
      setTitleNotic(title);
      setContentNotic(content);
      setTypeWNotic(typeW.toLowerCase());
  }
  const CloseNotic = () => {
      setShowNotic(false);
      setTypeNotic(0);
      setTitleNotic('');
      setContentNotic('');
      setTypeWNotic('');
  }
  const ReturnNotic = () => {
      if (typeNotic === 0) {
          return (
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
  const initSalesLine = {
    DocumentType: 0,
    DocumentNo: parentRow.No,
    LineNo: 0,
    No: '', //lk
    PurchasingCode: "",
    UnitofMeasure: '', //lk
    Quantity: 0,
    AmountIncludingVAT: 0,
    ItemName: '',
    QuantityBase: 0,
    UnitPrice: 0,
    UnitPriceLCY: 0,
    UnitCost: 0,
    UnitCostLCY: 0,
    ServiceOrderNo: '',
    Description2: '',
    LotNo: '', //lk
    ExpirationDate: moment(new Date()).format("YYYY-MM-DD"),
    TransactionType: '',
    Amount: 0,
    AmountLCY: 0,
    LineDiscountPer: 0,
    LineDiscountAmount: 0,
    VATBusPostingGroup: '', //lk 
    VATProdPostingGroup: '', //lk
    VATBaseAmount: 0,
    VATAmount: 0,
    VATPer: 0,
    WorkTypeCode: '',
    Description3: '',
    QuantityShipped: 0,
    ShipmentDate: moment(new Date()).format("yyyy-MM-DD"),
    LocationCode: '',
    QtyperUnitofMeasure: 1,
    QtytoShip: 0,
    Status: 0 //lk
  }
  
  const [SalesLine, setSalesLine] = useState(initSalesLine);
  const ResetValueColumn = async () => {
    setSalesLine(initSalesLine);
    setItemSelect([]);
  };
  const [ListItem, setListItem] = useState([]);
  const GetListItem2 = async () => {
    setLoading(true);
    let strSQL = strSQLNo(" AND c.[No_]=N'" + AccessData.IsDBNULL(parentRow.SelltoCustomerNo, "") + "' ");
    let h = await AccessData.GetDataTable(id, pw, strSQL);
    if (h) {
      let list = h.value[0];
      if (list) {
        let newdt2 = list.map((item) => ({
          label: item.Code + " " + item.Description,
          value: item.Code,
          item: item
        }));
        setListItem(newdt2);
      }
    }
    setLoading(false);
  }
  const ClickRow = (item) => {
    if (itemSelect === item) {
      setItemSelect([]);
    } else {
      setItemSelect(item);
    }
  };

  const GetListDef = async (p, docNo) => {
    setLoading(true);
      let strSQL = `SELECT
        a.[No_] No,
        i.[Name] ItemName,
        a.[Amount Including VAT] AmountIncludingVAT,
        a.[Quantity] Quantity,
        u.[Description] UOMName,
        a.[Quantity (Base)] QuantityBase,
        a.[Unit Price] UnitPrice,
        a.[Document Type] DocumentType,
        a.[Amount] Amount,
        a.[Line Discount %] LineDiscountPer,
        a.[Line Discount Amount] LineDiscountAmount,
        a.[VAT Base Amount] VATBaseAmount,
        a.[VAT %] VATPer,
        a.[VAT Amount] VATAmount,
        a.[VAT Bus_ Posting Group] VATBusPostingGroup,
        a.[VAT Prod_ Posting Group] VATProdPostingGroup,
        a.[Service Order No_] ServiceOrderNo,
        a.[Lot No_] LotNo,
        a.[Expiration Date] ExpirationDate,
        v.[Name] VendorName,
        a.[Purchasing Code] PurchasingCode,
        a.[Work Type Code] WorkTypeCode,
        a.[Description 3] Description3,
        a.[Qty_ to Ship] QtytoShip,
        a.[Quantity Shipped] QuantityShipped,
        a.[Location Code] LocationCode,
        a.[Status],
        a.[RowID] RowID,
        a.[Document No_] DocumentNo,
        a.[Line No_] [LineNo]
        ,a.[Description 2] Description2
        ,a.[Unit of Measure] UnitofMeasure
        ,a.[Unit Cost (LCY)] UnitCostLCY
        ,a.[Transaction Type] TransactionType
        ,a.[Unit Cost] UnitCost
        ,a.[Qty_ per Unit of Measure] QtyperUnitofMeasure   
        ,a.[Unit Price (LCY)] UnitPriceLCY
        ,c.[Description] AS [cDocumentType]
        , d.[Description] AS [dStatus]
        ,a.[Qty_ to Invoice] QtytoInvoice  
        ,a.[Quantity Invoiced] QuantityInvoiced    
        ,a.[Service Item No_] ServiceItemNo
        --,a.[Responsibility Center] ResponsibilityCenter
        --,a.[Sell-to Customer No_] SelltoCustomerNo
        --,a.[Type] Type
        --,a.[Posting Group] PostingGroup
        --,a.[Shipment Date] ShipmentDate
        --,a.[Description] Description
        --,a.[Outstanding Quantity] OutstandingQuantity
        --,a.[Allow Invoice Disc_] AllowInvoiceDisc
        --,a.[Gross Weight] GrossWeight
        --,a.[Net Weight] NetWeight
        --,a.[Units per Parcel] UnitsperParcel
        --,a.[Unit Volume] UnitVolume
        --,a.[Appl_-to Item Entry] AppltoItemEntry
        --,a.[Customer Price Group] CustomerPriceGroup
        --,a.[Job No_] JobNo
        --,a.[Appl_-to Job Entry] AppltoJobEntry
        --,a.[Phase Code] PhaseCode
        --,a.[Task Code] TaskCode
        --,a.[Step Code] StepCode
        --,a.[Job Applies-to ID] JobAppliestoID
        --,a.[Apply and Close (Job)] ApplyandCloseJob
        --,a.[Outstanding Amount] OutstandingAmount
        --,a.[Qty_ Shipped Not Invoiced] QtyShippedNotInvoiced
        --,a.[Shipped Not Invoiced] ShippedNotInvoiced
        --,a.[Shipment No_] ShipmentNo
        --,a.[Shipment Line No_] ShipmentLineNo
        --,a.[Profit %] ProfitPer
        --,a.[Bill-to Customer No_] BilltoCustomerNo
        --,a.[Inv_ Discount Amount] InvDiscountAmount
        --,a.[Purchase Order No_] PurchaseOrderNo
        --,a.[Purch_ Order Line No_] PurchOrderLineNo
        --,a.[Drop Shipment] DropShipment
        --,a.[Gen_ Bus_ Posting Group] GenBusPostingGroup
        --,a.[Gen_ Prod_ Posting Group] GenProdPostingGroup
        --,a.[VAT Calculation Type] VATCalculationType
        --,a.[Transport Method] TransportMethod
        --,a.[Attached to Line No_] AttachedtoLineNo
        --,a.[Exit Point] ExitPoint
        --,a.[Area] Area
        --,a.[Transaction Specification] TransactionSpecification
        --,a.[Tax Area Code] TaxAreaCode
        --,a.[Tax Liable] TaxLiable
        --,a.[Tax Group Code] TaxGroupCode
        --,a.[Currency Code] CurrencyCode
        --,a.[Outstanding Amount (LCY)] OutstandingAmountLCY
        --,a.[Shipped Not Invoiced (LCY)] ShippedNotInvoicedLCY
        --,a.[Reserve] Reserve
        --,a.[Blanket Order No_] BlanketOrderNo
        --,a.[Blanket Order Line No_] BlanketOrderLineNo
        --,a.[Line Amount] LineAmount
        --,a.[Inv_ Disc_ Amount to Invoice] InvDiscAmounttoInvoice
        --,a.[VAT Identifier] VATIdentifier
        --,a.[IC Partner Ref_ Type] ICPartnerRefType
        --,a.[IC Partner Reference] ICPartnerReference
        --,a.[Variant Code] VariantCode
        --,a.[Amount (LCY)] AmountLCY
        --,a.[Quantity 1] Quantity1
        --,a.[Quantity 2] Quantity2
        --,a.[Quantity 3] Quantity3 
        --,a.[Planned] Planned
        --,a.[Unit of Measure Code] UnitofMeasureCode
        --,a.[Outstanding Qty_ (Base)] OutstandingQtyBase
        --,a.[Qty_ to Invoice (Base)] QtytoInvoiceBase
        --,a.[Qty_ to Ship (Base)] QtytoShipBase
        --,a.[Qty_ Shipped Not Invd_ (Base)] QtyShippedNotInvdBase
        --,a.[Qty_ Shipped (Base)] QtyShippedBase
        --,a.[Qty_ Invoiced (Base)] QtyInvoicedBase
        --,a.[FA Posting Date] FAPostingDate
        --,a.[Depreciation Book Code] DepreciationBookCode
        --,a.[Depr_ until FA Posting Date] DepruntilFAPostingDate
        --,a.[Duplicate in Depreciation Book] DuplicateinDepreciationBook
        --,a.[Use Duplication List] UseDuplicationList
        --,a.[Out-of-Stock Substitution] OutofStockSubstitution
        --,a.[Originally Ordered No_] OriginallyOrderedNo
        --,a.[Originally Ordered Var_ Code] OriginallyOrderedVarCode
        --,a.[Cross-Reference No_] CrossReferenceNo
        --,a.[Unit of Measure (Cross Ref_)] UnitofMeasureCrossRef
        --,a.[Cross-Reference Type] CrossReferenceType
        --,a.[Cross-Reference Type No_] CrossReferenceTypeNo
        --,a.[Item Category Code] ItemCategoryCode
        --,a.[Nonstock] Nonstock
        --,a.[Product Group Code] ProductGroupCode
        --,a.[Special Order] SpecialOrder
        --,a.[Special Order Purchase No_] SpecialOrderPurchaseNo
        --,a.[Special Order Purch_ Line No_] SpecialOrderPurchLineNo
        --,a.[Completely Shipped] CompletelyShipped
        --,a.[Requested Delivery Date] RequestedDeliveryDate
        --,a.[Promised Delivery Date] PromisedDeliveryDate
        --,a.[Shipping Time] ShippingTime
        --,a.[Outbound Whse_ Handling Time] OutboundWhseHandlingTime
        --,a.[Planned Delivery Date] PlannedDeliveryDate
        --,a.[Planned Shipment Date] PlannedShipmentDate
        --,a.[Shipping Agent Code] ShippingAgentCode
        --,a.[Shipping Agent Service Code] ShippingAgentServiceCode
        --,a.[Allow Item Charge Assignment] AllowItemChargeAssignment
        --,a.[Return Qty_ to Receive] ReturnQtytoReceive
        --,a.[Return Qty_ to Receive (Base)] ReturnQtytoReceiveBase
        --,a.[Return Qty_ Rcd_ Not Invd_] ReturnQtyRcdNotInvd
        --,a.[Ret_ Qty_ Rcd_ Not Invd_(Base)] RetQtyRcdNotInvdBase
        --,a.[Return Rcd_ Not Invd_] ReturnRcdNotInvd
        --,a.[Return Rcd_ Not Invd_ (LCY)] ReturnRcdNotInvdLCY
        --,a.[Return Qty_ Received] ReturnQtyReceived
        --,a.[Return Qty_ Received (Base)] ReturnQtyReceivedBase
        --,a.[Appl_-from Item Entry] ApplfromItemEntry
        --,a.[Service Contract No_] ServiceContractNo
        --,a.[Appl_-to Service Entry] AppltoServiceEntry
        --,a.[Service Item Line No_] ServiceItemLineNo
        --,a.[Serv_ Price Adjmt_ Gr_ Code] ServPriceAdjmtGrCode
        --,a.[BOM Item No_] BOMItemNo
        --,a.[Return Receipt No_] ReturnReceiptNo
        --,a.[Return Receipt Line No_] ReturnReceiptLineNo
        --,a.[Return Reason Code] ReturnReasonCode
        --,a.[Allow Line Disc_] AllowLineDisc
        --,a.[Customer Disc_ Group] CustomerDiscGroup
        --,a.[SalesPerson Code] SalesPersonCode
        --,a.[Bin Code] BinCode
        --,a.[Experiment No_] ExperimentNo
        --,a.[Usage %] UsagePer
        --,a.[Campaign No_] CampaignNo
        --,a.[Customer Quote No_] CustomerQuoteNo
        --,a.[Sale off hold] Saleoffhold
        --,a.[Sale off percent] Saleoffpercent
        --,a.[Unit Price (Base)] UnitPriceBase
        --,a.[No_ 2] No2
        --,a.[ABC] ABC
        --,a.[Commission %] CommissionPer
        --,a.[Payment No_] PaymentNo
        --,a.[Duration] Duration
        --,a.[Attachment No_] AttachmentNo
        --,a.[Difficulty Level] DifficultyLevel
        --,a.[Score] Score
        --,a.[Reason Code] ReasonCode
        --,a.[Custom No_] CustomNo
        --,a.[Custom Date] CustomDate
        --,a.[Free of Purchase Account] FreeofPurchaseAccount
        --,a.[No_ 3] No3
        --,a.[Recipient No_] RecipientNo
        --,a.[Scrap Percent] ScrapPercent
        --,a.[Stock Calculation Type] StockCalculationType
        --,a.[Tolerance %] TolerancePer
        --,a.[Customer Destination] CustomerDestination
        --,a.[Date of Manuf_ Finish] DateofManufFinish
        --,a.[Item Specification] ItemSpecification
        --,a.[Item Type] ItemType
        --,a.[Design No_] DesignNo
        --,a.[Indirect Cost %] IndirectCostPer
        --,a.[Batch No_] BatchNo
        --,a.[Roll Length] RollLength
        --,a.[Item Name] ItemName2
        --,a.[Order Line No_] OrderLineNo
        --,a.[Date of Manufacture] DateofManufacture
        FROM [${tb}] a
        LEFT JOIN [Item] i ON a.[No_]=i.[No_]
        LEFT JOIN [Vendor] v ON a.[Purchasing Code]=v.[No_]
        LEFT JOIN [DataIntLookup] c ON a.[Document Type] = c.[Code] and c.[Type] = 80 AND c.[YourReference] = 'Sales Quote'
        LEFT JOIN [DataIntLookup] d ON a.[Status] = d.[Code] and d.[Type] = 82 AND d.[YourReference] = 'SOHstatus'
        LEFT JOIN [Unit of Measure] u ON a.[Unit of Measure] = u.[Code]
        WHERE a.[Document No_] = N'${docNo}' 
        ORDER BY a.[Service Order No_],a.[Document Type]`;
    let h = await AccessData.GetDataTable(id, pw, strSQL);
    if (h) {
      let list = h.value[0];
      //console.log("Dữ liệu lấy từ cơ sở dữ liệu: ", list);
      let fp = 0;
      if (p <= 1) { fp = 0; setPage(1); } else { fp = p - 1;  setPage(p); }

      let list2 = list.filter(
        (item, i) => i >= fp * PageRecord && i < PageRecord * p
      );
      setListDef(list); //full list
      setListDefFilter(list2); //the list is displayed
      setListRecord(list.length); // length of the list
      setFrRecord(parseInt(fp * PageRecord + 1)); //index of first element
      let tr = parseInt(PageRecord * p);
      if (tr > list.length) {
        tr = list.length;
      }
      setToRecord(tr); 
    }
    setLoading(false);
  };

  const NextPreviousList = (p) => {
    setLoading(true);
    let fp = p - 1;
    if (PageRecord * p > listDef.length) {
      fp = Math.ceil(listDef.length / PageRecord) - 1;
      p = listDef.length / PageRecord;
    }
    if (fp < 0) {
      fp = 0;
      p = 1;
    }
    setPage(p);
    let list2 = listDef.filter(
      (item, i) => i >= fp * PageRecord && i < PageRecord * p
    );
    setListDefFilter(list2);
    setFrRecord(parseInt(fp * PageRecord + 1));
    let tr = parseInt(PageRecord * p);
    if (tr > listDef.length) {
      tr = listDef.length;
    }
    setToRecord(tr);
    setLoading(false);
  };

  const tb = "Sales Line";


  const HandlerPagination = (p, itemlist, type) => {
    if (type === 0) {
      NextPreviousList(p);
    }
  };
  const OpenModalEdit = async () => {
    OpenModal(2, "Chỉnh sửa hàng hóa [#" + AccessData.IsDBNULL(itemSelect.No, '') + "]", "", '', itemSelect);
  }
  const HandlerRowInputChange = async (value, type, item) => {
    if (type === 2) {
      await handleSelect("No", value, item);
    }
  }
  const handleChange = (e) => {
    const { name, value } = e.target;
    // let pd = moment(parentRow.PostingDate).format('yyyy-MM-DD');
    // let scno = AccessData.IsDBNULL(parentRow.SelltoCustomerNo,"");
    // let scp = AccessData.IsDBNULL(parentRow.SourceCode,"");
    // let rpp = AccessData.IsDBNULL(parentRow.ResponsibilityCenter,"");
    // let cpg = AccessData.IsDBNULL(parentRow.CustomerPriceGroup,"");
    let currencyFactor = parseFloat(AccessData.IsDBNULL(parentRow.CurrencyFactor, 0));
    if (name === "Quantity") {
      let q = parseFloat(value);
      let qb = parseFloat(AccessData.IsDBNULL(SalesLine.QuantityBase, 0));
      if (q > qb || qb < 0) {
        OpenNotic(0,"Error","Số lượng nhập vào đã vượt số lượng tồn kho khả dụng " + q + " > " + qb + "!\r\n","e",null);
        setLoading(false);
        return;
      }
      let Amount = 0;
      let AmountLCY = 0;
      let LineDiscountAmount = 0;
      let VATBaseAmount = 0;
      let VATAmount = 0;
      let UnitPrice = parseFloat(AccessData.IsDBNULL(SalesLine.UnitPrice, 0));
      let UnitPriceLCY = parseFloat(AccessData.IsDBNULL(SalesLine.UnitPriceLCY, 0));
      let AmountIncludingVAT = 0;
      Amount = q * UnitPrice;
      AmountLCY = q * UnitPriceLCY;
      LineDiscountAmount = Amount * (parseFloat(AccessData.IsDBNULL(SalesLine.LineDiscountPer, 0)) / 100);
      VATBaseAmount = (Amount - LineDiscountAmount) * currencyFactor;
      VATAmount = VATBaseAmount * (parseFloat(AccessData.IsDBNULL(SalesLine.VATPer, 0)) / 100);
      AmountIncludingVAT = VATBaseAmount + VATAmount;
      setSalesLine((pre) => ({
        ...pre,
        [name]: q,
        ["QtytoShip"]: q,
        ["Amount"]: Amount,
        ["AmountLCY"]: AmountLCY,
        ["LineDiscountAmount"]: LineDiscountAmount,
        ["VATBaseAmount"]: VATBaseAmount,
        ["VATAmount"]: VATAmount,
        ["AmountIncludingVAT"]: AmountIncludingVAT
      }));
    }
    else if (name === "VATPer") {
      let vp = parseFloat(value);
      let VATBaseAmount = 0;
      let VATAmount = 0;
      let AmountIncludingVAT = 0;
      VATBaseAmount = parseFloat(AccessData.IsDBNULL(SalesLine.VATBaseAmount, 0));
      VATAmount = VATBaseAmount * (vp / 100);
      AmountIncludingVAT = VATBaseAmount + VATAmount;
      setSalesLine((pre) => ({
        ...pre,
        [name]: vp,
        ["VATAmount"]: VATAmount,
        ["AmountIncludingVAT"]: AmountIncludingVAT
      }));
    }
    else {
      setSalesLine((pre) => ({
        ...pre,
        [name]: value,
      }));
    }
  };
  const handleSelect = async (name, value, item) => {
    let pd = moment(parentRow.PostingDate).format('yyyy-MM-DD');
    let scno = AccessData.IsDBNULL(parentRow.SelltoCustomerNo, "");
    let scp = AccessData.IsDBNULL(parentRow.SourceCode, "");
    let rpp = AccessData.IsDBNULL(parentRow.ResponsibilityCenter, "");
    let cpg = AccessData.IsDBNULL(parentRow.CustomerPriceGroup, "");
    let currencyFactor = parseFloat(AccessData.IsDBNULL(parentRow.CurrencyFactor, 0));
    if (name === "No") {
      setSalesLine(initSalesLine);
      let UnitPrice = 0;
      let UnitCost = 0;
      let UnitPriceLCY = 0;
      let UnitCostLCY = 0;
      let DocumentType = 0;
      let uom = "";
      let qtyper = 0;
      let ItemName = "";
      let ServiceOrderNo = "";
      let QuantityBase = 0;
      let ino = AccessData.IsDBNULL(value, "");
      let VATProdPostingGroup = "";
      let VATBusPostingGroup = "";//VATPer
      let VATPer = 0;
      if (item) {
        let t = item.item;
        if (AccessData.IsDBNULL(t.Nonstock, 0) === 1) {
          DocumentType = 2;
        }
        else {
          let g = await AccessData.ReturnSQLTableQuantityInOrder(id, pw, 0, "", "", ino, "", rpp, scp, "-1", "-1", "", 0, 0, "", 0);
          if (g) {
            let list = g.value[0];
            if (list && list.length > 0) {
              let stock = parseFloat(AccessData.IsDBNULL(list[0].Stock, 0));
              let OrderQuantity = parseFloat(AccessData.IsDBNULL(list[0].OrderQuantity, 0));
              QuantityBase = stock - OrderQuantity;
            }
          }
        }
        VATProdPostingGroup = AccessData.IsDBNULL(t.VATProdPostingGroup, "");
        VATBusPostingGroup = AccessData.IsDBNULL(t.VATBusPostingGroup, "");
        VATPer = AccessData.IsDBNULL(t.VATPer, 0);
        UnitPrice = AccessData.IsDBNULL(t.UnitPrice, 0);
        UnitCost = AccessData.IsDBNULL(t.UnitCost, 0);
        UnitPriceLCY = UnitPrice * currencyFactor;
        UnitCostLCY = UnitCost;
        uom = AccessData.IsDBNULL(t.SalesUnitofMeasure, "");
        qtyper = AccessData.IsDBNULL(t.SalesQtyper, 1);
        QuantityBase = QuantityBase / qtyper;
        ItemName = AccessData.IsDBNULL(t.Description, "");
        if (DocumentType === 0) {
          let h = await AccessData.GetListCampaign(id, pw, scp, rpp, scno, pd, ino, 1);
          if (h) {
            ServiceOrderNo = AccessData.IsDBNULL(h.value[0], "");
          }
          let osp = ` AND s.[Item No_]=N'${ino}' `;
          let k = await AccessData.GetListSalesPriceItem(id, pw, osp, 1, pd, cpg, scno, scp, rpp, uom, "");
          if (k) {
            UnitPrice = parseFloat(AccessData.IsDBNULL(k.value[0], 0));
            UnitPriceLCY = UnitPrice * currencyFactor;
          } else {
            UnitPrice = 0;
            UnitPriceLCY = UnitPrice * currencyFactor;
          }
        }
      }
      if (UnitPrice <= 0) {
        OpenNotic(0,"Warning","Chưa cài đặt giá bán cho mã hàng hóa " + ino + "\r\n","w",null);
      }
      setSalesLine((prev) => ({
        ...prev,
        [name]: value,
        ["ItemName"]: ItemName,
        ["QuantityBase"]: QuantityBase,
        ["ServiceOrderNo"]: ServiceOrderNo,
        ["DocumentType"]: DocumentType,
        ["UnitPrice"]: UnitPrice,
        ["UnitPriceLCY"]: UnitPriceLCY,
        ["UnitCost"]: UnitCost,
        ["UnitCostLCY"]: UnitCostLCY,
        ["QtyperUnitofMeasure"]: qtyper,
        ["UnitofMeasure"]: uom,
        ["VATBusPostingGroup"]: VATBusPostingGroup,
        ["VATProdPostingGroup"]: VATProdPostingGroup,
        ["VATPer"]: VATPer,
      }));
    }
    else if (name === "UnitofMeasure") {
      let qtyper = 0;
      let uom = AccessData.IsDBNULL(value, "");
      let dt = SalesLine.DocumentType;
      let UnitPrice = 0;
      let UnitPriceLCY = 0;
      let Amount = 0;
      let AmountLCY = 0;
      let LineDiscountAmount = 0;
      let VATBaseAmount = 0;
      let VATAmount = 0;
      let AmountIncludingVAT = 0;
      let ino = AccessData.IsDBNULL(SalesLine.No, "");
      let QuantityBase = 0;
      if (item) {
        let t = item.item;
        qtyper = parseFloat(AccessData.IsDBNULL(t.QtyperUnitofMeasure, 0));
      }
      if (dt === 0) {
        if (uom !== SalesLine.UnitofMeasure) {
          let osp = ` AND s.[Item No_]=N'${ino}' `;
          let k = await AccessData.GetListSalesPriceItem(id, pw, osp, 1, pd, cpg, scno, scp, rpp, uom, "");
          if (k) {
            UnitPrice = parseFloat(AccessData.IsDBNULL(k.value[0], 0));
            UnitPriceLCY = UnitPrice * currencyFactor;
          } else {
            UnitPrice = 0;
            UnitPriceLCY = UnitPrice * currencyFactor;
          }
        }
        if (UnitPrice <= 0) {          
        OpenNotic(0,"Warning","Chưa cài đặt giá bán cho mã hàng hóa " + ino + "\r\n","w",null);
        }
        Amount = parseFloat(AccessData.IsDBNULL(SalesLine.Quantity, 0)) * UnitPrice;
        AmountLCY = parseFloat(AccessData.IsDBNULL(SalesLine.Quantity, 0)) * UnitPriceLCY;
        LineDiscountAmount = Amount * (parseFloat(AccessData.IsDBNULL(SalesLine.LineDiscountPer, 0)) / 100);
        VATBaseAmount = (Amount - LineDiscountAmount) * currencyFactor;
        VATAmount = VATBaseAmount * (parseFloat(AccessData.IsDBNULL(SalesLine.VATPer, 0)) / 100);
        AmountIncludingVAT = VATBaseAmount + VATAmount;
        QuantityBase = (parseFloat(AccessData.IsDBNULL(SalesLine.QuantityBase, 0)) * parseFloat(AccessData.IsDBNULL(SalesLine.QtyperUnitofMeasure, 0))) / qtyper;;
      }
      setSalesLine((prev) => ({
        ...prev,
        [name]: uom,
        ["UnitPrice"]: UnitPrice,
        ["QuantityBase"]: QuantityBase,
        ["UnitPriceLCY"]: UnitPriceLCY,
        ["QtyperUnitofMeasure"]: qtyper,
        ["Amount"]: Amount,
        ["AmountLCY"]: AmountLCY,
        ["LineDiscountAmount"]: LineDiscountAmount,
        ["VATBaseAmount"]: VATBaseAmount,
        ["VATAmount"]: VATAmount,
        ["AmountIncludingVAT"]: AmountIncludingVAT
      }));
    }
    else if (name === "DocumentType") {
      let dt = parseInt(AccessData.IsDBNULL(value, 0));
      let Amount = 0;
      let AmountLCY = 0;
      let LineDiscount = 0;
      let LineDiscountAmount = 0;
      let VATBaseAmount = 0;
      let VATAmount = 0;
      let UnitPrice = 0;
      let UnitPriceLCY = 0;
      let AmountIncludingVAT = 0;
      let ServiceOrderNo = "";
      // if(dt===0){//Bán
      //     UnitPrice = 0;
      //     UnitPriceLCY = 0;
      //     Amount = parseFloat(AccessData.IsDBNULL(SalesLine.Quantity,0)) * UnitPrice;
      //     AmountLCY = parseFloat(AccessData.IsDBNULL(SalesLine.Quantity,0)) * UnitPriceLCY;
      //     LineDiscountAmount = Amount * (parseFloat(AccessData.IsDBNULL(SalesLine.LineDiscountPer,0))/100);
      //     VATBaseAmount = (Amount - LineDiscountAmount) * currencyFactor;
      //     VATAmount = VATBaseAmount * (parseFloat(AccessData.IsDBNULL(SalesLine.VATPer,0))/100);
      //     AmountIncludingVAT = VATBaseAmount + VATAmount;
      // }else 
      if (dt === 3) {//Cho tặng
        Amount = 0;
        AmountLCY = 0;
        LineDiscount = 0;
        LineDiscountAmount = 0;
        VATBaseAmount = 0;
        VATAmount = 0;
        UnitPrice = 0;
        UnitPriceLCY = 0;
        AmountIncludingVAT = 0;
        ServiceOrderNo = "";
      } else if (dt !== 0) {
        dt = parseInt(AccessData.IsDBNULL(SalesLine.DocumentType, 0));
        OpenNotic(0,"Error","Không thể thay đổi loại bán khác ngoài: SP bán và SP cho tặng!","e",null);
      }
      setSalesLine((prev) => ({
        ...prev,
        ["ServiceOrderNo"]: ServiceOrderNo,
        ["DocumentType"]: dt,
        ["UnitPrice"]: UnitPrice,
        ["UnitPriceLCY"]: UnitPriceLCY,
        ["Amount"]: Amount,
        ["AmountLCY"]: AmountLCY,
        ["LineDiscountPer"]: LineDiscount,
        ["LineDiscountAmount"]: LineDiscountAmount,
        ["VATBaseAmount"]: VATBaseAmount,
        ["VATAmount"]: VATAmount,
        ["AmountIncludingVAT"]: AmountIncludingVAT
      }));
    }
    else if (name === "ServiceOrderNo") {
      if (SalesLine.DocumentType === 0) {
        setSalesLine((prev) => ({
          ...prev,
          [name]: value,
          ["Description2"]: value,
        }));
      }
    }
    else if (name === "VATBusPostingGroup") {
      let v = AccessData.IsDBNULL(value, "");
      let p =await AccessData.GetVATPostingSetup(id, pw, v, AccessData.IsDBNULL(SalesLine.VATProdPostingGroup, ""));
      let vp = 0;
      if (p) {
        let t = p.value[0];
        vp = parseFloat(AccessData.IsDBNULL(t[0].VATPer, 0));
      }
      let VATBaseAmount = parseFloat(AccessData.IsDBNULL(SalesLine.VATBaseAmount, 0));
      let VATAmount = 0;
      let AmountIncludingVAT = 0;
      VATAmount = VATBaseAmount * vp / 100;
      AmountIncludingVAT = VATBaseAmount + VATAmount;
      setSalesLine((pre) => ({
        ...pre,
        [name]: v,
        ["VATPer"]: vp,
        ["VATAmount"]: VATAmount,
        ["AmountIncludingVAT"]: AmountIncludingVAT,
      }));
    }
    else if (name === "VATProdPostingGroup") {
      let v = AccessData.IsDBNULL(value, "");
      let p = await AccessData.GetVATPostingSetup(id, pw, AccessData.IsDBNULL(SalesLine.VATBusPostingGroup, ""), v);
      let vp = 0;
      if (p) {
        let t = p.value[0];
        vp = parseFloat(AccessData.IsDBNULL(t[0].VATPer, 0));
      }
      let VATBaseAmount = parseFloat(AccessData.IsDBNULL(SalesLine.VATBaseAmount, 0));
      let VATAmount = 0;
      let AmountIncludingVAT = 0;
      VATAmount = VATBaseAmount * vp / 100;
      AmountIncludingVAT = VATBaseAmount + VATAmount;
      setSalesLine((pre) => ({
        ...pre,
        [name]: v,
        ["VATPer"]: vp,
        ["VATAmount"]: VATAmount,
        ["AmountIncludingVAT"]: AmountIncludingVAT,
      }));
    }
    else {
      setSalesLine((prev) => ({
        ...prev,
        [name]: value,
      }));
    }




  };
  const handleUpdate = async () => {
    setLoading(true);
    let message = "";
    let QuantityBase = 0;
    if (AccessData.IsDBNULL(SalesLine.No,"")==="" || SalesLine.RowID < 1) {
      message += "Mã không được bỏ trống!\r\n";
    }
    else if (AccessData.IsDBNULL(SalesLine.UnitofMeasure,"")==="") {
      message += "ĐVT không được bỏ trống!\r\n";
    }
    else if (SalesLine.QtyperUnitofMeasure <= 0) {
      message += "Số lượng quy đổi ĐVT không được <=0!\r\n";
    }
    else if (AccessData.IsDBNULL(SalesLine.VATBusPostingGroup,"")==="") {
      message += "Nhóm VAT không được bỏ trống!\r\n";
    }
    else if (AccessData.IsDBNULL(SalesLine.VATProdPostingGroup,"")==="") {
      message += "Loại VAT không được bỏ trống!\r\n";
    }
    else if (parseInt(SalesLine.DocumentType) === 0 && parseInt(SalesLine.UnitPrice) <= 0) {
      message += "Vui lòng nhập giá bán của hàng hóa " + SalesLine.No + "\r\n";
    }

    if (message !== "") {
      OpenNotic(0, "Error", message, "e", null);
      setLoading(false);
      return;
    }
    else {

      let strSQL = await AccessData.GetListColumnTableDatabaseUpdateStatus(id, pw, tb,
        `[VAT Bus_ Posting Group] = N'${SalesLine.VATBusPostingGroup}',
        [VAT Prod_ Posting Group] = N'${SalesLine.VATProdPostingGroup}',        
        [Amount Including VAT] = ${SalesLine.AmountIncludingVAT},             
        [VAT %] = ${SalesLine.VATPer},              
        [VAT Amount] = ${SalesLine.VATAmount}`,
        ` [RowID] = ${itemSelect.RowID}`);
      const pC = await AccessData.SetDatabase(id, pw, strSQL);

      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(Page, parentRow.No);
        //OpenNotic(0, "Success", "Thành công", "s", null);
        setLoading(false);
        CloseModal();
        //return { status: "success" };
      } else {
        OpenNotic(0, "Error", `Lỗi không thể cập nhật??? ${pC.value[0]}`, "e", null);
        setLoading(false);
      }
    }


    setLoading(false);



  };
  

  useEffect(() => {
    (async () => {
      await GetListDef(1, docNo);
    })();
  }, []);
  return (
    <>
      <div className="flex flex-wrap items-center w-screen py-1 cursor-pointer">
        {itemSelect && parseInt(itemSelect.RowID) > 0 && parentRow.Status < 2 ? (
          <Button type={0} item={null} hide={false} title={"Chỉnh sửa dữ liệu"} HandleButtonClick={OpenModalEdit} params={{ bgstyle1: "bg-orange-300 hover:bg-orange-400", wh: "" }}
            icon={<RiEdit2Line size={18} color='#fff' />} />
        ) : null}
        <div className="flex ml-auto">
                  <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={Page}
                                  setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
        </div>
      </div>
      <div className="h-[400px] w-screen overflow-auto pb-1">
        <TableAutomatic
          List={listDef}
          ListFilter={listDefFilter}
          ClickRow={ClickRow}
          RowSelect={itemSelect}
          ColumnKey={"RowID"}
          SumColumn={true}
          indexCol={false}
          FixColumn={3}
          ArrayColumn={{
            Title: ['Mã','Tên, quy cách','Tổng thanh toán','Số lượng','ĐVT','Giá bán','Loại bán','Thành tiền','Chiết khấu (%)','Số tiền CK','Số tiền tính VAT','VAT (%)','Số tiền VAT','Nhóm VAT','Loại VAT','CT KM','Số lô','Hạn dùng','Mã NCC','Tên NCC','Mã kênh bán','Ghi chú','SLG đã xuất','Slg hóa đơn'],
            Column: ['No','ItemName','AmountIncludingVAT','Quantity','UOMName','UnitPrice','cDocumentType','Amount','LineDiscountPer','LineDiscountAmount','VATBaseAmount','VATPer','VATAmount','VATBusPostingGroup','VATProdPostingGroup','ServiceOrderNo','LotNo','ExpirationDate','PurchasingCode','VendorName','WorkTypeCode','Description3','QuantityShipped','QuantityInvoiced'],
            ColumnType: ['','','n|2','n|2','','n|2','','n|2','n|2','n|2','n|2','n|2','n|2','','','','','d','','','','','n|2','n|2'],
            ColumnClass: ['left-0','left-20 min-w-60 max-w-60','left-80 bg2Light2 font-bold','font-bold','','','','','','','','','','','','','','','','','','','',''],
            ColumnFormat: ['','','','','','','','','','','','','','','','','','','','','','','',''],
            ReturnSumColumn: ['','','AmountIncludingVAT','Quantity','','','','Amount','','LineDiscountAmount','VATBaseAmount','','VATAmount','','','','','','','','','','QuantityShipped','QuantityInvoiced'],
            ColumnLookup: [],
            ListLookup: []
          }}
          ArrayStyleRow={{
            Column: ['DocumentType','DocumentType','DocumentType','>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status],
            Logic: ['=','=','=','=','=','=','=','=','=','=','='],
            ValueLogic: [1,2,3,2,3,4,5,7,8,104,100],
            Style: ['bg-yellow-100','bg-yellow-100','bg-orange-200','trSt2','trSt3','trSt100','trSt5','trSt6','trSt100','trDeleted','trSt100']
          }}
        /> 
      </div>
      <div className="flex flex-wrap items-center w-screen py-1">
        <div className="flex ml-auto">
          <Pagination
            type={0}
            HandlerPagination={HandlerPagination}
            listpage={{
              Listtype: 0,
              List: listDef,
              ListRecord: ListRecord,
              frRecord: frRecord,
              toRecord: toRecord,
              PageF: Page,
            }}
            params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }}
          />
        </div>
      </div>
      {showModal === true && showNotic === false && loading === false ? (
        <>
          <div className="justify-center items-center flex overflow-x-hidden overflow-y-hidden fixed inset-0 z-50 outline-none focus:outline-none py-2" id="md1">
            <div className="modaldiv2">
              {ReturnModal()}
            </div>
          </div>
          <div className="opacity-20 fixed inset-0 z-40 bg-black"></div>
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
    </>
  );
}

export default SalesLine;
