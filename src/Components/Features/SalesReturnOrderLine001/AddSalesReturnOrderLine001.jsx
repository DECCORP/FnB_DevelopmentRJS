import { useState } from "react";
import * as IconsFa from "react-icons/fa6";
import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import {
  Label,
  Loading,
  Modal,
  Input,
  SelectList,
  Checkbox,
} from "../../Common";
import {
  strSQLNo,
  strSQLVariantCode,
  strSQLStatus,
  strSQLUnitofMeasure,
  strSQLVATBusPostingGroup,
  strSQLVATProPostingGroup,
  strSQLViewSalesLineCampaign,
  strSQLWorkTypeCode,
} from "../../../SQLQueries/SalesReturnOrderLine001Queries";
import moment from "moment";

function AddSalesReturnOrderLine001({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListItem,
  Page,
  mainResponsibilityCenter,
  mainNo,
  setNotic,
}) {
  const initState = {
    // Initialize temp variable
    No: "",
    UnitofMeasure: "",
    Quantity: 0,
    AmountIncludingVAT: 0,
    ItemName: "",
    QuantityBase: 0,
    UnitPrice: 0,
    LotNo: "",
    ExpirationDate: moment(new Date()).format("yyyy-MM-DD"), // temp
    VariantCode: "",
    TransactionType: 0,
    Amount: 0,
    LineDiscount: 0,
    LineDiscountAmount: 0,
    VATBusPostingGroup: "",
    VATProdPostingGroup: "",
    VATBaseAmount: 0,
    VATAmount: 0,
    WorkTypeCode: "",
    DocumentType: 3, // temp
    Description3: "",
    QuantityShipped: 0,
    QtytoInvoice: 0,
    QuantityInvoiced: 0,
    ServiceOrderNo: "",
    Description2: "",
    ShipmentDate: moment(new Date()).format("yyyy-MM-DD"), // temp
    LocationCode: "",
    Status: 0,
  };

  const [item, setItem] = useState(initState);
  const [isLoading, setIsLoading] = useState(false);
  // const [itemNoSeries, setItemNoSeries] = useState();
  // const [NoSeries, setNoSeries] = useState([]);
  // const [itemCustomer, setItemCustomer] = useState();
  // const [listSelltoCustomer, setListSelltoCustomer] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleSelect = (name, value) => {
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleCheckbox = (name) => {
    setItem((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };

  // const handleSelectNo = (value) => {
  // setItem((pre) => ({
  //   ...pre,
  //   No: NoSeries[value].Code,
  //   LocationCode: NoSeries[value].LocationCode,
  //   ResponsibilityCenter: NoSeries[value].ResponsibilityCenter,
  //   SourceCode: NoSeries[value].SourceCode,
  // }));
  // };

  const handleClear = () => {
    setItem(initState);
    // setItemNoSeries();
    // setItemCustomer();
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    //validate
    if (false) {
    } else {
      let strcolin =
        "[No_], [Unit of Measure], [Quantity], [Amount Including VAT], [Item Name], [Quantity (Base)], [Unit Price], [Lot No_], [Expiration Date],[Variant Code], [Transaction Type], [Amount], [Line Discount %], [Line Discount Amount], [VAT Bus_ Posting Group], [VAT Prod_ Posting Group], [VAT Base Amount], [VAT Amount], [Work Type Code], [Document Type], [Description 3], [Quantity Shipped], [Qty_ to Invoice], [Quantity Invoiced], [Service Order No_], [Description 2], [Shipment Date], [Location Code], [Status], [Document No_]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "Sales Return Order Line",
        strcolin
      );

      if (H) {
        let strSql = H.value[0];
        strSql = strSql.replaceAll("_0No_0_", item.No);
        strSql = strSql.replaceAll("_0Unit of Measure0_", item.UnitofMeasure);
        strSql = strSql.replaceAll("_0Quantity0_", item.Quantity);
        strSql = strSql.replaceAll(
          "_0Amount Including VAT0_",
          item.AmountIncludingVAT
        );
        strSql = strSql.replaceAll("_0Item Name0_", item.ItemName);
        strSql = strSql.replaceAll("_0Quantity (Base)0_", item.QuantityBase);
        strSql = strSql.replaceAll("_0Unit Price0_", item.UnitPrice);
        strSql = strSql.replaceAll("_0Document Type0_", item.DocumentType);
        strSql = strSql.replaceAll(
          "_0Service Order No_0_",
          item.ServiceOrderNo
        );
        strSql = strSql.replaceAll("_0Description 20_", item.Description2);
        strSql = strSql.replaceAll("_0Lot No_0_", item.LotNo);
        strSql = strSql.replaceAll("_0Expiration Date0_", item.ExpirationDate);
        strSql = strSql.replaceAll("_0Variant Code0_", item.VariantCode);
        strSql = strSql.replaceAll(
          "_0Transaction Type0_",
          item.TransactionType
        );
        strSql = strSql.replaceAll("_0Amount0_", item.Amount);
        strSql = strSql.replaceAll("_0Line Discount %0_", item.LineDiscount);
        strSql = strSql.replaceAll(
          "_0Line Discount Amount0_",
          item.LineDiscountAmount
        );
        strSql = strSql.replaceAll(
          "_0VAT Bus_ Posting Group0_",
          item.VATBusPostingGroup
        );
        strSql = strSql.replaceAll(
          "_0VAT Prod_ Posting Group0_",
          item.VATProdPostingGroup
        );
        strSql = strSql.replaceAll("_0VAT Base Amount0_", item.VATBaseAmount);
        strSql = strSql.replaceAll("_0VAT Amount0_", item.VATAmount);
        strSql = strSql.replaceAll("_0Work Type Code0_", item.WorkTypeCode);
        strSql = strSql.replaceAll("_0Description 30_", item.Description3);
        strSql = strSql.replaceAll(
          "_0Quantity Shipped0_",
          item.QuantityShipped
        );
        strSql = strSql.replaceAll("_0Qty_ to Invoice0_", item.QtytoInvoice);
        strSql = strSql.replaceAll(
          "_0Quantity Invoiced0_",
          item.QuantityInvoiced
        );
        

        strSql = strSql.replaceAll("_0Shipment Date0_", item.ShipmentDate);
        strSql = strSql.replaceAll("_0Location Code0_", item.LocationCode);
        strSql = strSql.replaceAll("_0Status0_", item.Status);
        strSql = strSql.replaceAll("_0Document No_0_", mainNo);
        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);

        if (pC.value[0].toString() === "success") {
          ResetValueColumn();
          await GetListItem(Page, mainNo);
          setNotic({
            result: "success",
            message: `Bạn đã thêm mới thành công!!!`,
          });
          handleClear();
          setIsLoading(false);
          return { status: "success" };
        } else {
          setNotic({
            result: "error",
            message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
          });
          setIsLoading(false);
        }
      }
    }
  };

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#02c41c] hover:bg-green-600"
          title={<FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />}
          opens="add-sales-order-line-001-shop"
        ></Modal.Open>
        <Modal.Body
          name="add-sales-order-line-001-shop"
          title="Thêm mới dữ liệu"
          closeBtn
          titleBtn="Thêm mới"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap items-center justify-start w-[800px] max-[799px]:w-full px-1">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.No}
                  name={"No"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLNo}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="ĐVT" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.UnitofMeasure}
                  name={"UnitofMeasure"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  trigger={item.No}
                  strSQL={strSQLUnitofMeasure(item.No)}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số Lượng" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Quantity"
                  name="Quantity"
                  type="number"
                  value={item.Quantity}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tổng Thanh Toán" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="AmountIncludingVAT"
                  name="AmountIncludingVAT"
                  type="number"
                  highlight
                  value={item.AmountIncludingVAT}
                  // onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Thông tin HH" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="ItemName"
                  name="ItemName"
                  value={item.ItemName}
                  // onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số Lượng Tồn" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="QuantityBase"
                  name="QuantityBase"
                  type="number"
                  value={item.QuantityBase}
                  // onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Giá Bán" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="UnitPrice"
                  name="UnitPrice"
                  type="number"
                  value={item.UnitPrice}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Loại Bán" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="DocumentType"
                  name="DocumentType"
                  value={item.DocumentType}
                  // onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="C.Trình KM" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.ServiceOrderNo}
                  name={"ServiceOrderNo"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  trigger={item.No}
                  strSQL={strSQLViewSalesLineCampaign(
                    item.No,
                    mainResponsibilityCenter
                  )}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên CTKM" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Description2"
                  name="Description2"
                  value={item.Description2}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số Lô" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="LotNo"
                  name="LotNo"
                  value={item.LotNo}
                  // onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Hạn Dùng" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="ExpirationDate"
                  name="ExpirationDate"
                  type="date"
                  value={moment(item.ExpirationDate).format("YYYY-MM-DD")}
                  // onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên NCC" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.VariantCode}
                  name={"VariantCode"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLVariantCode}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Hóa đơn VAT" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={item.TransactionType}
                  onChange={() => handleCheckbox("TransactionType")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số Tiền" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Amount"
                  name="Amount"
                  type="number"
                  value={item.Amount}
                  // onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="% Chiết Khấu" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="LineDiscount"
                  name="LineDiscount"
                  type="number"
                  value={item.LineDiscount}
                  // onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số Tiền Chiết Khấu" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="LineDiscountAmount"
                  name="LineDiscountAmount"
                  type="number"
                  value={item.LineDiscountAmount}
                  // onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhóm VAT" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.VATBusPostingGroup}
                  name={"VATBusPostingGroup"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLVATBusPostingGroup}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Loại VAT" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.VATProdPostingGroup}
                  name={"VATProdPostingGroup"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLVATProPostingGroup}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số Tiền Tính VAT" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="VATBaseAmount"
                  name="VATBaseAmount"
                  type="number"
                  value={item.VATBaseAmount}
                  // onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số Tiền VAT" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="VATAmount"
                  name="VATAmount"
                  type="number"
                  value={item.VATAmount}
                  // onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã Kênh Bán" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.WorkTypeCode}
                  name={"WorkTypeCode"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLWorkTypeCode}
                />
              </div>
            </InputContainer>
            
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ghi Chú" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Description3"
                  name="Description3"
                  value={item.Description3}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="SLG Đã Xuất" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="QuantityShipped"
                  name="QuantityShipped"
                  type="number"
                  value={item.QuantityShipped}
                  // onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="SLG Dự chuyển" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="QtytoInvoice"
                  name="QtytoInvoice"
                  type="number"
                  value={item.QtytoInvoice}
                  // onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="SLG Đã Chuyển" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="QuantityInvoiced"
                  name="QuantityInvoiced"
                  type="number"
                  value={item.QuantityInvoiced}
                  // onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            
            
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày Xuất" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="ShipmentDate"
                  name="ShipmentDate"
                  type="date"
                  value={moment(item.ShipmentDate).format("YYYY-MM-DD")}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã Kho" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="LocationCode"
                  name="LocationCode"
                  value={item.LocationCode}
                  // onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Trạng thái" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.Status}
                  name={"Status"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLStatus}
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}

export default AddSalesReturnOrderLine001;
