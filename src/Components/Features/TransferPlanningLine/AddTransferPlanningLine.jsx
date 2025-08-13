import { useState } from "react";
import * as IconsFa from "react-icons/fa6";
import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import { Label, Loading, Modal, Input, SelectList } from "../../Common";
import {
  strSQLDocType,
  strSQLItemNo,
  // strSQLLocationCode,
  strSQLServiceOrderNo,
  // strSQLToLocationCode,
  strSQLUnitofMeasure,
} from "../../../SQLQueries/TransferPlanningLineQueries";

function AddTransferPlanningLine({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListItem,
  Page,
  headerNo,
  setNotic,
}) {
  const initState = {
    //no triggers
    ItemNo: "",
    UnitofMeasureCode: "",
    Quantity: 0,
    ItemName: "",
    ToLocationCode: "",
    ServiceOrderNo: "",
    ExperimentNo: "",
    DocumentType: 0,
    QtytoShip: 0,
    QuantityShipped: 0,
    AppliestoEntry: "",
    Status: 0,
    FromLocationCode: "",
    QtyKhaDung: 0,
  };

  const [item, setItem] = useState(initState);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleSelect = (name, value, resetFields) => {
    setItem((pre) => ({
      ...pre,
      [name]: value,
      ...resetFields,
    }));
  };

  const handleClear = () => {
    setItem(initState);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    //validate
    if (!item.ItemNo || !item.UnitofMeasureCode) {
      setNotic({
        result: "error",
        message: "Vui lòng nhập đầy đủ thông tin bắt buộc!!!",
      });
      setIsLoading(false);
      return;
    } else {
      let strcolin =
        "[Item No_], [Unit of Measure Code], [Quantity], [Item Name], [To Location Code], [Service Order No_], [Experiment No_], [Document Type], [Qty_ to Ship], [Quantity Shipped], [Applies-to Entry], [Status], [From Location Code], [Qty_ KhaDung], [Document No_]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "Transfer Planning Line",
        strcolin
      );

      if (H) {
        let strSql = H.value[0];
        strSql = strSql.replaceAll("_0Item No_0_", item.ItemNo);
        strSql = strSql.replaceAll(
          "_0Unit of Measure Code0_",
          item.UnitofMeasureCode
        );
        strSql = strSql.replaceAll("_0Quantity0_", item.Quantity);
        strSql = strSql.replaceAll("_0Item Name0_", item.ItemName);
        strSql = strSql.replaceAll("_0To Location Code0_", item.ToLocationCode);
        strSql = strSql.replaceAll(
          "_0Service Order No_0_",
          item.ServiceOrderNo
        );
        strSql = strSql.replaceAll("_0Experiment No_0_", item.ExperimentNo);
        strSql = strSql.replaceAll("_0Document Type0_", item.DocumentType);
        strSql = strSql.replaceAll("_0Qty_ to Ship0_", item.QtytoShip);
        strSql = strSql.replaceAll(
          "_0Quantity Shipped0_",
          item.QuantityShipped
        );
        strSql = strSql.replaceAll("_0Applies-to Entry0_", item.AppliestoEntry);
        strSql = strSql.replaceAll("_0Status0_", item.Status);
        strSql = strSql.replaceAll(
          "_0From Location Code0_",
          item.FromLocationCode
        );
        strSql = strSql.replaceAll("_0Qty_ KhaDung0_", item.QtyKhaDung);
        strSql = strSql.replaceAll("_0Document No_0_", headerNo);

        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);

        if (pC.value[0].toString() === "success") {
          ResetValueColumn();
          await GetListItem(Page, headerNo);
          setNotic({
            result: "success",
            message: "Bạn đã thêm mới chi tiết đơn hàng thành công!!!",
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
          opens="add-transfer-planning-line"
        ></Modal.Open>
        <Modal.Body
          name="add-transfer-planning-line"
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
                <Label name="Mshh" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.ItemNo}
                  name={"ItemNo"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLItemNo}
                  resetFields={{ UnitofMeasureCode: "", ServiceOrderNo: "" }}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="ĐVT" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.UnitofMeasureCode}
                  name={"UnitofMeasureCode"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  trigger={item.ItemNo}
                  strSQL={strSQLUnitofMeasure(item.ItemNo)}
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
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Đến Kho" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                {/* <SelectList
                  value={item.ToLocationCode}
                  name={"ToLocationCode"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLLocationCode}
                /> */}
                <Input
                  id="ToLocationCode"
                  name="ToLocationCode"
                  value={item.ToLocationCode}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã CTKM" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.ServiceOrderNo}
                  name={"ServiceOrderNo"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  trigger={item.ItemNo}
                  strSQL={strSQLServiceOrderNo(item.ItemNo)}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên CTKM" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="ExperimentNo"
                  name="ExperimentNo"
                  value={item.ExperimentNo}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Loại" />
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
                <Label name="SL Dự Tạo ĐH" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  type="number"
                  id="QtytoShip"
                  name="QtytoShip"
                  value={item.QtytoShip}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số Lượng Đã Tạo ĐH" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="QuantityShipped"
                  name="QuantityShipped"
                  type="number"
                  value={item.QuantityShipped}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số ĐH đã tạo" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="AppliestoEntry"
                  name="AppliestoEntry"
                  value={item.AppliestoEntry}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Trạng Thái" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input id="Status" name="Status" value={item.Status} readOnly />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Từ Kho" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                {/* <SelectList
                  value={item.FromLocationCode}
                  name={"FromLocationCode"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLLocationCode}
                /> */}
                <Input
                  id="FromLocationCode"
                  name="FromLocationCode"
                  value={item.FromLocationCode}
                  readOnly
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="." />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="QtyKhaDung"
                  name="QtyKhaDung"
                  value={item.QtyKhaDung}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
          </div>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}

export default AddTransferPlanningLine;
