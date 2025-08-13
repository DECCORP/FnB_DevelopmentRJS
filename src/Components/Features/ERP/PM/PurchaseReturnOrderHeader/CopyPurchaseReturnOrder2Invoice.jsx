import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Button from "../../../../Views/Button/Button";
import { strTypePOI } from "../../../../../SQLQueries/PurchaseOrderLine001Queries";
import RowInput from "../../../../Views/RowInput/RowInput";
import moment from "moment";
//import CurrencyInput from "react-currency-input-field";
import { useEffect, useState } from "react";
import { GrClose } from "react-icons/gr";
import { debounce } from "lodash";

function CopyPurchaseReturnOrder2Invoice({ itemSelect, GetListDef,RollBackMainPage, PageF }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql,UserID: userID } = location.state.params.tb[0];

  const n = moment(new Date()).format('YYYY-MM-DD');
  const [param, setParam] = useState({
    FVendorNo: "",
    FVendorName: "",
    FDocumentNo: "",
    FDescription: "",
    FPostingDate: n,
    FDocumentDate: n,
    FFExternalDocumentNo:"",
  });
  const ResetColumnValue = async () => {
    setParam((pre) => ({
      ...pre,
      FVendorNo: AccessData.IsDBNULL(itemSelect.PaytoVendorNo_, ""),
      FVendorName: AccessData.IsDBNULL(itemSelect.PaytoVendorName, ""),
      FDocumentNo: AccessData.IsDBNULL(itemSelect.No_, ""),
      FDescription: "",
      FPostingDate: n,
      FDocumentDate: n,
      FFExternalDocumentNo:"",
    }));
  }
  const HandlerRowInputChange = (value, type, item) => {
    if (type === 1) {
      if (item) {
        setParam((pre) => ({
          ...pre,
          FVendorNo: AccessData.IsDBNULL(value, ""),
          FVendorName: AccessData.IsDBNULL(item.item.Name, ""),
        }));
      }
    } else if (type === 2) {
      setParam((pre) => ({
        ...pre,
        FFExternalDocumentNo: AccessData.IsDBNULL(value, "")
      }));
    } else if (type === 3) {
      setParam((pre) => ({
        ...pre,
        FDocumentDate: moment(value).format("yyyy-MM-DD")
      }));
    }
    else if (type === 6) {
      setParam((pre) => ({
        ...pre,
        FDescription: AccessData.IsDBNULL(value, "")
      }));
    }
    else if (type === 5) {
      if (listItem) {
        let list = listItem;
        let OrderQ = parseFloat(item.LotQuantity);
        let OrderQRed = parseFloat(item.QuantityInvoiced);
        if (OrderQ < OrderQRed + parseFloat(value)) {
          setNotic({
            result: "warning",
            message: `Bạn đã nhập vượt số lượng còn lại ${AccessData.FormatCurrency(parseFloat(OrderQ - OrderQRed), 2, ",")}`,
          });
          setListItem(list.map((item2) =>
            item2 === item ? { ...item2, QtytoInvoice: 0 } : item2
          ));
        } else {
          setListItem(list.map((item2) =>
            item2 === item ? { ...item2, QtytoInvoice: parseFloat(value) } : item2
          ));
        }
      }
    }
  }

  //const tbLine = "Purchase Return Order Line";
  const handleSubmit = async () => {
    setLoading(true);
    let code = "";
    let ms = "";
    if(!itemSelect || itemSelect.No_==="" || itemSelect.RowID<1){
      ms="Lỗi bạn chưa chọn dữ liệu để chuyển hóa đơn";
    }else if(itemSelect.Status < 6 || itemSelect.Status > 7 || itemSelect.Receive !== 1 || itemSelect.Invoice===1){
      ms="Lỗi trạng thái đơn hàng không thể chuyển hóa đơn";
    }
    let newdt = listItem.filter((item)=>{
      return item.QtytoInvoice>0;
    });
    if(newdt?.length < 1){
       ms= `Bạn chưa khai báo số lượng chi tiết để chuyển hóa đơn`;
    }
    if(ms !== "") {
      setNotic({
        result: "error",
        message: ms,
      });
      setLoading(false);
      return { status: "error" };
    }
    else{
      let jsondata = JSON.stringify(newdt);
      let h = await AccessData.APICopyPurchaseReturnOrder2Invoice(idsql, pwsql, param.FDocumentNo,param.FVendorNo,param.FFExternalDocumentNo,param.FDescription,param.FPostingDate,param.FDocumentDate,jsondata,userID);
      if (h) {
        code = h.code[0];
        ms = h.message[0];
      }
      if (code === 100 || code === 200) {
        //await ReloadDataSelected(itemSelect.No_);
        await GetListDef(PageF);
        await RollBackMainPage();
        setNotic({
          result: "success",
          message: `Bạn đã chuyển hóa đơn ${itemSelect.No_} thành công`,
        });
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: ms,
        });
        setLoading(false);
      }
    }
  };

  const OpenForm = async () => {
    await ResetColumnValue();
    OpenModal(1, `Chuyển hóa đơn mua hàng #${itemSelect.No}`, "", "", null);
  }
  const [showModal, setShowModal] = useState(false);
  const [typeModal, setTypeModal] = useState('');
  const [typeWModal, setTypeWModal] = useState('');
  const [titleModal, setTitleModal] = useState('');
  
  const OpenModal = async (type, title, content, typeW, item) => {
    if (type !== "d") {
      setShowModal(true);
      setTypeModal(type);
      setTitleModal(title);
      setTypeWModal(typeW.toLowerCase());
    }
    if (type === 1) {
      await ResetColumnValue();
      await GetListItem(itemSelect.No_);
      let h = await AccessData.GetListVendor(idsql, pwsql, "");
      if (h) {
        setListVendor(h.value[0]);
      }
    }
  }
  const CloseModal = () => {
    setShowModal(false);
    setTypeModal('');
    setTitleModal('');
    setTypeWModal('');
  }
  const ReturnModal = () => {
    if (typeModal === 1) {
      return (
        <div className="modaldiv3">
          <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
            <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
            <button className="btnCloseModal"
              onClick={() => { CloseModal(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
            </button>
          </div>
          <div className="relative flex h-[calc(100vh-120px)] overflow-x-auto py-3 items-start justify-start w-[calc(100vw-20px)] flex-wrap px-1">
            <div className='flex flex-row flex-wrap items-start justify-start mb-2 w-full'>
              <RowInput valueinput={param.FVendorNo} List={listVendor} type={0} params={{
                readOnly: false, showSearch: true, allowClear: false, type: 1, kind: "selectwitem", id: "FFRowInput1", mode: "",
                title: "Công nợ NCC", require: " (*)", bgstyle1: "div4", bgstyle2: "w-1/3 pl-2 flex flex-row self-center", titlestyle: "", bgstyle3: "w-2/3", borderfull: "", inputstyle: ""
              }} HandlerChange={HandlerRowInputChange} />
              <RowInput valueinput={param.FFExternalDocumentNo} List={null} type={0} params={{
                readOnly: false, showSearch: true, allowClear: false, type: 2, kind: "input", id: "FFRowInput2", mode: "",
                title: "Hóa đơn VAT", require: " (*)", bgstyle1: "div4", bgstyle2: "w-1/3 pl-2 flex flex-row self-center", titlestyle: "", bgstyle3: "w-2/3", borderfull: "border rounded-md", inputstyle: ""
              }} HandlerChange={HandlerRowInputChange} />
              <RowInput valueinput={param.FDocumentDate} List={null} type={0} params={{
                readOnly: false, showSearch: true, allowClear: false, type: 3, kind: "date", id: "FFRowInput3", mode: "",
                title: "Ngày hóa đơn", bgstyle1: "div4", bgstyle2: "w-1/3 pl-2 flex flex-row self-center", titlestyle: "", bgstyle3: "w-2/3", borderfull: "border rounded-md", inputstyle: ""
              }} HandlerChange={HandlerRowInputChange} />
              <RowInput valueinput={param.FPostingDate} List={null} type={0} params={{
                readOnly: true, showSearch: true, allowClear: false, type: 4, kind: "date", id: "FFRowInput4", mode: "",
                title: "Ngày ghi sổ", bgstyle1: "div4", bgstyle2: "w-1/3 pl-2 flex flex-row self-center", titlestyle: "", bgstyle3: "w-2/3", borderfull: "border rounded-md", inputstyle: ""
              }} HandlerChange={HandlerRowInputChange} />
              <RowInput valueinput={param.FDescription} List={null} type={0} params={{
                readOnly: false, showSearch: true, allowClear: false, type: 6, kind: "textarea", id: "FFRowInput5", mode: "",
                title: "Ghi chú", bgstyle1: "div4", bgstyle2: "w-1/3 pl-2 flex flex-row self-center", titlestyle: "", bgstyle3: "w-2/3", borderfull: "border rounded-md", inputstyle: ""
              }} HandlerChange={HandlerRowInputChange} />
            </div>
            <div className='flex flex-row flex-wrap items-start justify-start mb-2 w-full h-[calc(100vh-280px)] overflow-auto'>
              <table className="w-full table-auto">
                <thead className="sticky top-0">
                  <tr>
                    <th className='colnowrap'></th>
                    <th className='colnowrap'>Mã hàng</th>
                    <th className='colnowrap'>Tên hàng hóa</th>
                    <th className='colnowrap'>Loại</th>
                    <th className='colnowrap'>ĐVT</th>
                    <th className='colnowrap'>Số lô</th>
                    <th className='colnowrap'>Hạn dùng</th>
                    <th className='colnowrap'>Số lượng</th>
                    <th className='colnowrap'>Slg đã tạo</th>
                    <th className='colnowrap'>Slg đã nhập kho</th>
                    <th className='colnowrap'>Slg tạo hóa đơn</th>
                  </tr>
                </thead>
                <tbody>
                  {listItem &&
                    listItem.map((item, i) => {
                      let cs = '';
                      let DocType = AccessData.IsDBNULL(item.DocumentType, 0);
                      let QtytoInvoice = parseFloat(item.QtytoInvoice);
                      if (QtytoInvoice > 0) {
                        cs = "bg-green-100 text-blue-800";
                      }
                      let DesType = "";
                      for (let i = 0; i < ListDocumentType.length; i++) {
                        if (parseInt(ListDocumentType[i].value) === parseInt(DocType)) {
                          DesType = ListDocumentType[i].label;
                          break;
                        }
                      }
                      let QuantityInvoiced = parseFloat(item.QuantityInvoiced);
                      let rq = parseFloat(item.QtytoInvoice);
                      return (
                        <tr className={`${cs} `} key={i} onClick={() => { }}>
                          <td className={`w-10 min-w-10`}>{i + 1}</td>
                          <td className='colnowrap'>{AccessData.IsDBNULL(item.No, '')}</td>
                          <td className='colnowrap'>{AccessData.IsDBNULL(item.ItemName, '')}</td>
                          <td className='colnowrap'>{AccessData.IsDBNULL(DesType, '')}</td>
                          <td className='colnowrap'>{AccessData.IsDBNULL(item.UOMName, '')}</td>
                          <td className='colnowrap'>{AccessData.IsDBNULL(item.LotNo, '')}</td>
                          <td className='colnowrap'>{moment(item.ExpirationDate).format("DD/MM/yyyy")}</td>
                          <td className='colnowrap text-right'>{AccessData.FormatCurrency(rq, 2, ",")}</td>
                          <td className='colnowrap text-right'>{AccessData.FormatCurrency(QuantityInvoiced, 2, ",")}</td>
                          <td className='colnowrap text-right'>{AccessData.FormatCurrency(item.QuantityReceived, 2, ",")}</td>
                          <td className='colnowrap text-right font-bold bg2Light2'>
                            {AccessData.FormatCurrency(item.QtytoInvoice, 2, ",")}
                            {/* <CurrencyInput readOnly={false} className={`appearance-none w-full px-1 font-bold outline-0 text-right text-sm text-red-600 bg-transparent border-gray-400 border-b`}
                              value={QtytoInvoice} decimalsLimit={2} disabled={true}
                              onValueChange={(value, name, values) => { HandlerRowInputChange(value, 5, item); }} /> */}
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>
          <div className="footerModal">
            <div className="flex flex-row items-center justify-center w-full">
              {/* {parseInt(RowID) > 0 &&  typeModal === 2 ? ( */}
              <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-5 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                type="button" onClick={debounce(() => { handleSubmit(); }, 500)}>
                Chuyển hóa đơn
              </button>
              {/* ) : (null)} */}
            </div>
          </div>
        </div>
      );
    }
  }
  const [listItem, setListItem] = useState([]);
  const ListDocumentType = strTypePOI;
  const GetListItem = async (docno) => {
    setLoading(true);
    let strSQL = `
              SELECT a.[Document Type] [DocumentType]
              ,a.[Document No_] DocumentNo
              ,a.[Line No_] [LineNo]
              ,a.[No_] [No]
              ,a.[Description] [Description]
              ,a.[Unit of Measure] UnitofMeasure
              ,a.[Quantity] Quantity
              ,a.[Qty_ to Receive] QtytoReceive
              ,a.[VAT %] VATPer
              ,a.[Amount] Amount
              ,a.[Amount Including VAT] AmountIncludingVAT
              ,a.[Quantity Received] QuantityReceived
              ,a.[VAT Bus_ Posting Group] VATBusPostingGroup
              ,a.[VAT Prod_ Posting Group] VATProdPostingGroup
              ,a.[VAT Amount] VATAmount
              ,a.[Unit Cost] UnitCost
              ,a.[Status] [Status]
              ,a.[VAT Base Amount] VATBaseAmount
              ,a.[Use Duplication List] UseDuplicationList
              ,a.[Purchasing Code] PurchasingCode
              ,i.[Name] ItemName
              ,a.[RowID] RowID
              ,a.[Unit Average] UnitAverage
              ,v.[Name] [VendorName]
              ,u.[Description] [UOMName]
              ,a.[Cross-Reference No_] CrossReferenceNo
              ,a.[Amt_ Rcd_ Not Invoiced (LCY)] AmtRcdNotInvoicedLCY
              ,a.[Amt_ Rcd_ Not Invoiced] AmtRcdNotInvoiced
              ,a.[Indirect Cost %] IndirectCostPer
              ,a.[Line Amount] LineAmount
              ,a.[Unit Cost (LCY)] UnitCostLCY
              ,a.[Outstanding Amount (LCY)] OutstandingAmountLCY
              ,a.[Outstanding Amount] OutstandingAmount
              ,a.[Qty_ per Unit of Measure] QtyperUnitofMeasure                            
              ,(a.[Quantity]-a.[Quantity Invoiced]) QtytoInvoice
              ,a.[Quantity Invoiced] QuantityInvoiced                            
              ,a.[Return Qty_ Shipped] ReturnQtyShipped
              ,a.[Return Qty_ Shipped (Base)] ReturnQtyShippedBase
              ,a.[Lot No_] LotNo
              ,a.[Expiration Date] ExpirationDate
              ,a.[Variant Code] VariantCode
              ,a.[Line Discount Amount] LineDiscountAmount
              --,a.[Return Qty_ to Ship] ReturnQtytoShip
              --,a.[Return Qty_ to Ship (Base)] ReturnQtytoShipBase
              -- ,a.[Buy-from Vendor No_] BuyfromVendorNo
              -- ,a.[Type] [Type]
              -- ,a.[Location Code] LocationCode
              -- ,a.[Posting Group] PostingGroup
              -- ,a.[Expected Receipt Date] ExpectedReceiptDate
              -- ,a.[Description 2] Description2
              -- ,a.[Outstanding Quantity] OutstandingQuantity
              -- ,a.[Direct Unit Cost] DirectUnitCost
              -- ,a.[Line Discount %] LineDiscountPer
              -- ,a.[Unit Price (LCY)] UnitPriceLCY
              -- ,a.[Allow Invoice Disc_] AllowInvoiceDisc
              -- ,a.[Gross Weight] GrossWeight
              -- ,a.[Net Weight] NetWeight
              -- ,a.[Units per Parcel] UnitsperParcel
              -- ,a.[Unit Volume] UnitVolume
              -- ,a.[Appl_-to Item Entry] AppltoItemEntry
              -- ,a.[Job No_] JobNo
              -- ,a.[Phase Code] PhaseCode
              -- ,a.[Task Code] TaskCode
              -- ,a.[Step Code] StepCode
              -- ,a.[Qty_ Rcd_ Not Invoiced] QtyRcdNotInvoiced
              -- ,a.[Receipt No_] ReceiptNo
              -- ,a.[Receipt Line No_] ReceiptLineNo
              -- ,a.[Profit %] ProfitPer
              -- ,a.[Pay-to Vendor No_] PaytoVendorNo
              -- ,a.[Inv_ Discount Amount] InvDiscountAmount
              -- ,a.[Vendor Item No_] VendorItemNo
              -- ,a.[Sales Order No_] SalesOrderNo
              -- ,a.[Sales Order Line No_] SalesOrderLineNo
              -- ,a.[Drop Shipment] DropShipment
              -- ,a.[Gen_ Bus_ Posting Group] GenBusPostingGroup
              -- ,a.[Gen_ Prod_ Posting Group] GenProdPostingGroup
              -- ,a.[VAT Calculation Type] VATCalculationType
              -- ,a.[Transaction Type] TransactionType
              -- ,a.[Transport Method] TransportMethod
              -- ,a.[Attached to Line No_] AttachedtoLineNo
              -- ,a.[Entry Point] EntryPoint
              -- ,a.[Area] Area
              -- ,a.[Transaction Specification] TransactionSpecification
              -- ,a.[Tax Area Code] TaxAreaCode
              -- ,a.[Tax Liable] TaxLiable
              -- ,a.[Tax Group Code] TaxGroupCode
              -- ,a.[Use Tax] UseTax
              -- ,a.[Currency Code] CurrencyCode
              -- ,a.[Blanket Order No_] BlanketOrderNo
              -- ,a.[Blanket Order Line No_] BlanketOrderLineNo
              -- ,a.[Inv_ Disc_ Amount to Invoice] InvDiscAmounttoInvoice
              -- ,a.[VAT Identifier] VATIdentifier
              -- ,a.[IC Partner Ref_ Type] ICPartnerRefType
              -- ,a.[IC Partner Reference] ICPartnerReference
              -- ,a.[Prod_ Order No_] ProdOrderNo
              -- ,a.[Bin Code] BinCode
              -- ,a.[Unit of Measure Code] UnitofMeasureCode
              -- ,a.[Quantity (Base)] QuantityBase
              -- ,a.[Outstanding Qty_ (Base)] OutstandingQtyBase
              -- ,a.[Qty_ to Invoice (Base)] QtytoInvoiceBase
              -- ,a.[Qty_ to Receive (Base)] QtytoReceiveBase
              -- ,a.[Qty_ Rcd_ Not Invoiced (Base)] QtyRcdNotInvoicedBase
              -- ,a.[Qty_ Received (Base)] QtyReceivedBase
              -- ,a.[Qty_ Invoiced (Base)] QtyInvoicedBase
              -- ,a.[FA Posting Date] FAPostingDate
              -- ,a.[FA Posting Type] FAPostingType
              -- ,a.[Depreciation Book Code] DepreciationBookCode
              -- ,a.[Salvage Value] SalvageValue
              -- ,a.[Depr_ until FA Posting Date] DepruntilFAPostingDate
              -- ,a.[Depr_ Acquisition Cost] DeprAcquisitionCost
              -- ,a.[Maintenance Code] MaintenanceCode
              -- ,a.[Insurance No_] InsuranceNo
              -- ,a.[Budgeted FA No_] BudgetedFANo
              -- ,a.[Duplicate in Depreciation Book] DuplicateinDepreciationBook
              -- ,a.[Responsibility Center] ResponsibilityCenter
              -- ,a.[Unit of Measure (Cross Ref_)] UnitofMeasureCrossRef
              -- ,a.[Cross-Reference Type] CrossReferenceType
              -- ,a.[Cross-Reference Type No_] CrossReferenceTypeNo
              -- ,a.[Item Category Code] ItemCategoryCode
              -- ,a.[Nonstock] Nonstock
              -- ,a.[Product Group Code] ProductGroupCode
              -- ,a.[Special Order] SpecialOrder
              -- ,a.[Special Order Sales No_] SpecialOrderSalesNo
              -- ,a.[Special Order Sales Line No_] SpecialOrderSalesLineNo
              -- ,a.[Completely Received] CompletelyReceived
              -- ,a.[Requested Receipt Date] RequestedReceiptDate
              -- ,a.[Promised Receipt Date] PromisedReceiptDate
              -- ,a.[Lead Time Calculation] LeadTimeCalculation
              -- ,a.[Inbound Whse_ Handling Time] InboundWhseHandlingTime
              -- ,a.[Planned Receipt Date] PlannedReceiptDate
              -- ,a.[Order Date] OrderDate
              -- ,a.[Allow Item Charge Assignment] AllowItemChargeAssignment
              -- ,a.[Return Qty_ Shipped Not Invd_] ReturnQtyShippedNotInvd
              -- ,a.[Ret_ Qty_ Shpd Not Invd_(Base)] RetQtyShpdNotInvdBase
              -- ,a.[Return Shpd_ Not Invd_] ReturnShpdNotInvd
              -- ,a.[Return Shpd_ Not Invd_ (LCY)] ReturnShpdNotInvdLCY
              -- ,a.[Return Shipment No_] ReturnShipmentNo
              -- ,a.[Return Shipment Line No_] ReturnShipmentLineNo
              -- ,a.[Return Reason Code] ReturnReasonCode
              -- ,a.[Routing No_] RoutingNo
              -- ,a.[Operation No_] OperationNo
              -- ,a.[Work Center No_] WorkCenterNo
              -- ,a.[Finished] Finished
              -- ,a.[Prod_ Order Line No_] ProdOrderLineNo
              -- ,a.[Overhead Rate] OverheadRate
              -- ,a.[MPS Order] MPSOrder
              -- ,a.[Planning Flexibility] PlanningFlexibility
              -- ,a.[Safety Lead Time] SafetyLeadTime
              -- ,a.[Routing Reference No_] RoutingReferenceNo
              -- ,a.[Original Country] OriginalCountry
              -- ,a.[Experiment No_] ExperimentNo
              -- ,a.[Usage %] UsagePer
              -- ,a.[Checked] Checked
              -- ,a.[Error] Error
              -- ,a.[Sold] Sold
              -- ,a.[Temped] Temped
              -- ,a.[Priority] Priority
              -- ,a.[No_ 2] No2
              -- ,a.[Payment No_] PaymentNo
              -- ,a.[IF Amount] IFAmount
              -- ,a.[Free of Purchase Account] FreeofPurchaseAccount
              -- ,a.[Print] [Print]
              -- ,a.[Description 1] Description1
              -- ,a.[Category Code] CategoryCode
              -- ,a.[Diameter] Diameter
              -- ,a.[Height] Height
              -- ,a.[Sub Group Code] SubGroupCode
              -- ,a.[Surface] Surface
              -- ,a.[Amount 2] Amount2
              -- ,a.[Width] Width
              -- ,a.[Length] [Length]
              -- ,a.[Quantity Received (Base)] QuantityReceivedBase
              -- ,a.[Item Specification] ItemSpecification
              -- ,a.[Origin of Material] OriginofMaterial
              -- ,a.[Item Name] ItemName2
              -- ,a.[Order Line No_] OrderLineNo
              -- ,a.[Date of Manufacture] DateofManufacture
              -- ,a.[Test Result] TestResult
              -- ,a.[QA Comments] QAComments
              -- ,a.[Service Order No_] ServiceOrderNo
              -- ,a.[Unit Price] UnitPrice
              -- ,a.[Source Code] SourceCode
              --,d.[Description][DesStatus]
            FROM [Purchase Return Order Line] a
            LEFT JOIN [Vendor] v ON a.[Purchasing Code] = v.[No_]
            --LEFT JOIN [DataIntLookup] d ON a.[Status] = d.[Code] AND d.[YourReference] = 'POL001'
            LEFT JOIN [Item] i ON a.[No_] = i.[No_]
            LEFT JOIN [Unit of Measure] u ON a.[Unit of Measure]=u.Code  
            WHERE a.[Document No_] = N'${docno}'
            ORDER BY a.[RowID]`;
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let list = h.value[0];
      setListItem(list);
      setLoading(false);
    }
    setLoading(false);
  }

  const [listVendor, setListVendor] = useState([]);

  useEffect(() => {

        (async () => {
          await ResetColumnValue();
        })();
    }, [itemSelect.RowID]);

  return (
    <>
      <Button type={1} item={null} hide={false} title={"Chuyển hóa đơn"} 
        HandleButtonClick={OpenForm} 
        params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
      {showModal === true ? (
        <>
          <div className="modal py-2" id="md1">
            <div className="modaldiv2">
              {ReturnModal()}
            </div>
          </div>
          <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
        </>
      ) : (null)}
    </>
  );
}
export default CopyPurchaseReturnOrder2Invoice;
