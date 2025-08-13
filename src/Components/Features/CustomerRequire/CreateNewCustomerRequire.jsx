import { useEffect, useState } from "react";
import Modal from "../../Common/Modal";
import Input from "../../Common/Input";
import Label from "../../Common/Label";
import InputContainer from "../../Container/InputContainer";
import SelectList from "../../Common/SelectList";
import {
  strSQLCustomerPostingGroup,
  strSQLPaymentMethodCode,
  strSQLPostCode,
  strSQLVATBusinessPostingGroup,
  strSQLSalespersonCode,
  strSQLCustomerPriceGroup,
  strSQLCustomerTemplateCode,
  strSQLLocationCode,
  strSQLPaymentTermsCode,
  strSQLReminderTermsCodeNot0,
} from "../../../SQLQueries/BHCustomerQueries";
import moment from "moment";
import Checkbox from "../../Common/Checkbox";
import AccessData from "../../../AccessData/AccessData";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../Context/AppProvider";
import { IoMdImages } from "react-icons/io";
import { FaPlus } from "react-icons/fa";

function CreateNewCustomerRequire({
  itemSelect,
  GetListDef,
  ResetValueColumn,
  PageF,
}) {
  const [customer, setCustomer] = useState(itemSelect);
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql, UserID: userID } = location.state.params.tb[0];

  useEffect(() => {
    setCustomer(itemSelect);
  }, [itemSelect?.RowID]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleSelect = (name, value) => {
    setCustomer((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleCheckbox = (name) => {
    setCustomer((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };

  const handleClearCustomer = () => {
    setCustomer(itemSelect);
  };
  const OpenImage = (name) => {
    let ss1 = "CustomerInfo&" + name;
    window.open("/Frames/ImageDisplay/" + ss1 + "/0/0/0", "_blank");
  }
  const handleSubmit = async () => {
    setLoading(true);

    //validate
    const phoneNumberPattern = /^[0-9()-]+$/;

    if (!phoneNumberPattern.test(customer.PhoneNo)) {
      setLoading(false);
      setNotic({
        result: "error",
        message: "Số điện thoại không hợp lệ",
      });
      return;
    } else if (
      !customer.ReminderTermsCode || !customer.Name || !customer.Address || !customer.CustomerPostingGroup ||
      !customer.CustomerPriceGroup || !customer.VATBusPostingGroup || !customer.PostCode || !customer.Picture || !customer.Longitude || !customer.Latitude
    ) {
      setLoading(false);
      setNotic({
        result: "error",
        message: "Thông tin bắt buộc không được bỏ trống",
      });
      return;
    } else {

      const no = await AccessData.GenerateOrderNo(idsql, pwsql, "Customer", "AND [Type] = 0");
      if(AccessData.IsDBNULL(no, '')===""){
        setLoading(false);
        setNotic({
          result: "error",
          message: "Không thể tạo mới mã khách hàng",
        });
        return;
      }
      else {
        let strcolin = "[Reminder Terms Code], [No_], [Name], [Name 2],[Salespers__Purch_ Code],[Customer Template Code], [Customer Price Group], [VAT Registration No_], [Base On], [Address], [Post Code], [Phone No_], [E-Mail], [Birth Date], [No_ 5], [Payment Method Code], [Customer Posting Group], [VAT Bus_ Posting Group], [Payment Terms Code], [Budgeted Amount], [Location Code], [Salesperson Code], [Search Name], [No_ 2], [Our Account No_], [Pmt Discount Amount], [Allow Campaign], [Allow Line Disc_], [Rebate Code], [Reserve], [Priority], [Login ID], [Create Date],[Picture],[Longitude],[Latitude], [Last User Modified]";
        let H = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "Customer", strcolin);

        if (H) {
          let strSql = H.value[0];
          strSql = strSql.replaceAll("_0Reminder Terms Code0_", AccessData.IsDBNULL(customer.ReminderTermsCode, ''));
          strSql = strSql.replaceAll("_0No_0_", no);
          strSql = strSql.replaceAll("_0Name0_", AccessData.IsDBNULL(customer.Name, ''));
          strSql = strSql.replaceAll("_0Name 20_", AccessData.IsDBNULL(customer.Name2, ''));
          strSql = strSql.replaceAll("_0Customer Template Code0_", AccessData.IsDBNULL(customer.CustomerTemplateCode, ''));
          strSql = strSql.replaceAll("_0Customer Price Group0_", AccessData.IsDBNULL(customer.CustomerPriceGroup, ''));
          strSql = strSql.replaceAll("_0VAT Registration No_0_", AccessData.IsDBNULL(customer.VATRegistrationNo, ''));
          strSql = strSql.replaceAll("_0Base On0_", AccessData.IsDBNULL(customer.BaseOn, 0));
          strSql = strSql.replaceAll("_0Address0_", AccessData.IsDBNULL(customer.Address, ''));
          strSql = strSql.replaceAll("_0Post Code0_", AccessData.IsDBNULL(customer.PostCode, ''));
          strSql = strSql.replaceAll("_0Phone No_0_", AccessData.IsDBNULL(customer.PhoneNo, ''));
          strSql = strSql.replaceAll("_0E-Mail0_", AccessData.IsDBNULL(customer.EMail, ''));
          strSql = strSql.replaceAll("_0Birth Date0_", customer.BirthDate);
          strSql = strSql.replaceAll("_0No_ 50_", AccessData.IsDBNULL(customer.No5, ''));
          strSql = strSql.replaceAll("_0Payment Method Code0_", AccessData.IsDBNULL(customer.PaymentMethodCode, ''));
          strSql = strSql.replaceAll("_0Customer Posting Group0_", AccessData.IsDBNULL(customer.CustomerPostingGroup, ''));
          strSql = strSql.replaceAll("_0VAT Bus_ Posting Group0_", AccessData.IsDBNULL(customer.VATBusPostingGroup, ''));
          strSql = strSql.replaceAll("_0Payment Terms Code0_", AccessData.IsDBNULL(customer.PaymentTermsCode, ''));
          strSql = strSql.replaceAll("_0Budgeted Amount0_", AccessData.IsDBNULL(customer.BudgetedAmount, 0));
          strSql = strSql.replaceAll("_0Location Code0_", AccessData.IsDBNULL(customer.LocationCode, ''));
          strSql = strSql.replaceAll("_0Salesperson Code0_", AccessData.IsDBNULL(customer.SalespersonCode, ''));
          strSql = strSql.replaceAll("_0Salespers__Purch_ Code0_", AccessData.IsDBNULL(customer.SalespersonCode, ''));
          strSql = strSql.replaceAll("_0Search Name0_", AccessData.IsDBNULL(customer.SearchName, ''));
          strSql = strSql.replaceAll("_0No_ 20_", AccessData.IsDBNULL(customer.No2, ''));
          strSql = strSql.replaceAll("_0Our Account No_0_", AccessData.IsDBNULL(customer.OurAccountNo, ''));
          strSql = strSql.replaceAll("_0Pmt Discount Amount0_", AccessData.IsDBNULL(customer.PmtDiscountAmount, 0));
          strSql = strSql.replaceAll("_0Allow Campaign0_", AccessData.IsDBNULL(customer.AllowCampaign, 0));
          strSql = strSql.replaceAll("_0Allow Line Disc_0_", AccessData.IsDBNULL(customer.AllowLineDisc, 0));
          strSql = strSql.replaceAll("_0Rebate Code0_", AccessData.IsDBNULL(customer.RebateCode, ''));
          strSql = strSql.replaceAll("_0Reserve0_", AccessData.IsDBNULL(customer.Reserve, 0));
          strSql = strSql.replaceAll("_0Priority0_", AccessData.IsDBNULL(customer.Priority, 0));
          strSql = strSql.replaceAll("_0Picture0_", AccessData.IsDBNULL(customer.Picture, ''));
          strSql = strSql.replaceAll("_0Longitude0_", AccessData.IsDBNULL(customer.Longitude, ''));
          strSql = strSql.replaceAll("_0Latitude0_", AccessData.IsDBNULL(customer.Latitude, ''));
          strSql = strSql.replaceAll("_0Login ID0_", userID);
          strSql = strSql.replaceAll("_0Create Date0_", customer.CreateDate);
          strSql = strSql.replaceAll("_0Last User Modified0_", userID);
          strSql += `;UPDATE [Mobile Customer Update] set [Status]=2,[Labor Code]=N'${no}',[Last User Modified] = N'${userID}',[Last Date Modified] = N'${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}' WHERE [RowID] = ${customer.RowID};`;
          let pC = await AccessData.SetDatabase(idsql, idsql, strSql);
          if (pC.value[0].toString() === "success") {
            ResetValueColumn();
            await GetListDef(PageF);
            setLoading(false);
            setNotic({
              result: "success",
              message: `Bạn đã tạo mới ${customer.Name} thành công\r\nMã khách hàng mới  ${no}`,
            });
            return { status: "success" };
          } else {
            setNotic({
              result: "error",
              message: `Lỗi không thể tạo mới??? ${pC.value[0]}`,
            });
            setLoading(false);
          }
        }
      }
    }
  };

  const LoadData = async () => {
    setCustomer(itemSelect);
  }


  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-green-500 hover:bg-green-400"
          title={<FaPlus size={18} color="#fff" title="Tạo mới khách hàng" />}
          opens="addnew-bh-customer"
        />
        <Modal.Body
          name="addnew-bh-customer"
          title={"Tạo mới khách hàng #" + customer.Name}
          //closeBtn
          titleBtn="Tạo mới"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClearCustomer}
          handleLoad={LoadData}
          loadData={true}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tuyến bán hàng" required={true} />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.ReminderTermsCode}
                  name={"ReminderTermsCode"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLReminderTermsCodeNot0}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên khách hàng" required={true} />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name"
                  name="Name"
                  value={customer.Name}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhóm định khoản KH" required={true} />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.CustomerPostingGroup}
                  name={"CustomerPostingGroup"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLCustomerPostingGroup}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Đối tượng thuế VAT" required={true} />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.VATBusPostingGroup}
                  name={"VATBusPostingGroup"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLVATBusinessPostingGroup}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhóm giá bán" required={true} />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.CustomerPriceGroup}
                  name={"CustomerPriceGroup"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLCustomerPriceGroup}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Địa chỉ" required={true} />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Address"
                  name="Address"
                  value={customer.Address}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tỉnh thành" required={true} />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.PostCode}
                  name={"PostCode"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLPostCode}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="SĐT" required={true} />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PhoneNo"
                  name="PhoneNo"
                  value={customer.PhoneNo}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="E-Mail" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="EMail"
                  name="EMail"
                  value={customer.EMail}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Sinh nhật" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="BirthDate"
                  name="BirthDate"
                  type="date"
                  value={moment(customer.BirthDate).format("yyyy-MM-DD")}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên đơn vị" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name2"
                  name="Name2"
                  value={customer.Name2}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Phân loại KH" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.CustomerTemplateCode}
                  name={"CustomerTemplateCode"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLCustomerTemplateCode}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã số thuế" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="VATRegistrationNo"
                  name="VATRegistrationNo"
                  value={customer.VATRegistrationNo}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Có hóa đơn VAT" />
              </div>
              <div className="w-3/4 py-1 border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={customer.BaseOn}
                  onChange={() => handleCheckbox("BaseOn")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="PT thanh toán" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.PaymentMethodCode}
                  name={"PaymentMethodCode"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLPaymentMethodCode}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Kỳ hạn thanh toán" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.PaymentTermsCode}
                  name={"PaymentTermsCode"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLPaymentTermsCode}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Cộng giá bán(%)" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="BudgetedAmount"
                  name="BudgetedAmount"
                  type="number"
                  value={customer.BudgetedAmount}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã kho" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.LocationCode}
                  name={"LocationCode"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLLocationCode}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhân viên" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.SalespersonCode}
                  name={"SalespersonCode"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLSalespersonCode}
                  disabled={true}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên tìm kiếm" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="SearchName"
                  name="SearchName"
                  value={customer.SearchName}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã barcode" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="No2"
                  name="No2"
                  value={customer.No2}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Khách vãng lai" />
              </div>
              <div className="w-3/4 py-1 border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={customer.Priority}
                  onChange={() => handleCheckbox("Priority")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tọa độ" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="LongitudeLatitude"
                  name="LongitudeLatitude"
                  value={customer.Longitude + " , " + customer.Latitude}
                  onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Hình ảnh" />
              </div>
              {AccessData.IsDBNULL(customer.Picture, "") !== "" ?
                <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md py-1 px-1 text-blue-600">
                  <IoMdImages size={20} title="Click để mở hình" color="#07008a" className="cursor-pointer my-auto" onClick={() => { OpenImage(customer.Picture); }} />
                </div>
                :
                <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md h-7"></div>
              }
            </InputContainer>

            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số Tài Khoản" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="OurAccountNo"
                  name="OurAccountNo"
                  value={customer.OurAccountNo}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Hạn Mức Nợ" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PmtDiscountAmount"
                  name="PmtDiscountAmount"
                  type="number"
                  value={customer.PmtDiscountAmount}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tính Hậu Mãi" />
              </div>
              <div className="w-3/4 py-1 border-[#d6d6d6] border-b-[1px]">
                <Checkbox
                  value={customer.AllowCampaign}
                  onChange={() => handleCheckbox("AllowCampaign")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tính KM" />
              </div>
              <div className="w-3/4 py-1 border-[#d6d6d6] border-b-[1px]">
                <Checkbox
                  value={customer.AllowLineDisc}
                  onChange={() => handleCheckbox("AllowLineDisc")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Phân loại" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={customer.RebateCode}
                  name={"RebateCode"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLRebateCode}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="KH Mặc định" />
              </div>
              <div className="w-3/4 py-1 border-[#d6d6d6] border-b-[1px]">
                <Checkbox
                  value={customer.Reserve}
                  onChange={() => handleCheckbox("Reserve")}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Khóa" />
              </div>
              <div className="w-3/4 py-1 border-[#d6d6d6] border-b-[1px]">
                <Checkbox
                  value={customer.Blocked}
                  onChange={() => handleCheckbox("Blocked")}
                />
              </div>
            </InputContainer> */}
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default CreateNewCustomerRequire;
