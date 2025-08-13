import { useEffect, useState } from "react";
import moment from "moment";
import { Select } from "antd";
import * as IconsRi from "react-icons/ri";
import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import { Label, Loading, Modal, Input, SelectList,Checkbox } from "../../Common";
import {
  strSQLBilltoCustomerNo,
  strSQLCurrencyCode,
  strSQLSelltoCustomerNo,
  strSQLApplytoDocType,
  strSQLApplytoDocNo,

} from "../../../SQLQueries/SalesReturnOrderHeader001Queries";

function UpdateSalesReturnOrderHeader001({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListDef,
  PageF,
  itemSelect,
  // ResponsibilityCenter,
  // Location,
  // SourceCode,
  setNotic,
}) {
  const [item, setItem] = useState(itemSelect);
  const [itemDocNo, setItemDocNo] = useState();
  const [listAppliestoDocNo, setListAppliestoDocNo] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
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

  const handleSelect = (name, value) => {
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleSelectAppliestoDocNo = (value) => {
    // setItemNoSeries(value);
    const DocNo = listAppliestoDocNo[value];
    setItemDocNo(value);
    setItem((pre) => ({
      ...pre,
      ApplytoDocNo: DocNo.No,
      SelltoCustomerNo: DocNo.Code,
      ShiptoAddress: DocNo.Address,
      BilltoCustomerNo: DocNo.Code,
      CurrencyCode: DocNo.CurrencyCode,
      InvoiceCustomerCode: DocNo.Code,
      Area:DocNo.ReminderTermsCode,
    }));
  };

  const handleClear = () => {
    setItem(itemSelect);
    // setItemCustomer(itemSelect.SelltoCustomerNo);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    let strSql = "UPDATE [Sales Return Order Header] set ";
    strSql += "[Applies-to Doc_ Type] = N'" + item.ApplytoDocType + "',";
    strSql += "[Applies-to Doc_ No_] = N'" + item.ApplytoDocNo + "',";
    strSql += "[Sell-to Customer No_] = N'" + item.SelltoCustomerNo + "',";
    strSql += "[Line % Discount] = N'" + item.LineDiscount + "',";
    strSql += "[IC Status] = N'" + item.ICStatus + "',";
    strSql += "[Area] = N'" + item.Area + "',";
    strSql += "[Bill-to Customer No_] = N'" + item.BilltoCustomerNo + "',";
    strSql += "[Invoice Customer Code] = N'" + item.InvoiceCustomerCode + "',";
    strSql += "[External Document No_] = N'" + item.ExternalDocumentNo + "',";
    strSql += "[Your Reference] = N'" + item.YourReference + "',";
    strSql += "[Salesperson Code] = N'" + item.SalespersonCode + "',";
    strSql +=
    "[Posting Date] = N'" +
    moment(item.PostingDate).format("yyyy-MM-DD") +
    "',";
    strSql +=
      "[Document Date] = N'" +
      moment(item.DocumentDate).format("yyyy-MM-DD") +
      "',";
    
    strSql += "[Job No_] = N'" + item.JobNo + "',";
    strSql += "[Currency Code] = N'" + item.CurrencyCode + "',";
    strSql += "[Currency Factor] = N'" + item.CurrencyFactor + "',";
    strSql += "[Invoice Type] = N'" + item.InvoiceType + "',";
    strSql += "[Responsibility Center] = N'" + item.ResponsibilityCenter + "',";
    strSql += "[Source Code] = N'" + item.SourceCode + "'";

    strSql += " WHERE [RowID] = " + item.RowID;

    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      setIsLoading(false);
      setNotic({
        result: "success",
        message: `Bạn đã cập nhật đơn hàng ${item.No} thành công!!!`,
      });
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
      });
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setIsLoading(true);
    AccessData.GetDataTable(idsql, pwsql, strSQLApplytoDocNo)
      .then((h) => {
        let p = h.value[0];
        if (p) {
          const ListData = p.map((item, index) => {
            if (item.No === itemSelect.ApplytoDocNo) {
              setItemDocNo(index);
            }
            return {
            label: item.No + " " + item.ExternalDocumentNo + " " + item.SelltoCustomerNo,
            value: item.No,
            ...item,
            };
          });
          setListAppliestoDocNo(ListData);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => {
        setIsLoading(false);
      });
  }, [idsql, pwsql, itemSelect.RowID]);

  useEffect(() => {
    setItem(itemSelect);
    const index = listAppliestoDocNo.findIndex((item) => {
      return item.value === itemSelect.ApplytoDocNo;
    });
    setItemDocNo(index !== -1 ? index : null);
  }, [itemSelect?.RowID]);

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
          opens="edit-sales-order-header-001-shop"
        ></Modal.Open>
        <Modal.Body
          name="edit-sales-order-header-001-shop"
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
                <Label name="Loại Áp" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.ApplytoDocType}
                  name={"ApplytoDocType"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLApplytoDocType}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Áp Chứng Từ Số" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Select
                  className="w-full flex-wrap text-[13px]"
                  name={"AppliestoDocNo"}
                  value={itemDocNo}
                  onChange={handleSelectAppliestoDocNo}
                >
                  {listAppliestoDocNo.map(({ label }, index) => {
                    return (
                      <Select.Option value={index} key={label}>
                        {label}
                      </Select.Option>
                    );
                  })}
                </Select>
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã KH (Mua)" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.SelltoCustomerNo}
                  name={"SelltoCustomerNo"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLSelltoCustomerNo}
                />
              </div>
            </InputContainer>          

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tổng thanh toán" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="LineDiscount"
                  name="LineDiscount"
                  type="number"
                  value={item.LineDiscount}
                  onChange={handleChange}
                  readOnly
                  highlight={true}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Đã + Tiền Hàng TL" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={item.ICStatus}
                  onChange={() => handleCheckbox("ICStatus")}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tuyến BH" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Area"
                  name="Area"
                  value={item.Area}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ghi Chú" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PostingDescription"
                  name="PostingDescription"
                  value={item.PostingDescription}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã KH (Trả Tiền)" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.BilltoCustomerNo}
                  name={"BilltoCustomerNo"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLBilltoCustomerNo}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã KH Nhận Hóa Đơn" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.InvoiceCustomerCode}
                  name={"InvoiceCustomerCode"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLBilltoCustomerNo}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã Kho" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                {/* <SelectList
                  value={item.LocationCode}
                  name={"LocationCode"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  trigger={item.ResponsibilityCenter}
                  strSQL={strSQLLocationCode(
                    item.ResponsibilityCenter,
                    Location
                  )}
                /> */}
                <Input
                  id="LocationCode"
                  name="LocationCode"
                  value={item.LocationCode}
                  readOnly
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Chứng Từ Ngoại" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="ExternalDocumentNo"
                  name="ExternalDocumentNo"
                  value={item.ExternalDocumentNo}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số Tham Chiếu" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="YourReference"
                  name="YourReference"
                  value={item.YourReference}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Phụ Trách Bán Hàng" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                {/* <SelectList
                  value={item.SalespersonCode}
                  name={"SalespersonCode"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLSalespersonCode}
                /> */}
                <Input
                  id="SalespersonCode"
                  name="SalespersonCode"
                  value={item.SalespersonCode}
                  // onChange={handleChange}
                  readOnly={true}
                />
              </div>
            </InputContainer>
            
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày Ghi Số" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PostingDate"
                  name="PostingDate"
                  type="date"
                  value={moment(item.PostingDate).format("yyyy-MM-DD")}
                  onChange={handleChange}
                  readOnly={true}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày Chứng Từ" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="DocumentDate"
                  name="DocumentDate"
                  type="date"
                  value={moment(item.DocumentDate).format("yyyy-MM-DD")}
                  onChange={handleChange}
                  readOnly={true}
                />
              </div>
            </InputContainer>           
           
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã Tiền Tệ" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.CurrencyCode}
                  name={"CurrencyCode"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLCurrencyCode}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tỷ Giá" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="CurrencyFactor"
                  name="CurrencyFactor"
                  type="number"
                  value={item.CurrencyFactor}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Loại Hóa Đơn" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="InvoiceType"
                  name="InvoiceType"
                  value={item.InvoiceType}
                  onChange={handleChange}
                  readOnly={true}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Trung Tâm Phân Phối" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                {/* <SelectList
                  value={item.ResponsibilityCenter}
                  name={"ResponsibilityCenter"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  trigger={item.SourceCode}
                  strSQL={strSQLResponsibilityCenter(
                    ResponsibilityCenter,
                    item.SourceCode
                  )}
                /> */}
                <Input
                  id="ResponsibilityCenter"
                  name="ResponsibilityCenter"
                  value={item.ResponsibilityCenter}
                  onChange={handleChange}
                  readOnly={true}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Chi Nhánh" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                {/* <SelectList
                  value={item.SourceCode}
                  name={"SourceCode"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLSourceCode(SourceCode)}
                /> */}
                <Input
                  id="SourceCode"
                  name="SourceCode"
                  value={item.SourceCode}
                  onChange={handleChange}
                  readOnly={true}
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

export default UpdateSalesReturnOrderHeader001;
