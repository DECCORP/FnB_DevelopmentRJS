import * as Icons from "react-icons/bs";
import Modal from "../../Common/Modal";
import Label from "../../Common/Label";
import Input from "../../Common/Input";
import InputContainer from "../../Container/InputContainer";

function ReadSalesItemDiscountShop({ itemSelect, docNo }) {
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#0F3ED5]"
          title={<Icons.BsInfo size={20} color="#fff" />}
          opens="read-sales-item-discount"
        />
        <Modal.Body
          name="read-sales-item-discount"
          title={`Xem thông tin dữ liệu ${docNo}`}
          closeBtn
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã Hàng CK" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="DiscItemNo"
                  name="DiscItemNo"
                  value={itemSelect.DiscItemNo}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên Hàng Hóa" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input id="FItem" name="FItem" value={itemSelect.FItem} />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Hoạt Chất" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="FDescription2"
                  name="FDescription2"
                  value={itemSelect.FDescription2}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Hàm lượng/Nồng độ" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="FDurability"
                  name="FDurability"
                  value={itemSelect.FDurability}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Quy Cách" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="FDesription"
                  name="FDesription"
                  value={itemSelect.FDesription}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhóm Kho" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="FLocation"
                  name="FLocation"
                  value={itemSelect.FLocation}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhà Sản Xuất" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="FManufacturer"
                  name="FManufacturer"
                  value={itemSelect.FManufacturer}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="ĐVT Hàng CK" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="DiscUnitofMeasure"
                  name="DiscUnitofMeasure"
                  value={itemSelect.DiscUnitofMeasure}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="SLG Chiết Khấu" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="DiscountQuantity"
                  name="DiscountQuantity"
                  value={itemSelect.DiscountQuantity}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số Chứng Từ" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="DocumentNo"
                  name="DocumentNo"
                  value={itemSelect.DocumentNo}
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default ReadSalesItemDiscountShop;
