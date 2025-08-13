import * as Icons from "react-icons/bs";
import InputContainer from "../../Container/InputContainer";
import { Label, Modal, Input, SelectList } from "../../Common";

function ReadTransferPlanningLine({ item, headerNo }) {
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#0F3ED5]"
          title={<Icons.BsInfo size={20} color="#fff" />}
          opens="read-transfer-planning-line"
        ></Modal.Open>
        <Modal.Body
          name="read-transfer-planning-line"
          title={`Xem thông tin dữ liệu ${headerNo}`}
          closeBtn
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
                  readOnly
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
                  value={item.DocumentTypeDesc}
                  name={"DocumentType"}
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
                <Input
                  id="Status"
                  name="Status"
                  value={item.StatusDesc}
                  readOnly
                />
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
    </>
  );
}

export default ReadTransferPlanningLine;
