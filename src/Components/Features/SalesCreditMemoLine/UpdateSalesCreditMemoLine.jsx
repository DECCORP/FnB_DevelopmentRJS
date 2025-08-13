import moment from "moment";
import { useEffect, useState } from "react";
import * as IconsRi from "react-icons/ri";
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
  strSQLVariantCode,
  strSQLUnitofMeasure,
  strSQLVATBusPostingGroup,
  strSQLVATProPostingGroup,
  strSQLDocType

} from "../../../SQLQueries/SalesCreditMemoLineQueries";

function UpdateSalesCreditMemoLine({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListItem,
  Page,
  mainResponsibilityCenter,
  mainNo,
  setNotic,
  itemSelect,
}) {
  const [item, setItem] = useState(itemSelect);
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
    setItem(itemSelect);
    // setItemNoSeries();
    // setItemCustomer();
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    //Check validation
    if (false) {
    } else {
      let strSql = " UPDATE [Sales Line] SET ";
      strSql += "[Unit of Measure] = N'" + item.UnitofMeasure + "',";
      strSql += "[Quantity] = " + item.Quantity + ",";
      strSql += "[Item Name] = N'" + item.ItemName + "',";
      strSql += "[Unit Price] = " + item.UnitPrice + ",";
      strSql += "[Lot No_] = N'" + item.LotNo + "',";
      strSql +=
        "[Expiration Date] = '" +
        moment(item.ExpirationDate).format("yyyy-MM-DD") +
        "',";
      strSql += "[Purchasing Code] = N'" + item.PurchasingCode + "',";
      strSql += "[Document Type] = N'" + item.DocumentType + "',";
      strSql += "[Amount] = " + item.Amount + ",";
      strSql += "[Line Discount %] = " + item.LineDiscount + ",";
      strSql += "[Line Discount Amount] = " + item.LineDiscountAmount + ",";
      strSql +=
        "[VAT Bus_ Posting Group] = N'" + item.VATBusPostingGroup + "',";
      strSql +=
        "[VAT Prod_ Posting Group] = N'" + item.VATProdPostingGroup + "',";
      strSql += "[VAT Base Amount] = " + item.VATBaseAmount + ",";
      strSql += "[VAT Amount] = " + item.VATAmount + ",";
      strSql += "[Amount Including VAT] = " + item.AmountIncludingVAT + ",";
      strSql += "[Location Code] = N'" + item.LocationCode + "',";
      strSql += "[Allow Invoice Disc_] = N'" + item.AllowInvoiceDisc + "',";
      strSql += "[Profit %] = " + item.Profit + ",";
      strSql += "[Inv_ Discount Amount] = " + item.InvDiscountAmount + "";

      strSql += " WHERE [RowID] = " + item.RowID;


      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListItem(Page, mainNo);
        setIsLoading(false);
        setNotic({
          result: "success",
          message: `Cập nhật thành công!!!`,
        });
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
        });
        setIsLoading(false);
      }
    }
    setIsLoading(false);
  };

  useEffect(() => {
    setItem(itemSelect);
  }, [itemSelect?.No]);

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
          opens="update-sales-order-line-001-shop"
        ></Modal.Open>
        <Modal.Body
          name="update-sales-order-line-001-shop"
          title="Chỉnh sửa dữ liệu"
          closeBtn
          titleBtn="Cập nhật"
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="ĐVT" />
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
                  value={item.PurchasingCode}
                  name={"PurchasingCode"}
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
                <Label name="Loại Bán" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.DocumentType}
                  name={"DocumentType"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLDocType}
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
                <Label name="CK Thanh Toán" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={item.AllowInvoiceDisc}
                  onChange={() => handleCheckbox("AllowInvoiceDisc")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="% Hoa Hồng" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Profit"
                  name="Profit"
                  type="number"
                  value={item.Profit}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số Tiền Hoa Hồng" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="InvDiscountAmount"
                  name="InvDiscountAmount"
                  type="number"
                  value={item.InvDiscountAmount}
                  onChange={handleChange}
                  readOnly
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

export default UpdateSalesCreditMemoLine;
