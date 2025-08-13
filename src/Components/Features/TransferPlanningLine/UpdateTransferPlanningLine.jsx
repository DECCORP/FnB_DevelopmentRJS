import { useEffect, useState } from "react";
import * as IconsRi from "react-icons/ri";
import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import { Label, Loading, Modal, Input, SelectList } from "../../Common";
import {
  strSQLDocType,
  strSQLServiceOrderNo,
  strSQLUnitofMeasure,
} from "../../../SQLQueries/TransferPlanningLineQueries";

function UpdateTransferPlanningLine({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListItem,
  Page,
  headerNo,
  setNotic,
  itemSelect,
}) {
  const [item, setItem] = useState(itemSelect);
  const [isLoading, setIsLoading] = useState(false);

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
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    //Check validation
    if (false) {
    } else {
      let strSql = " UPDATE [Transfer Planning Line] SET ";
      strSql += "[Unit of Measure Code] = N'" + item.UnitofMeasureCode + "',";
      strSql += "[Quantity] = " + item.Quantity + ",";
      strSql += "[Item Name] = N'" + item.ItemName + "',";
      strSql += "[To Location Code] = '" + item.ToLocationCode + "',";
      strSql += "[Service Order No_] = '" + item.ServiceOrderNo + "',";
      strSql += "[Experiment No_] = N'" + item.ExperimentNo + "',";
      strSql += "[Document Type] = " + item.DocumentType + ",";
      strSql += "[Qty_ to Ship] = " + item.QtytoShip + ",";
      strSql += "[Quantity Shipped] = " + item.QuantityShipped + ",";
      strSql += "[Applies-to Entry] = N'" + item.AppliestoEntry + "',";
      strSql += "[Status] = " + item.Status + ",";
      strSql += "[From Location Code] = '" + item.FromLocationCode + "',";
      strSql += "[Qty_ KhaDung] = " + item.QtyKhaDung;
      strSql += " WHERE [RowID] = " + item.RowID;

      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListItem(Page, headerNo);
        setIsLoading(false);
        setNotic({
          result: "success",
          message: `Cập nhật thành công mã hàng hóa ${itemSelect.ItemNo} thành công!!!`,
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
          opens="update-transfer-planning-line"
        ></Modal.Open>
        <Modal.Body
          name="update-transfer-planning-line"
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
                <Label name="Mshh" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Label
                  name={item.ItemNo}
                  className="text-red-500 font-semibold"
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

export default UpdateTransferPlanningLine;
