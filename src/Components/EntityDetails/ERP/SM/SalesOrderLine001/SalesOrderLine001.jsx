import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
// import { useAppContext } from "../../../../../Context/AppProvider";
// import { TextSearch } from "../../../../Common";
import { debounce } from 'lodash';
import { GrClose } from "react-icons/gr";
import {RiEdit2Line} from "react-icons/ri";
import { IoIosTrash } from "react-icons/io";
import moment from "moment";

import IVShowBufferItemQuantity from '../../../../Entities/ERP/IV/IVShowBufferItemQuantity';


// import {
//   Body,
//   Cell,
//   Header,
//   HeaderCell,
//   HeaderRow,
//   Row,
//   Table,
// } from "../../../../Common/Table";
import Pagination from "../../../../Views/Pagination/Pagination";
import AccessData from "../../../../../AccessData/AccessData";

import InputSearchList from "../../../../Views/RowInput/InputSearchList";
import { Input, Label, Loading, SelectList } from "../../../../Common";
import Button from "../../../../Views/Button/Button";
//import * as IconsMd from "react-icons/md";
import {
  strSQLWorkTypeCode,
  //strSQLItemType,
  //strSQLLotNo,
  //strSQLCrossReferenceType,
  strSQLNo,
  strSQLUnitofMeasure,
  //strSQLItemName,
  strSQLDocumentType,
  strSQLServiceOrderNo,
  strSQLPurchasingCode,
  strSQLVATBusPostingGroup,
  strSQLVATProdPostingGroup,
  // strSQLStatus,
  // strSQLLocationCode,
} from "../../../../../SQLQueries/ERP/SM/SalesOrderLine001Queries";
import RowInput from "../../../../Views/RowInput/RowInput";
import InputContainer from "../../../../Container/InputContainer";
import { TableAutomatic } from "../../../../Common/TableAutomatic";
import { FaList } from "react-icons/fa";

function SalesOrderLine001({ PageRecord, docNo, MenuRoles, parentRow,data, CreateShipment=false }) {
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

  const ClickRow = (item) => {
    if (itemSelect === item) {
      setItemSelect([]);
    } else {
      setItemSelect(item);
    }
  };

  //const [sumC, setSumC] = useState([]);
  const GetListDef = async (p, docNo) => {
    setLoading(true);
    //setTextSearch("");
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
        ,a.[Service Item No_] ServiceItemNo  
        --,a.[Service Item Line No_] ServiceItemLineNo  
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
        --,a.[Quantity Invoiced] QuantityInvoiced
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
        FROM [Sales Order Line] a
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
      setToRecord(tr); // index of last element
      // let res = ({ Quantity: [], Amount: [], AmountIncludingVAT: [], VATAmount: [], VATBaseAmount: [], QtytoShip: [], QuantityShipped: [], LineDiscountAmount: [] });
      // let s1 = 0;
      // let s2 = 0;
      // let s3 = 0;
      // let s4 = 0;
      // let s5 = 0;
      // let s6 = 0;
      // let s7 = 0;
      // let s8 = 0;
      // for (let i = 0; i < list.length; i++) {
      //   let item = list[i];
      //   s1 += parseFloat(AccessData.IsDBNULL(item.Quantity, 0));
      //   s2 += parseFloat(AccessData.IsDBNULL(item.Amount, 0));
      //   s3 += parseFloat(AccessData.IsDBNULL(item.AmountIncludingVAT, 0));
      //   s4 += parseFloat(AccessData.IsDBNULL(item.VATAmount, 0));
      //   s5 += parseFloat(AccessData.IsDBNULL(item.VATBaseAmount, 0));
      //   s6 += parseFloat(AccessData.IsDBNULL(item.QtytoShip, 0));
      //   s7 += parseFloat(AccessData.IsDBNULL(item.QuantityShipped, 0));
      //   s8 += parseFloat(AccessData.IsDBNULL(item.LineDiscountAmount, 0));
      // }
      // if (s1 !== 0) { res.Quantity.push(AccessData.FormatCurrency(s1, 2, ',')); } else { res.Quantity.push(''); }
      // if (s2 !== 0) { res.Amount.push(AccessData.FormatCurrency(s2, 2, ',')); } else { res.Amount.push(''); }
      // if (s3 !== 0) { res.AmountIncludingVAT.push(AccessData.FormatCurrency(s3, 2, ',')); } else { res.AmountIncludingVAT.push(''); }
      // if (s4 !== 0) { res.VATAmount.push(AccessData.FormatCurrency(s4, 2, ',')); } else { res.VATAmount.push(''); }
      // if (s5 !== 0) { res.VATBaseAmount.push(AccessData.FormatCurrency(s5, 2, ',')); } else { res.VATBaseAmount.push(''); }
      // if (s6 !== 0) { res.QtytoShip.push(AccessData.FormatCurrency(s6, 2, ',')); } else { res.QtytoShip.push(''); }
      // if (s7 !== 0) { res.QuantityShipped.push(AccessData.FormatCurrency(s7, 2, ',')); } else { res.QuantityShipped.push(''); }
      // if (s8 !== 0) { res.LineDiscountAmount.push(AccessData.FormatCurrency(s8, 2, ',')); } else { res.LineDiscountAmount.push(''); }
      // setSumC(res);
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

  const [showModal, setShowModal] = useState(false);
  const [typeModal, setTypeModal] = useState('');
  const [typeWModal, setTypeWModal] = useState('');
  const [titleModal, setTitleModal] = useState('');
  const [contentModal, setContentModal] = useState('');
  const [itemModal, setItemModal] = useState('');
  const OpenModal = async (type, title, content, typeW, item) => {
    setShowModal(true);
    setTypeModal(type);
    setTitleModal(title);
    setContentModal(content);
    setTypeWModal(typeW.toLowerCase());
    setItemModal(item);
    if (type === 1) {
      setSalesOrderLine001(initSalesOrderLine001);
      await GetListItem2();
    } else if (type === 2) {
      setSalesOrderLine001(item);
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
                     {/* <InputContainer>
                                <div className="w-1/4 max-[599px]:w-full">
                                    <Label name="Mã:" required />
                                </div>
                                <div className="w-3/4 max-[599px]:w-full">
                                    <SelectList
                                        defaultValue={SalesOrderLine001.No}
                                        name="No"
                                        onChange={handleSelect}
                                        loading={setLoading}
                                        id={id}
                                        pw={pw}
                                        value={SalesOrderLine001.No}
                                        strSQL={strSQLNo(" AND c.[No_]=N'" + AccessData.IsDBNULL(parentRow.SelltoCustomerNo, "") + "' ")}
                                    // trigger={SalesOrderLine001.JobNo}
                                    />
                                </div>
                            </InputContainer> */}
                        <RowInput valueinput={SalesOrderLine001.No} List={ListItem} type={0} params={{
                            type: 2, kind: 'selectwitem', id: 'RowI2', mode: '', showSearch: true,
                            title: 'Mã', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} />
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="ĐVT:" required />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full">
                                <SelectList
                                    defaultValue={SalesOrderLine001.UnitofMeasure}
                                    name="UnitofMeasure"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    id={id}
                                    pw={pw}
                                    value={SalesOrderLine001.UnitofMeasure}
                                    strSQL={strSQLUnitofMeasure(SalesOrderLine001.No)}
                                    trigger={SalesOrderLine001.No}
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
                                    value={SalesOrderLine001.Quantity}
                                    onChange={handleChange}
                                    type="number"
                                    className="font-bold"
                                    toFixed={2}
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
                                    value={SalesOrderLine001.AmountIncludingVAT}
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
                                <Label name="Slg khả dụng:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="QuantityBase"
                                    name="QuantityBase"
                                    value={SalesOrderLine001.QuantityBase}
                                    onChange={handleChange}
                                    type="number"
                                    className="font-bold"
                                    readOnly
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Giá bán:" required={SalesOrderLine001.DocumentType === 0 ? true : false} />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="UnitPrice"
                                    name="UnitPrice"
                                    value={SalesOrderLine001.UnitPrice}
                                    onChange={handleChange}
                                    type="number"
                                    readOnly={SalesOrderLine001.DocumentType !== 2 ? true : false}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Loại bán:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full">
                                <SelectList
                                    defaultValue={SalesOrderLine001.DocumentType}
                                    name="DocumentType"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    id={id}
                                    pw={pw}
                                    value={SalesOrderLine001.DocumentType}
                                    strSQL={strSQLDocumentType}
                                />
                            </div>
                        </InputContainer>
                        {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Hóa đơn VAT:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Checkbox
                                    value={SalesOrderLine001.TransactionType}
                                    onChange={() => handleCheckbox("TransactionType")}
                                />
                            </div>
                        </InputContainer> */}
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số tiền:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="Amount"
                                    name="Amount"
                                    value={SalesOrderLine001.Amount}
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
                                    value={SalesOrderLine001.LineDiscountPer}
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
                                    value={SalesOrderLine001.LineDiscountAmount}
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
                                    value={SalesOrderLine001.VATBaseAmount}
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
                                    value={SalesOrderLine001.VATAmount}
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
                                    value={SalesOrderLine001.VATPer}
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
                                    defaultValue={SalesOrderLine001.VATBusPostingGroup}
                                    name="VATBusPostingGroup"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    id={id}
                                    pw={pw}
                                    value={SalesOrderLine001.VATBusPostingGroup}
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
                                    defaultValue={SalesOrderLine001.VATProdPostingGroup}
                                    name="VATProdPostingGroup"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    id={id}
                                    pw={pw}
                                    value={SalesOrderLine001.VATProdPostingGroup}
                                    strSQL={strSQLVATProdPostingGroup}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="C.trình KM:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full">
                                <SelectList
                                    defaultValue={SalesOrderLine001.ServiceOrderNo}
                                    name="ServiceOrderNo"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    id={id}
                                    pw={pw}
                                    value={SalesOrderLine001.ServiceOrderNo}
                                    strSQL={strSQLServiceOrderNo(SalesOrderLine001.No)}
                                    trigger={SalesOrderLine001.No}
                                    mode={"multiple"}
                                    allowClear={true}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Nhà cung cấp:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full">
                                <SelectList
                                    name="PurchasingCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    id={id}
                                    pw={pw}
                                    value={SalesOrderLine001.PurchasingCode}
                                    strSQL={strSQLPurchasingCode}
                                // trigger={SalesOrderLine001.JobNo}
                                />
                            </div>
                        </InputContainer>
                        {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số lô:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full">
                                <SelectList
                                    defaultValue={SalesOrderLine001.LotNo}
                                    name="LotNo"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    id={id}
                                    pw={pw}
                                    value={SalesOrderLine001.LotNo}
                                    strSQL={strSQLLotNo(SalesOrderLine001.No, locaOrder)}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Hạn dùng:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="ExpirationDate"
                                    type="date"
                                    name="ExpirationDate"
                                    value={moment(SalesOrderLine001.ExpirationDate).format("yyyy-MM-DD")}
                                    onChange={handleChange}
                                    readOnly
                                />
                            </div>
                        </InputContainer> */}
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã kênh bán:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full">
                                <SelectList
                                    defaultValue={SalesOrderLine001.WorkTypeCode}
                                    name="WorkTypeCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    id={id}
                                    pw={pw}
                                    value={SalesOrderLine001.WorkTypeCode}
                                    strSQL={strSQLWorkTypeCode}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ghi chú:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="Description3"
                                    name="Description3"
                                    value={SalesOrderLine001.Description3}
                                    onChange={handleChange}

                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Slg quy đổi:" required/>
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="QtyperUnitofMeasure"
                                    name="QtyperUnitofMeasure"
                                    value={SalesOrderLine001.QtyperUnitofMeasure}
                                    type="number"
                                    onChange={handleChange}
                                    readOnly
                                />
                            </div>
                        </InputContainer>


                        {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="SLG đã xuất:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="QuantityShipped"
                                    name="QuantityShipped"
                                    value={SalesOrderLine001.QuantityShipped}
                                    onChange={handleChange}
                                    type="number"
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày xuất:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="ShipmentDate"
                                    type="date"
                                    name="ShipmentDate"
                                    value={SalesOrderLine001.ShipmentDate}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã kho:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full">
                                <SelectList
                                    //defaultValue={SalesOrderLine002.LocationCode ? SalesOrderLine002.LocationCode: []}
                                    name="LocationCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    id={id}
                                    pw={pw}
                                    value={SalesOrderLine001.LocationCode ? SalesOrderLine001.LocationCode : []}
                                    strSQL={strSQLLocationCode(parentRow.LocationCode,parentRow.ResponsibilityCenter)}
                                    mode="multiple"
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Trạng thái:"/>
                            </div>
                            <div className="w-3/4 max-[599px]:w-full">
                                <SelectList
                                    defaultValue={SalesOrderLine001.Status}
                                    name="Status"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    id={id}
                                    pw={pw}
                                    value={SalesOrderLine001.Status}
                                    strSQL={strSQLStatus}
                                />
                            </div>
                        </InputContainer> */}
                  </div>
                  <div className="footerModal">
                      {typeModal === 1 ? (
                          <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                              type="button" onClick={debounce(() => { handleAdd(); }, 500)}>
                              Thêm mới
                          </button>
                      ) : (null)}
                      {SalesOrderLine001 && parseInt(SalesOrderLine001.RowID) > 0 &&  typeModal === 2 ? (
                          <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                              type="button" onClick={debounce(() => { handleUpdate(); }, 500)}>
                              Cập nhật
                          </button>
                      ) : (null)}                           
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
                          type="button" onClick={debounce(() => {handleDelete();},500)}>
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
      else if (typeModal === 111) {
        return (
          <div className="modaldiv3">
            <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
              <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
              <button className="btnCloseModal"
                onClick={() => { CloseModal(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
              </button>
            </div>
            <div className="relative flex min-h-12 max-h-[calc(100vh-80px)] overflow-x-auto pb-2 items-center flex-wrap px-1 w-[calc(100vw-20px)]">
              <IVShowBufferItemQuantity type={0} data={data} codemenu={''} header={itemModal} Doctype={1}
                params={{
                  ItemNo: itemModal.No, ResponsibilityCenter: parentRow.ResponsibilityCenter, SourceCode: parentRow.SourceCode, LocationCode: itemModal.LocationCode
                  , LotNo:'-1', VariantCode: '-1', UOMName: itemModal.UOMName, QtyperUnitofMeasure: itemModal.QtyperUnitofMeasure
                }} />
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
    
    const initSalesOrderLine001 = {
        DocumentType: 0,
        DocumentNo: parentRow.No,
        LineNo: 0,
        No: '', //lk
        PurchasingCode:"",
        UnitofMeasure: '', //lk
        Quantity: 0,
        AmountIncludingVAT: 0,
        ItemName: '',
        QuantityBase: 0,
        UnitPrice: 0,
        UnitPriceLCY:0,
        UnitCost:0,
        UnitCostLCY:0,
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
        VATPer:0,
        WorkTypeCode: '',
        Description3: '',
        QuantityShipped: 0,
        ShipmentDate: moment(new Date()).format("yyyy-MM-DD"),
        LocationCode: '',
        QtyperUnitofMeasure: 1,
        QtytoShip: 0,
        Status: 0 //lk
    }

  const OpenModalAdd = async () =>{
      OpenModal(1,"Thêm hàng hóa","",'',null);
  }
  const OpenModalEdit = async () =>{
      OpenModal(2, "Chỉnh sửa hàng hóa [#" +  AccessData.IsDBNULL(itemSelect.No, '') +"]", "", '', itemSelect);
  }
  const OpenModalDelete = async () =>{
      OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.No, '') , 'w', null);
  }
  const ResetValueColumn = async () => {
    setSalesOrderLine001(initSalesOrderLine001);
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


  const handleAdd = async () => {
    setLoading(true);
    let message = "";
    if (AccessData.IsDBNULL(SalesOrderLine001.No, "") === "") {
      message = "Mã hàng hóa không được bỏ trống!\r\n";
    } else if (AccessData.IsDBNULL(SalesOrderLine001.UnitofMeasure, "") === "") {
      message = "ĐVT không được bỏ trống!\r\n";
    } else if (SalesOrderLine001.QtyperUnitofMeasure <= 0) {
      message = "Số lượng quy đổi ĐVT không được <=0!\r\n";
    } else if (SalesOrderLine001.Quantity < 0) {
      message = "Số lượng không được nhỏ hơn < 0!\r\n";
    }
    else if (AccessData.IsDBNULL(SalesOrderLine001.VATBusPostingGroup, "") === "") {
      message = "Nhóm VAT không được bỏ trống!\r\n";
    } 
    else if (AccessData.IsDBNULL(SalesOrderLine001.VATProdPostingGroup, "") === "") {
      message = "Loại VAT không được bỏ trống!\r\n";
    } 
    else if (parseInt(SalesOrderLine001.DocumentType) === 0 && parseInt(SalesOrderLine001.UnitPrice) <= 0) {
      message = "Vui lòng nhập giá bán của hàng hóa " + SalesOrderLine001.No + "\r\n";
    }
    if (message !== "") {
      OpenNotic(0, "Error", message, "e", null);
      setLoading(false);
      return;
    }
    else {
      let scp = AccessData.IsDBNULL(parentRow.SourceCode, "");
      let rpp = AccessData.IsDBNULL(parentRow.ResponsibilityCenter, "");
      let ino = AccessData.IsDBNULL(SalesOrderLine001.No, "");
      let qb = parseFloat(AccessData.IsDBNULL(SalesOrderLine001.QuantityBase, 0));
      let QuantityBase = qb;
      let g = await AccessData.ReturnSQLTableQuantityInOrder(id, pw, 0, "", "", ino, "", rpp, scp, "-1", "-1", "", 0, 0, "", 0);
      if (g) {
        let list = g.value[0];
        if (list && list.length > 0) {
          let stock = parseFloat(AccessData.IsDBNULL(list[0].Stock, 0));
          let OrderQuantity = parseFloat(AccessData.IsDBNULL(list[0].OrderQuantity, 0));
          QuantityBase = (stock - OrderQuantity) / (parseFloat(AccessData.IsDBNULL(SalesOrderLine001.QtyperUnitofMeasure, 0)));
        }
      }
      let q = parseFloat(AccessData.IsDBNULL(SalesOrderLine001.Quantity, 0));
      if (qb !== QuantityBase || q > QuantityBase || q > qb) {
        setSalesOrderLine001((pre) => ({
          ...pre,
          ["QuantityBase"]: QuantityBase,
        }));
        message = "Số lượng nhập vào đã vượt số lượng tồn kho khả dụng " + q + " > " + QuantityBase + "!\r\nSố lượng tồn khả dụng đã có cập nhật lại " + QuantityBase + "!\r\n";
      }
      if (message !== "") {
        OpenNotic(0, "Error", message, "e", null);
        setLoading(false);
        return;
      }
      else {
        let maxLine = 0;
        if (listDef && listDef.Length > 0) {
          for (let i = 0; i < listDef.Length; i++) {
            let ml = parseInt(AccessData.IsDBNULL(listDef[i].LineNo, 0));
            if (ml > maxLine) {
              maxLine = ml;
              break;
            }
          }
        }
        maxLine = maxLine + 1;

        let strcolin = "[Document No_],[Document Type],[Line No_],[No_],[Unit of Measure],[Quantity],[Amount Including VAT],[Item Name],[Quantity (Base)],[Unit Price],[Unit Price (LCY)],[Service Order No_],[Description 2],[Lot No_],[Expiration Date],[Transaction Type],[Amount],[Line Discount %],[Line Discount Amount],[VAT %],[VAT Bus_ Posting Group],[VAT Prod_ Posting Group],[VAT Base Amount],[VAT Amount],[Work Type Code],[Description 3],[Quantity Shipped],[Shipment Date],[Location Code],[Qty_ per Unit of Measure],[Qty_ to Ship],[Purchasing Code],[Status],[Unit Cost],[Unit Cost (LCY)],[Amount (LCY)]";
        let strSQL = await AccessData.GetListColumnTableMultiDatabase(
          id,
          pw,
          ["Sales Order Line"],
          [strcolin],
          [SalesOrderLine001],
          [
            [
              "[Line No_]", "[Location Code]", "[Quantity (Base)]"
            ],
          ]
        );
        strSQL = strSQL.replaceAll(
          "0_0[Line No_]0_",
          AccessData.IsDBNULL(
            maxLine + 1,
            ""
          )
        );
        strSQL = strSQL.replaceAll(
          "0_0[Quantity (Base)]0_",
          QuantityBase
        );
        strSQL = strSQL.replaceAll(
          "0_0[Location Code]0_",
          AccessData.IsDBNULL(
            SalesOrderLine001.LocationCode.toString().replace(/,/g, "|"),
            ""
          )
        )
        let pC = await AccessData.SetDatabase(id, pw, strSQL);
        if (pC.value[0].toString() === "success") {
          ResetValueColumn();
          await GetListDef(Page, parentRow.No);
          //OpenNotic(0, "Success", "Thành công!\r\n", "s", null);
          setLoading(false);
          //return { status: "success" };
        } else {
          OpenNotic(0, "Error", `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`, "e", null);
          setLoading(false);
        }
      }
    }



    // setLoading(false);
  };
  const tb = "Sales Order Line";
  const handleUpdate = async () => {
    setLoading(true);
    let message = "";
    let QuantityBase = 0;
    if (AccessData.IsDBNULL(SalesOrderLine001.No,"")==="" || SalesOrderLine001.RowID < 1) {
      message += "Mã không được bỏ trống!\r\n";
    }
    else if (AccessData.IsDBNULL(SalesOrderLine001.UnitofMeasure,"")==="") {
      message += "ĐVT không được bỏ trống!\r\n";
    }
    else if (SalesOrderLine001.QtyperUnitofMeasure <= 0) {
      message += "Số lượng quy đổi ĐVT không được <=0!\r\n";
    }
    else if (AccessData.IsDBNULL(SalesOrderLine001.VATBusPostingGroup,"")==="") {
      message += "Nhóm VAT không được bỏ trống!\r\n";
    }
    else if (AccessData.IsDBNULL(SalesOrderLine001.VATProdPostingGroup,"")==="") {
      message += "Loại VAT không được bỏ trống!\r\n";
    }
    else if (parseInt(SalesOrderLine001.DocumentType) === 0 && parseInt(SalesOrderLine001.UnitPrice) <= 0) {
      message += "Vui lòng nhập giá bán của hàng hóa " + SalesOrderLine001.No + "\r\n";
    }
    else {
      let q = parseFloat(AccessData.IsDBNULL(SalesOrderLine001.Quantity, 0));
      let scp = AccessData.IsDBNULL(parentRow.SourceCode, "");
      let rpp = AccessData.IsDBNULL(parentRow.ResponsibilityCenter, "");
      let ino = AccessData.IsDBNULL(SalesOrderLine001.No, "");
      let qb = parseFloat(AccessData.IsDBNULL(SalesOrderLine001.QuantityBase, 0));
      QuantityBase = qb;
      if (q > 0) {
        let g = await AccessData.ReturnSQLTableQuantityInOrder(id, pw, 0, "", "", ino, "", rpp, scp, "-1", "-1", "", 0, 2, SalesOrderLine001.DocumentNo, SalesOrderLine001.RowID);
        if (g) {
          let list = g.value[0];
          if (list && list.length > 0) {
            let stock = parseFloat(AccessData.IsDBNULL(list[0].Stock, 0));
            let OrderQuantity = parseFloat(AccessData.IsDBNULL(list[0].OrderQuantity, 0));
            QuantityBase = (stock - OrderQuantity) / (parseFloat(AccessData.IsDBNULL(SalesOrderLine001.QtyperUnitofMeasure, 0)));
          }
        }
      }
      if (q > 0 && (qb !== QuantityBase || q > QuantityBase || q > qb)) {
        setSalesOrderLine001((pre) => ({
          ...itemSelect,
          ["QuantityBase"]: QuantityBase,
        }));
        message += "Số lượng nhập vào đã vượt số lượng tồn kho khả dụng " + q + " > " + QuantityBase + "!\r\nSố lượng tồn khả dụng đã có cập nhật lại " + QuantityBase + "!\r\n";
      }
    }

    if (message !== "") {
      OpenNotic(0, "Error", message, "e", null);
      setLoading(false);
      return;
    }
    else {

      let strSQL = await AccessData.GetListColumnTableDatabaseUpdateStatus(id, pw, tb,
        `[Unit of Measure] = N'${SalesOrderLine001.UnitofMeasure}',
      [Quantity] = ${SalesOrderLine001.Quantity},
      [Amount Including VAT] = ${SalesOrderLine001.AmountIncludingVAT},
      [Item Name] = N'${SalesOrderLine001.ItemName}',
      [Quantity (Base)] = ${QuantityBase},
      [Unit Price] = ${SalesOrderLine001.UnitPrice},
      [Unit Price (LCY)] = ${SalesOrderLine001.UnitPriceLCY},
      [Unit Cost] = ${SalesOrderLine001.UnitCost},
      [Unit Cost (LCY)] = ${SalesOrderLine001.UnitCostLCY},
      [Document Type] = ${SalesOrderLine001.DocumentType},
      [Service Order No_] = N'${SalesOrderLine001.ServiceOrderNo}',
      [Description 2] = N'${SalesOrderLine001.Description2}', 
      [Lot No_] = N'${SalesOrderLine001.LotNo}',
      [Expiration Date] = N'${moment(SalesOrderLine001.ExpirationDate).format("yyyy-MM-DD")}',
      [Transaction Type] = N'${SalesOrderLine001.TransactionType}',
      [Amount] = ${SalesOrderLine001.Amount},
      [VAT %] = ${SalesOrderLine001.VATPer},
      [Qty_ to Ship] = ${SalesOrderLine001.QtytoShip},
      [Qty_ per Unit of Measure] = ${SalesOrderLine001.QtyperUnitofMeasure},
      [Line Discount %] = ${SalesOrderLine001.LineDiscountPer},
      [Line Discount Amount] = ${SalesOrderLine001.LineDiscountAmount},
      [VAT Bus_ Posting Group] = N'${SalesOrderLine001.VATBusPostingGroup}',
      [VAT Prod_ Posting Group] = N'${SalesOrderLine001.VATProdPostingGroup}', 
      [VAT Base Amount] = ${SalesOrderLine001.VATBaseAmount},
      [VAT Amount] = ${SalesOrderLine001.VATAmount},
      [Work Type Code] = N'${SalesOrderLine001.WorkTypeCode}',
      [Description 3] = N'${SalesOrderLine001.Description3}',
      [Quantity Shipped] = ${SalesOrderLine001.QuantityShipped},
      [Qty_ to Invoice] = ${SalesOrderLine001.QtytoInvoice},
      [Shipment Date] = '${moment(SalesOrderLine001.ShipmentDate).format("yyyy-MM-DD")}',
      [Purchasing Code] = N'${SalesOrderLine001.PurchasingCode}',
      [Location Code] = N'${SalesOrderLine001.LocationCode.toString().replace(/,/g, "|")}',
      [Status] = ${SalesOrderLine001.Status}`,
        ` [RowID] = ${itemSelect.RowID}`);
      const pC = await AccessData.SetDatabase(id, pw, strSQL);

      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(Page, parentRow.No);
        OpenNotic(0, "Success", "Thành công", "s", null);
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
  const handleDelete = async () => {
    setLoading(true);
    if (AccessData.IsDBNULL(itemSelect.No,"")==="" || itemSelect.RowID < 1) {
      OpenNotic(0, "Error", "Chưa chọn dữ liệu để xóa", "e", null);
      setLoading(false);
      return;
    }
    let docNo = itemSelect.DocumentNo;
    let strSql = `DELETE FROM [${tb}] WHERE [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID, 0)};`;
    let pC = await AccessData.SetDatabase(id, pw, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(Page, docNo);
      OpenNotic(0, "success", `Thành công`, "s", null);
      setLoading(false);
      CloseModal();
      //return { status: "success" };
    } else {
      OpenNotic(0, "Error", `Lỗi không thể xóa ${pC.value[0]}`, "e", null);
      setLoading(false);
      return;
    }
    //setLoading(false);
  };


  const HandlerRowInputChange = async (value, type, item) => {
    if (type === 2) {
      await handleSelect("No", value, item);
    }
  }
  const [SalesOrderLine001, setSalesOrderLine001] = useState(initSalesOrderLine001);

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
      let qb = parseFloat(AccessData.IsDBNULL(SalesOrderLine001.QuantityBase, 0));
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
      let UnitPrice = parseFloat(AccessData.IsDBNULL(SalesOrderLine001.UnitPrice, 0));
      let UnitPriceLCY = parseFloat(AccessData.IsDBNULL(SalesOrderLine001.UnitPriceLCY, 0));
      let AmountIncludingVAT = 0;
      Amount = q * UnitPrice;
      AmountLCY = q * UnitPriceLCY;
      LineDiscountAmount = Amount * (parseFloat(AccessData.IsDBNULL(SalesOrderLine001.LineDiscountPer, 0)) / 100);
      VATBaseAmount = (Amount - LineDiscountAmount) * currencyFactor;
      VATAmount = VATBaseAmount * (parseFloat(AccessData.IsDBNULL(SalesOrderLine001.VATPer, 0)) / 100);
      AmountIncludingVAT = VATBaseAmount + VATAmount;
      setSalesOrderLine001((pre) => ({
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
      VATBaseAmount = parseFloat(AccessData.IsDBNULL(SalesOrderLine001.VATBaseAmount, 0));
      VATAmount = VATBaseAmount * (vp / 100);
      AmountIncludingVAT = VATBaseAmount + VATAmount;
      setSalesOrderLine001((pre) => ({
        ...pre,
        [name]: vp,
        ["VATAmount"]: VATAmount,
        ["AmountIncludingVAT"]: AmountIncludingVAT
      }));
    }
    else {
      setSalesOrderLine001((pre) => ({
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
      setSalesOrderLine001(initSalesOrderLine001);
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
      setSalesOrderLine001((prev) => ({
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
      let dt = SalesOrderLine001.DocumentType;
      let UnitPrice = 0;
      let UnitPriceLCY = 0;
      let Amount = 0;
      let AmountLCY = 0;
      let LineDiscountAmount = 0;
      let VATBaseAmount = 0;
      let VATAmount = 0;
      let AmountIncludingVAT = 0;
      let ino = AccessData.IsDBNULL(SalesOrderLine001.No, "");
      let QuantityBase = 0;
      if (item) {
        let t = item.item;
        qtyper = parseFloat(AccessData.IsDBNULL(t.QtyperUnitofMeasure, 0));
      }
      if (dt === 0) {
        if (uom !== SalesOrderLine001.UnitofMeasure) {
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
        Amount = parseFloat(AccessData.IsDBNULL(SalesOrderLine001.Quantity, 0)) * UnitPrice;
        AmountLCY = parseFloat(AccessData.IsDBNULL(SalesOrderLine001.Quantity, 0)) * UnitPriceLCY;
        LineDiscountAmount = Amount * (parseFloat(AccessData.IsDBNULL(SalesOrderLine001.LineDiscountPer, 0)) / 100);
        VATBaseAmount = (Amount - LineDiscountAmount) * currencyFactor;
        VATAmount = VATBaseAmount * (parseFloat(AccessData.IsDBNULL(SalesOrderLine001.VATPer, 0)) / 100);
        AmountIncludingVAT = VATBaseAmount + VATAmount;
        QuantityBase = (parseFloat(AccessData.IsDBNULL(SalesOrderLine001.QuantityBase, 0)) * parseFloat(AccessData.IsDBNULL(SalesOrderLine001.QtyperUnitofMeasure, 0))) / qtyper;;
      }
      setSalesOrderLine001((prev) => ({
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
      //     Amount = parseFloat(AccessData.IsDBNULL(SalesOrderLine001.Quantity,0)) * UnitPrice;
      //     AmountLCY = parseFloat(AccessData.IsDBNULL(SalesOrderLine001.Quantity,0)) * UnitPriceLCY;
      //     LineDiscountAmount = Amount * (parseFloat(AccessData.IsDBNULL(SalesOrderLine001.LineDiscountPer,0))/100);
      //     VATBaseAmount = (Amount - LineDiscountAmount) * currencyFactor;
      //     VATAmount = VATBaseAmount * (parseFloat(AccessData.IsDBNULL(SalesOrderLine001.VATPer,0))/100);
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
        dt = parseInt(AccessData.IsDBNULL(SalesOrderLine001.DocumentType, 0));
        OpenNotic(0,"Error","Không thể thay đổi loại bán khác ngoài: SP bán và SP cho tặng!","e",null);
      }
      setSalesOrderLine001((prev) => ({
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
      if (SalesOrderLine001.DocumentType === 0) {
        setSalesOrderLine001((prev) => ({
          ...prev,
          [name]: value,
          ["Description2"]: value,
        }));
      }
    }
    else if (name === "VATBusPostingGroup") {
      let v = AccessData.IsDBNULL(value, "");
      let p =await AccessData.GetVATPostingSetup(id, pw, v, AccessData.IsDBNULL(SalesOrderLine001.VATProdPostingGroup, ""));
      let vp = 0;
      if (p) {
        let t = p.value[0];
        vp = parseFloat(AccessData.IsDBNULL(t[0].VATPer, 0));
      }
      let VATBaseAmount = parseFloat(AccessData.IsDBNULL(SalesOrderLine001.VATBaseAmount, 0));
      let VATAmount = 0;
      let AmountIncludingVAT = 0;
      VATAmount = VATBaseAmount * vp / 100;
      AmountIncludingVAT = VATBaseAmount + VATAmount;
      setSalesOrderLine001((pre) => ({
        ...pre,
        [name]: v,
        ["VATPer"]: vp,
        ["VATAmount"]: VATAmount,
        ["AmountIncludingVAT"]: AmountIncludingVAT,
      }));
    }
    else if (name === "VATProdPostingGroup") {
      let v = AccessData.IsDBNULL(value, "");
      let p =await AccessData.GetVATPostingSetup(id, pw, AccessData.IsDBNULL(SalesOrderLine001.VATBusPostingGroup, ""), v);
      let vp = 0;
      if (p) {
        let t = p.value[0];
        vp = parseFloat(AccessData.IsDBNULL(t[0].VATPer, 0));
      }
      let VATBaseAmount = parseFloat(AccessData.IsDBNULL(SalesOrderLine001.VATBaseAmount, 0));
      let VATAmount = 0;
      let AmountIncludingVAT = 0;
      VATAmount = VATBaseAmount * vp / 100;
      AmountIncludingVAT = VATBaseAmount + VATAmount;
      setSalesOrderLine001((pre) => ({
        ...pre,
        [name]: v,
        ["VATPer"]: vp,
        ["VATAmount"]: VATAmount,
        ["AmountIncludingVAT"]: AmountIncludingVAT,
      }));
    }
    else {
      setSalesOrderLine001((prev) => ({
        ...prev,
        [name]: value,
      }));
    }




  };

  const HandlerPagination = (p, itemlist, type) => {
    if (type === 0) {
      NextPreviousList(p);
    }
  };

  

  useEffect(() => {
    setSalesOrderLine001(initSalesOrderLine001);
    (async () => {
      await GetListDef(1, docNo);
    })();
  }, []);
  return (
    <>
      <div className="flex flex-wrap items-center w-screen py-1 cursor-pointer">

        {parentRow.Status < 2 ? (
          <Button type={4} item={null} hide={false} HandleButtonClick={OpenModalAdd} params={{}}/>   
        ) : null}
        {itemSelect && parseInt(itemSelect.RowID) > 0 && parentRow.Status < 2 ? (
          <Button type={0} item={null} hide={false} title={"Chỉnh sửa dữ liệu"} HandleButtonClick={OpenModalEdit} params={{ bgstyle1: "bg-orange-300 hover:bg-orange-400", wh: "" }}
                                  icon={<RiEdit2Line size={18} color='#fff' />} />
        ) : null}

        {itemSelect && parseInt(itemSelect.RowID) > 0 && parentRow.Status < 2 ? (
          <Button type={0} item={null} hide={false} title={"Xóa dữ liệu"} HandleButtonClick={OpenModalDelete} params={{ bgstyle1: "bg-red-600 hover:bg-red-700", wh: "" }}
                                  icon={<IoIosTrash size={18} color='#fff' />} />
        ) : null}
        {itemSelect && parseInt(itemSelect.RowID) > 0 && (CreateShipment===false)? (
          <>
            <div className="w-5"></div>
            <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin đơn hàng treo' onClick={() => { OpenModal(111, "Danh sách đơn hàng treo", "", "", itemSelect); }}>
              <FaList size={14} color='#fff' />
            </div>
          </>
        ) : (null)}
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
            Title: ['Mã','Tên, quy cách','Tổng thanh toán','Số lượng','ĐVT','Slg khả dụng','Giá bán','Loại bán','Thành tiền','Chiết khấu (%)','Số tiền CK','Số tiền tính VAT','VAT (%)','Số tiền VAT','Nhóm VAT','Loại VAT','CT KM','Số lô','Hạn dùng','Mã NCC','Tên NCC','Mã kênh bán','Ghi chú','SLG chưa xuất','SLG đã xuất','Mã kho','Trạng thái'],
            Column: ['No','ItemName','AmountIncludingVAT','Quantity','UOMName','QuantityBase','UnitPrice','cDocumentType','Amount','LineDiscountPer','LineDiscountAmount','VATBaseAmount','VATPer','VATAmount','VATBusPostingGroup','VATProdPostingGroup','ServiceOrderNo','LotNo','ExpirationDate','PurchasingCode','VendorName','WorkTypeCode','Description3','QtytoShip','QuantityShipped','LocationCode','dStatus'],
            ColumnType: ['','','n|2','n|2','','n|2','n|2','','n|2','n|2','n|2','n|2','n|2','n|2','','','','','d','','','','','n|2','n|2','',''],
            ColumnClass: ['left-0 min-w-20 max-w-20','left-20 min-w-60 max-w-60','left-80 bg2Light2 font-bold','font-bold','','','','','','','','','','','','','','','','','','','','','','max-w-20',''],
            ColumnFormat: ['','','','','','','','','','','','','','','','','','','','','','','','','','',''],
            ReturnSumColumn: ['','','AmountIncludingVAT','Quantity','','','','','Amount','','LineDiscountAmount','VATBaseAmount','','VATAmount','','','','','','','','','','QtytoShip','QuantityShipped','',''],
            ColumnLookup: [],
            ListLookup: []
          }}
          ArrayStyleRow={{
            Column: ['DocumentType','DocumentType','DocumentType','>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status],
            Logic: ['=','=','=','=','=','=','=','=','=','='],
            ValueLogic: [1,2,3,2,3,4,5,7,104,100],
            Style: ['bg-yellow-100','bg-yellow-100','bg-orange-200','trSt2','trSt3','trSt100','trSt5','trSt6','trDeleted','trSt100']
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

export default SalesOrderLine001;
