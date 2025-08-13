import { useEffect, useState } from "react";
import moment from "moment";
import { Select } from "antd";
import * as IconsFa from "react-icons/fa6";
import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import { Label, Loading, Modal, Input, Notic, SelectList, Checkbox } from "../../Common";
import {
  strSQLBilltoCustomerNo,
  strSQLCurrencyCode,
  strSQLNo,
  strSQLSelltoCustomerNo,
  strSQLApplytoDocType,
  strSQLApplytoDocNo,

} from "../../../SQLQueries/SalesReturnOrderHeader001Queries";

function AddSalesReturnOrderHeader001({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListDef,
  PageF,
  ResponsibilityCenter,
  EmployeeNo,
  userID,
}) {
  const initState = {
    ApplytoDocType:0,
    ApplytoDocNo:"",
    SelltoCustomerNo: "",
    LineDiscount:0,
    ICStatus:0,
    Area:"",
    PostingDescription:"",
    BilltoCustomerNo:"",
    InvoiceCustomerCode:"",
    LocationCode: "",
    ExternalDocumentNo:"",
    YourReference:"",
    SalespersonCode: EmployeeNo,
    PostingDate: moment(new Date()).format("yyyy-MM-DD"),
    DocumentDate: moment(new Date()).format("yyyy-MM-DD"),
    JobNo:"",
    CurrencyCode:"",
    CurrencyFactor: 0,
    InvoiceType: "1",
    ResponsibilityCenter: "",
    SourceCode: "",
    Status:0,
    LoginID: userID,
    SystemDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss A"),
  };

  const [item, setItem] = useState(initState);
  const [itemNoSeries, setItemNoSeries] = useState();
  const [NoSeries, setNoSeries] = useState([]);
  const [itemDocNo, setItemDocNo] = useState();
  const [listAppliestoDocNo, setListAppliestoDocNo] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [notic, setNotic] = useState(null);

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

  const handleSelectNo = (value) => {
    setItemNoSeries(value);
    setItem((pre) => ({
      ...pre,
      No: NoSeries[value].Code,
      LocationCode: NoSeries[value].LocationCode,
      ResponsibilityCenter: NoSeries[value].ResponsibilityCenter,
      SourceCode: NoSeries[value].SourceCode,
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
    setItem(initState);
    setItemNoSeries();
    setItemDocNo();
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    //validate
    if (!item.No) {
      setNotic({
        result: "error",
        message: "Bạn chưa chọn số đơn hàng!!!",
      });
      setIsLoading(false);
      return;
    } else {
      const no = await AccessData.GenerateOrderNo(
        idsql,
        pwsql,
        "SalesOrder",
        `AND [Code] = '${item.No}'`
      );

      let strcolin =
        "[No_],[Posting Date],[Source Code],[Responsibility Center],[Status],[Currency Factor],[Sell-to Customer No_]"
      +",[Bill-to Customer No_],[Currency Code],[Reason Code],[Posting Description],[Your Reference],[Applies-to Doc_ No_],[Applies-to Doc_ Type]"
      +",[Invoice Type],[Line % Discount],[IC Status],[Area],[Location Code],[Invoice Customer Code],[External Document No_],[Salesperson Code],[DocumentDate]"
      +",[Job No_],[System Date],[Login ID]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "Sales Return Order Header",
        strcolin
      );

      if (H) {
        let strSql = H.value[0];
        strSql = strSql.replaceAll("_0No_0_", no);
        strSql = strSql.replaceAll(
          "_0Applies-to Doc_ Type0_",
          item.ApplytoDocType
        );
        strSql = strSql.replaceAll(
          "_0Applies-to Doc_ No_0_",
          item.ApplytoDocNo
        );
        strSql = strSql.replaceAll(
          "_0Sell-to Customer No_0_",
          item.SelltoCustomerNo
        );
        strSql = strSql.replaceAll("_0Line % Discount0_",item.LineDiscount);
        strSql = strSql.replaceAll("_0IC Status0_",item.ICStatus);
        strSql = strSql.replaceAll("_0Area0_",item.Area);
        strSql = strSql.replaceAll("_0Bill-to Customer No_0_",item.BilltoCustomerNo);
        strSql = strSql.replaceAll("_0Invoice Customer Code0_",item.InvoiceCustomerCode);
        strSql = strSql.replaceAll("_0Location Code0_",item.LocationCode);
        strSql = strSql.replaceAll("_0External Document No_0_",item.ExternalDocumentNo);
        strSql = strSql.replaceAll("_0Your Reference0_",item.YourReference);
        strSql = strSql.replaceAll("_0Salesperson Code0_",item.SalespersonCode);
        strSql = strSql.replaceAll("_0Posting Date0_",moment(item.PostingDate).format('YYYY-MM-DD'));
        strSql = strSql.replaceAll("_0Document Date0_",moment(item.DocumentDate).format('YYYY-MM-DD'));
        strSql = strSql.replaceAll("_0Job No_0_",item.JobNo);
        strSql = strSql.replaceAll("_0Currency Code0_",item.CurrencyCode);
        strSql = strSql.replaceAll("_0Currency Factor0_",item.CurrencyFactor);
        strSql = strSql.replaceAll("_0Invoice Type0_",item.InvoiceType);
        strSql = strSql.replaceAll("_0Responsibility Center0_",item.ResponsibilityCenter);
        strSql = strSql.replaceAll("_0Source Code0_",item.SourceCode);
        strSql = strSql.replaceAll("_0Status0_",item.Status);
        strSql = strSql.replaceAll("_0Login ID0_", item.LoginID);
        strSql = strSql.replaceAll("_0System Date0_", item.SystemDate);

        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
        if (pC.value[0].toString() === "success") {
          ResetValueColumn();
          await GetListDef(PageF);
          setNotic({
            result: "success",
            message: `Bạn đã thêm mới đơn hàng ${no} thành công!!!`,
          });
          handleClear();
          setIsLoading(false);
          return { status: "success" };
        } else {
          setNotic({
            result: "success",
            message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
          });
          setIsLoading(false);
        }
      }
    }
  };

  useEffect(() => {
    setIsLoading(true);
    AccessData.GetDataTable(idsql, pwsql, strSQLNo(ResponsibilityCenter))
      .then((h) => {
        let p = h.value[0];
        if (p) {
          const ListData = p.map((item) => ({
            label: item.Code + " " + item.Description,
            value: item.Code,
            ...item,
          }));
          setNoSeries(ListData);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => {
        setIsLoading(false);
      });
  }, [idsql, pwsql, ResponsibilityCenter]);

  useEffect(() => {
    setIsLoading(true);
    AccessData.GetDataTable(idsql, pwsql, strSQLApplytoDocNo)
      .then((h) => {
        let p = h.value[0];
        if (p) {
          const ListData = p.map((item) => ({
            label: item.No + " " + item.ExternalDocumentNo + " " + item.SelltoCustomerNo,
            value: item.No,
            ...item,
          }));
          setListAppliestoDocNo(ListData);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => {
        setIsLoading(false);
      });
  }, [idsql, pwsql]);

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#02c41c] hover:bg-green-600"
          title={<FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />}
          opens="add-sales-order-header-001-shop"
        ></Modal.Open>
        <Modal.Body
          name="add-sales-order-header-001-shop"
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
                <Label name="Số" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Select
                  className="w-full flex-wrap text-[13px]"
                  name={"No"}
                  value={itemNoSeries}
                  onChange={handleSelectNo}
                >
                  {NoSeries.map(({ label }, index) => {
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
      {notic?.result ? (
        <>
          <div className="modal" id="md1">
            <div className="modaldiv2">
              <Notic
                type={0}
                title={notic.result === "success" ? "Thành công" : "Lỗi"}
                content={notic.message}
                typeW={notic.result === "success" ? "s" : "e"}
                clear={() => setNotic(null)}
              />
            </div>
          </div>
          <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
        </>
      ) : null}
    </>
  );
}

export default AddSalesReturnOrderHeader001;
