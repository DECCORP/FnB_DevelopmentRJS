import { useEffect, useState } from "react";
import { debounce } from "lodash";
import * as Icons from "react-icons/bs";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../../Context/AppProvider";
// import { TextSearch } from "../../../../Common";
// import moment from "moment";

import {
  Body,
  Cell,
  Header,
  HeaderCell,
  HeaderRow,
  Row,
  Table,
} from "../../../../Common/Table";
import Pagination from "../../../../Views/Pagination/Pagination";
import AccessData from "../../../../../AccessData/AccessData";
import LineReadRow from "../../../../Features/ERP/SM/SalesBlanketOrderLine001/LineReadRow";
import LineAddNewRow from "../../../../Features/ERP/SM/SalesBlanketOrderLine001/LineAddNewRow";
import LineUpdateRow from "../../../../Features/ERP/SM/SalesBlanketOrderLine001/LineUpdateRow";
import LineDeleteRow from "../../../../Features/ERP/SM/SalesBlanketOrderLine001/LineDeleteRow";
import InputSearchList from "../../../../Views/RowInput/InputSearchList";
// import * as IconsMd from "react-icons/md";

function SalesBlanketOrderLine001({ PageRecord, docNo, MenuRoles, parentRow }) {
  const { id, pw } = useLocation().state.params.tb[0];
  const { setLoading } = useAppContext();
  const [textSearch, setTextSearch] = useState("");
  const [Page, setPage] = useState(1);
  const [listItem, setListItem] = useState([]);
  const [listItemFilter, setListItemFilter] = useState([]);
  const [frRecord, setFrRecord] = useState(0);
  const [toRecord, setToRecord] = useState(0);
  const [ListRecord, setListRecord] = useState(0);
  const [itemSelect, setItemSelect] = useState({});

  const ClickRow = (item) => {
    if (itemSelect === item) {
      setItemSelect([]);
    } else {
      setItemSelect(item);
    }
  };

  const GetListItem = async (p, docNo) => {
    // doc no is primary key
    //console.log('Doc No: ' + docNo);
    setLoading(true);
    setTextSearch("");
    let strSQL = `SELECT 
      a.[Document Type] [DocumentType],
      a.[Document No_] [DocumentNo],
      a.[Line No_] [LineNo],
      -- a.[Sell-to Customer No_] SelltoCustomerNo,
      -- a.[Type] [Type],
      a.[No_] [No],
      -- a.[Location Code] LocationCode,
      -- a.[Posting Group] PostingGroup,
      -- a.[Shipment Date] ShipmentDate,
      a.[Description] Description,
      a.[Description 2] Description2,
      a.[Unit of Measure] UnitofMeasure,
      a.[Quantity] Quantity,
      -- a.[Outstanding Quantity] OutstandingQuantity,
      a.[Qty_ to Invoice] QtytoInvoice,
      -- a.[Qty_ to Ship] QtytoShip,
      -- a.[Unit Price] UnitPrice,
      a.[Unit Price] UnitPrice,
      -- a.[Unit Cost (LCY)] UnitCostLCY,
      -- a.[VAT %] VATPer,
      a.[Line Discount %] LineDiscountPer,
      a.[Line Discount Amount] LineDiscountAmount,
      a.[Amount] Amount,
      a.[Amount Including VAT] AmountIncludingVAT,
      -- a.[Allow Invoice Disc_] AllowInvoiceDisc,
      -- a.[Gross Weight] GrossWeight,
      -- a.[Net Weight] NetWeight,
      -- a.[Units per Parcel] UnitsperParcel,
      -- a.[Unit Volume] UnitVolume,
      -- a.[Appl_-to Item Entry] AppltoItemEntry,
      -- a.[Customer Price Group] CustomerPriceGroup,
      -- a.[Job No_] JobNo,
      -- a.[Appl_-to Job Entry] AppltoJobEntry,
      -- a.[Phase Code] PhaseCode,
      -- a.[Task Code] TaskCode,
      -- a.[Step Code] StepCode,
      -- a.[Job Applies-to ID] JobAppliestoID,
      -- a.[Apply and Close (Job)] ApplyandCloseJob,
      -- a.[Work Type Code] WorkTypeCode,
      -- a.[Outstanding Amount] OutstandingAmount,
      -- a.[Qty_ Shipped Not Invoiced] QtyShippedNotInvoiced,
      -- a.[Shipped Not Invoiced] ShippedNotInvoiced,
      -- a.[Quantity Shipped] QuantityShipped,
      a.[Quantity Invoiced] QuantityInvoiced,
      -- a.[Shipment No_] ShipmentNo,
      -- a.[Shipment Line No_] ShipmentLineNo,
      -- a.[Profit %] ProfitPer,
      -- a.[Bill-to Customer No_] BillToCustomerNo,
      -- a.[Inv_ Discount Amount] InvDiscountAmount,
      -- a.[Purchase Order No_] PurchaseOrderNo,
      -- a.[Purch_ Order Line No_] PurchOrderLineNo,
      -- a.[Drop Shipment] DropShipment,
      -- a.[Gen_ Bus_ Posting Group] GenBusPostingGroup,
      -- a.[Gen_ Prod_ Posting Group] GenProdPostingGroup,
      -- a.[VAT Calculation Type] VATCalculationType,
      -- a.[Transaction Type] TransactionType,
      -- a.[Transport Method] TransportMethod,
      -- a.[Attached to Line No_] AttachedToLineNo,
      -- a.[Exit Point] ExitPoint,
      -- a.[Area] Area,
      -- a.[Transaction Specification] TransactionSpecification,
      -- a.[Tax Area Code] TaxAreaCode,
      -- a.[Tax Liable] TaxLiable,
      -- a.[Tax Group Code] TaxGroupCode,
      a.[VAT Bus_ Posting Group] VATBusPostingGroup,
      a.[VAT Prod_ Posting Group] VATProdPostingGroup,
      -- a.[Currency Code] CurrencyCode,
      -- a.[Outstanding Amount (LCY)] OutstandingAmountLCY,
      -- a.[Shipped Not Invoiced (LCY)] ShippedNotInvoicedLCY,
      -- a.[Reserve] Reserve,
      -- a.[Blanket Order No_] BlanketOrderNo,
      -- a.[Blanket Order Line No_] BlanketOrderLineNo,
      a.[VAT Amount] VATAmount,
      -- a.[Unit Cost] UnitCost,
      a.[Status] Status,
      -- a.[Line Amount] LineAmount,
      a.[VAT Base Amount] VATBaseAmount,
      -- a.[Inv_ Disc_ Amount to Invoice] InvDiscAmountToInvoice,
      -- a.[VAT Identifier] VATIdentifier,
      -- a.[IC Partner Ref_ Type] ICPartnerRefType,
      -- a.[IC Partner Reference] ICPartnerReference,
      -- a.[Variant Code] VariantCode,
      -- a.[Lot No_] LotNo,
      -- a.[Qty_ per Unit of Measure] QtyPerUnitOfMeasure,
      -- a.[Planned] Planned,
      -- a.[Unit of Measure Code] UnitOfMeasureCode,
      -- a.[Quantity (Base)] QuantityBase,
      -- a.[Outstanding Qty_ (Base)] OutstandingQtyBase,
      -- a.[Qty_ to Invoice (Base)] QtyToInvoiceBase,
      -- a.[Qty_ to Ship (Base)] QtyToShipBase,
      -- a.[Qty_ Shipped Not Invd_ (Base)] QtyShippedNotInvdBase,
      -- a.[Qty_ Shipped (Base)] QtyShippedBase,
      -- a.[Qty_ Invoiced (Base)] QtyInvoicedBase,
      -- a.[FA Posting Date] FAPostingDate,
      -- a.[Depreciation Book Code] DepreciationBookCode,
      -- a.[Depr_ until FA Posting Date] DeprUntilFAPostingDate,
      -- a.[Duplicate in Depreciation Book] DuplicateInDepreciationBook,
      -- a.[Use Duplication List] UseDuplicationList,
      -- a.[Responsibility Center] ResponsibilityCenter,
      -- a.[Out-of-Stock Substitution] OutOfStockSubstitution,
      -- a.[Originally Ordered No_] OriginallyOrderedNo,
      -- a.[Originally Ordered Var_ Code] OriginallyOrderedVarCode,
      -- a.[Cross-Reference No_] CrossReferenceNo,
      -- a.[Unit of Measure (Cross Ref_)] UnitOfMeasureCrossRef,
      -- a.[Cross-Reference Type] CrossReferenceType,
      -- a.[Cross-Reference Type No_] CrossReferenceTypeNo,
      -- a.[Item Category Code] ItemCategoryCode,
      -- a.[Nonstock] Nonstock,
      a.[Purchasing Code] PurchasingCode,
      -- a.[Product Group Code] ProductGroupCode,
      -- a.[Special Order] SpecialOrder,
      -- a.[Special Order Purchase No_] SpecialOrderPurchaseNo,
      -- a.[Special Order Purch_ Line No_] SpecialOrderPurchLineNo,
      -- a.[Completely Shipped] CompletelyShipped,
      -- a.[Requested Delivery Date] RequestedDeliveryDate,
      -- a.[Promised Delivery Date] PromisedDeliveryDate,
      -- a.[Shipping Time] ShippingTime,
      -- a.[Outbound Whse_ Handling Time] OutboundWhseHandlingTime,
      -- a.[Planned Delivery Date] PlannedDeliveryDate,
      -- a.[Planned Shipment Date] PlannedShipmentDate,
      -- a.[Shipping Agent Code] ShippingAgentCode,
      -- a.[Shipping Agent Service Code] ShippingAgentServiceCode,
      -- a.[Allow Item Charge Assignment] AllowItemChargeAssignment,
      -- a.[Return Qty_ to Receive] ReturnQtyToReceive,
      -- a.[Return Qty_ to Receive (Base)] ReturnQtyToReceiveBase,
      -- a.[Return Qty_ Rcd_ Not Invd_] ReturnQtyRcdNotInvd,
      -- a.[Ret_ Qty_ Rcd_ Not Invd_(Base)] RetQtyRcdNotInvdBase,
      -- a.[Return Rcd_ Not Invd_] ReturnRcdNotInvd,
      -- a.[Return Rcd_ Not Invd_ (LCY)] ReturnRcdNotInvdLCY,
      -- a.[Return Qty_ Received] ReturnQtyReceived,
      -- a.[Return Qty_ Received (Base)] ReturnQtyReceivedBase,
      -- a.[Appl_-from Item Entry] ApplFromItemEntry,
      -- a.[Service Contract No_] ServiceContractNo,
      -- a.[Service Order No_] ServiceOrderNo,
      -- a.[Service Item No_] ServiceItemNo,
      -- a.[Appl_-to Service Entry] ApplToServiceEntry,
      -- a.[Service Item Line No_] ServiceItemLineNo,
      -- a.[Serv_ Price Adjmt_ Gr_ Code] ServPriceAdjmtGrCode,
      -- a.[BOM Item No_] BOMItemNo,
      -- a.[Return Receipt No_] ReturnReceiptNo,
      -- a.[Return Receipt Line No_] ReturnReceiptLineNo,
      -- a.[Return Reason Code] ReturnReasonCode,
      -- a.[Allow Line Disc_] AllowLineDisc,
      -- a.[Customer Disc_ Group] CustomerDiscGroup,
      -- a.[SalesPerson Code] SalesPersonCode,
      -- a.[Bin Code] BinCode,
      -- a.[Expiration Date] ExpirationDate,
      -- a.[Experiment No_] ExperimentNo,
      -- a.[Usage %] UsagePer,
      -- a.[No_ 2] No2,
      -- a.[Unit Price (Base)] UnitPriceBase,
      -- a.[Campaign No_] CampaignNo,
      -- a.[Commission %] CommissionPer,
      -- a.[Payment No_] PaymentNo,
      -- a.[Duration] Duration,
      -- a.[Attachment No_] AttachmentNo,
      -- a.[Difficulty Level] DifficultyLevel,
      -- a.[Score] Score,
      -- a.[Reason Code] ReasonCode,
      -- a.[Free of Purchase Account] FreeOfPurchaseAccount,
      -- a.[Custom No_] CustomNo,
      -- a.[Custom Date] CustomDate,
      -- a.[Customer Quote No_] CustomerQuoteNo,
      -- a.[Recipient No_] RecipientNo,
      -- a.[Scrap Percent] ScrapPercent,
      -- a.[Stock Calculation Type] StockCalculationType,
      -- a.[Tolerance %] TolerancePer,
      a.[Description 3] Description3,
      -- a.[Date of Manuf_ Finish] DateOfManufFinish,
      -- a.[Item Specification] ItemSpecification,
      -- a.[Item Type] ItemType,
      -- a.[Indirect Cost %] IndirectCostPer,
      -- a.[Roll Length] RollLength,
      -- a.[Quantity of Sample] QuantityOfSample,
      -- a.[Production Plan No_] ProductionPlanNo,
      -- a.[Production Place] ProductionPlace,
      -- a.[Standard Code] StandardCode,
      a.[Item Name] ItemName,
      -- a.[Order Line No_] OrderLineNo,
      -- a.[Date of Manufacture] DateOfManufacture,
      -- a.[Unit Price (LCY)] UnitPriceLCY,
      -- a.[Amount (LCY)] AmountLCY,
      -- a.[Quantity 1] Quantity1,
      -- a.[Quantity 2] Quantity2,
      -- a.[Quantity 3] Quantity3,
      -- a.[No_ 3] No3,
      -- a.[ABC] ABC,
      -- a.[Sale off hold] SaleOffHold,
      -- a.[Sale off percent] SaleOffPercent,
      -- a.[Customer Destination] CustomerDestination,
      -- a.[Design No_] DesignNo,
      -- a.[Batch No_] BatchNo,
      a.[RowID] RowID, i.[Name] FItemName,i.[Description 2] FDescription2,i.[Description] FDescription3,
      i.[Durability] Fdurability,i.[Item Group 1] FNhomkho,m.Name FManufacturer
      FROM dbo.[Sales Blanket Order Line] a
      LEFT JOIN [DataIntLookup] d ON a.[Status] = d.[Code] and d.[Type] = 97 AND d.[YourReference] = 'SalesBlkOrderStatus'
      LEFT JOIN [Item] i ON a.[No_]=i.[No_] LEFT JOIN [Manufacturer] m ON i.[Manufacturer Code] = m.Code,0 FValueQuantity,d.[Description] AS [dStatus]
      WHERE a.[Document No_] = N'${docNo}'
    `; 
    let h = await AccessData.GetDataTable(id, pw, strSQL);
    if (!h || !h.value || !Array.isArray(h.value) || h.value.length === 0) {
      console.error("Invalid data structure returned:", h);
      return; // Ngừng xử lý nếu dữ liệu không hợp lệ
    }

    if (h) {
      let list = h.value[0];
      //console.log("Dữ liệu lấy từ cơ sở dữ liệu: ", list);
      let fp = 0;
      if (p <= 1) {
        fp = 0;
        setPage(1);
      } else {
        fp = p - 1;
        setPage(p);
      }

      let list2 = list.filter(
        (item, i) => i >= fp * PageRecord && i < PageRecord * p
      );
      setListItem(list); //full list
      setListItemFilter(list2); //the list is displayed
      setListRecord(list.length); // length of the list
      setFrRecord(parseInt(fp * PageRecord + 1)); //index of first element
      let tr = parseInt(PageRecord * p);
      if (tr > list.length) {
        tr = list.length;
      }
      setToRecord(tr); // index of last element
    }
    setLoading(false);
  };

  const NextPreviousList = (p) => {
    setLoading(true);
    let fp = p - 1;
    if (PageRecord * p > listItem.length) {
      fp = Math.ceil(listItem.length / PageRecord) - 1;
      p = listItem.length / PageRecord;
    }
    if (fp < 0) {
      fp = 0;
      p = 1;
    }
    setPage(p);
    let list2 = listItem.filter(
      (item, i) => i >= fp * PageRecord && i < PageRecord * p
    );
    setListItemFilter(list2);
    setFrRecord(parseInt(fp * PageRecord + 1));
    let tr = parseInt(PageRecord * p);
    if (tr > listItem.length) {
      tr = listItem.length;
    }
    setToRecord(tr);
    setLoading(false);
  };

  // const searchList = (e) => {
  //   const text = e.target.value;
  //   setTextSearch(text);
  //   let fp = Page - 1;
  //   if (text) {
  //     const newData = listItem.filter((item) => {
  //       let te = ";";
  //       Object.keys(item).forEach((x) => {
  //         te += item[x] + ";";
  //       });
  //       te = te.toString().toLowerCase();
  //       let textData = text.replaceAll("%", ".*").toLowerCase();

  //       let regex = new RegExp(textData);
  //       return regex.test(te) === true;
  //     });
  //     setListItemFilter(newData);
  //     setListRecord(newData.length);
  //     setFrRecord(parseInt(fp * PageRecord + 1));
  //     let tr = parseInt(PageRecord * Page);
  //     if (tr > newData.length) {
  //       tr = newData.length;
  //     }
  //     setToRecord(tr);
  //   } else {
  //     setListItemFilter(listItem);
  //     setListRecord(listItem.length);
  //     setFrRecord(parseInt(fp * PageRecord + 1));
  //     let tr = parseInt(PageRecord * Page);
  //     if (tr > listItem.length) {
  //       tr = listItem.length;
  //     }
  //     setToRecord(tr);
  //   }
  // };
  const HandlerPagination = (p, itemlist, type) => {
    if (type === 0) {
      NextPreviousList(p);
    }
  };
  const ResetValueColumn = () => {
    setItemSelect([]);
  }
  useEffect(() => {
    GetListItem(1, docNo);
  }, [docNo]);
  return (
    <>
      <div className="flex flex-wrap items-center w-full py-1 cursor-pointer">
        <div
          className="divbutonH bg-[#0F3ED5]"
          title="Reload dữ liệu"
          onClick={debounce(() => {
            GetListItem(1, docNo);
          }, 500)}
        >
          <Icons.BsArrowClockwise size={18} color="#fff" />
        </div>

        {parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1 ? (
          <LineAddNewRow
            ResetValueColumn={ResetValueColumn}
            GetListItem={GetListItem}
            Page={Page}
            parentRow={parentRow}
            docNo={docNo}
          />
        ) : null}


        {parseInt(itemSelect.RowID) > 0 &&
          (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
          <LineUpdateRow
            ResetValueColumn={ResetValueColumn}
            GetListItem={GetListItem}
            PageF={Page}
            parentRow={parentRow}
            itemSelect={itemSelect}
          />
        ) : null}



        {parseInt(itemSelect.RowID) > 0 &&
          (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
          <LineDeleteRow
            ResetValueColumn={ResetValueColumn}
            GetListItem={GetListItem}
            PageF={Page}
            itemSelect={itemSelect}
            docNo={docNo}

          />
        ) : null}


        {parseInt(itemSelect.RowID) > 0 &&
          (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
          <LineReadRow itemSelect={itemSelect} />
        ) : null}

        <div className="flex ml-auto">
                  <InputSearchList type={0} listDef={listItem} setListDefFilter={setListItemFilter} PageF={Page}
                                  setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
          {/* <TextSearch1 value={textSearch} onChange={searchList} /> */}
        </div>
      </div>
      <div className="h-[300px] w-screen overflow-auto pb-1">
        <Table>
          <Header>
            <HeaderRow>
              <HeaderCell>Mã</HeaderCell>
              <HeaderCell>Số lượng</HeaderCell>
              <HeaderCell>Tên hàng hóa</HeaderCell>
              <HeaderCell>Hoạt chất</HeaderCell>
              <HeaderCell>Hàm lượng/ nồng độ</HeaderCell>
              <HeaderCell>Quy cách</HeaderCell>
              <HeaderCell>Nhóm kho</HeaderCell>
              <HeaderCell>Nhà sản xuất</HeaderCell>
              <HeaderCell>Giá bán</HeaderCell>
              <HeaderCell>ĐVT</HeaderCell>
              <HeaderCell>Tên NCC</HeaderCell>
              {/* <HeaderCell>Số lượng tồn</HeaderCell> */}
              <HeaderCell>Số tiền</HeaderCell>
              <HeaderCell>% chiết khấu</HeaderCell>
              <HeaderCell>Số tiền chiết khấu</HeaderCell>
              <HeaderCell>Nhóm VAT</HeaderCell>
              <HeaderCell>Loại VAT</HeaderCell>
              <HeaderCell>Số tiền tính VAT</HeaderCell>
              <HeaderCell>Số tiền VAT</HeaderCell>
              <HeaderCell>Loại bán</HeaderCell>
              <HeaderCell>Ghi chú</HeaderCell>
              <HeaderCell>Số tiền gồm VAT</HeaderCell>
              <HeaderCell>SLG dự chuyển</HeaderCell>
              <HeaderCell>SLG đã chuyển</HeaderCell>
              <HeaderCell>Trạng thái</HeaderCell>
            </HeaderRow>
          </Header>
          <Body>

            {/* <Row className="bg-[#FFFFFF] text-[#000000]" onClick={() => { ClickRow({ RowID: 1 }); }}>
              <Cell>1</Cell>
            </Row> */}

            {listItemFilter &&
              listItemFilter.map((item, i) => {
                let cs = "";
                let st = parseInt(item.Status);
                switch (st) {
                  //BackColor:Window, ForeColor:WindowText
                  case 1: cs = "bg-[#FFFFFF] text-[#000000]"; break;
                  //BackColor:PapayaWhip, ForeColor:WindowText
                  case 2: cs = "bg-[#FFEFD5] text-[#000000]"; break;
                  //BackColor:PaleGreen, ForeColor:WindowText
                  case 3: cs = "bg-[#98FB98] text-[#000000]"; break;
                  //BackColor:PaleTurquoise, ForeColor:WindowText
                  case 4: cs = "bg-[#AFEEEE] text-[#000000]"; break;
                  //BackColor:ControlLight, ForeColor:WindowText
                  case 5: cs = "bg-[#E3E3E3] text-[#000000]"; break;
                  default: cs = "";
                }
                if (item.RowID === itemSelect.RowID) {
                  cs = "trSelect";
                }
                return (
                  <Row
                    className={`${cs}`}
                    key={i}
                    onClick={() => {
                      ClickRow(item);
                    }}
                  >
                    <Cell>{item.No}</Cell>
                    <Cell>{AccessData.FormatCurrency(item.Quantity, 2, ',')}</Cell>
                    <Cell>{item.FItemName}</Cell>
                    <Cell>{item.FDescription2}</Cell>
                    <Cell>{item.FDescription3}</Cell>
                    <Cell>{item.Fdurability}</Cell>
                    <Cell>{item.FNhomkho}</Cell>
                    <Cell>{item.FManufacturer}</Cell>
                    <Cell>{item.UnitPrice}</Cell>
                    <Cell>{item.UnitofMeasure}</Cell>
                    <Cell>{item.PurchasingCode}</Cell>
                    {/* <Cell>{AccessData.FormatCurrency(item.FValueQuantity, 2, ',')}</Cell> */}
                    <Cell>{AccessData.FormatCurrency(item.Amount, 2, ',')}</Cell>
                    <Cell>{AccessData.FormatCurrency(item.LineDiscountPer, 2, ',')}</Cell>
                    <Cell>{AccessData.FormatCurrency(item.LineDiscountAmount, 2, ',')}</Cell>
                    <Cell>{item.VATBusPostingGroup}</Cell>
                    <Cell>{item.VATProdPostingGroup}</Cell>
                    <Cell>{AccessData.FormatCurrency(item.VATBaseAmount, 2, ',')}</Cell>
                    <Cell>{AccessData.FormatCurrency(item.VATAmount, 2, ',')}</Cell>
                    <Cell>{item.DocumentType + '.' + item.cDocumentType}</Cell>
                    <Cell>{item.Description3}</Cell>
                    <Cell>{AccessData.FormatCurrency(item.AmountIncludingVAT, 2, ',')}</Cell>
                    <Cell>{AccessData.FormatCurrency(item.QtytoInvoice, 2, ',')}</Cell>
                    <Cell>{AccessData.FormatCurrency(item.QuantityInvoiced, 2, ',')}</Cell>
                    <Cell>{item.dStatus}</Cell>

                  </Row>
                );
              })}
          </Body>
        </Table>
      </div>
      <div className="flex flex-wrap items-center w-screen py-1">
        <div className="flex ml-auto">
          <Pagination
            type={0}
            HandlerPagination={HandlerPagination}
            listpage={{
              Listtype: 0,
              List: listItem,
              ListRecord: ListRecord,
              frRecord: frRecord,
              toRecord: toRecord,
              PageF: Page,
            }}
            params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }}
          />
        </div>
      </div>
    </>
  );
}

export default SalesBlanketOrderLine001;
