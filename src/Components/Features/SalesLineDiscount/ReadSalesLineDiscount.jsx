import * as Icons from "react-icons/bs";
import Modal from "../../Common/Modal";
import Label from "../../Common/Label";
import Input from "../../Common/Input";
import InputContainer from "../../Container/InputContainer";
import AccessData from "../../../AccessData/AccessData";
import Checkbox from "../../Common/Checkbox";

function ReadSalesLineDiscount({ itemSelect, campaignNo }) {
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#0F3ED5]"
          title={<Icons.BsInfo size={20} color="#fff" />}
          opens="read-sales-line-discount"
        />
        <Modal.Body
          name="read-sales-line-discount"
          title={`Xem thông tin dữ liệu ${campaignNo}`}
          closeBtn
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã SP" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="ItemCode"
                  name="ItemCode"
                  value={itemSelect.ItemCode}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên SP" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input id="FName" name="FName" value={itemSelect.ItemName} />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số Lượng Tối Thiểu" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="MinimumQuantity"
                  name="MinimumQuantity"
                  value={AccessData.FormatCurrency(
                    itemSelect.MinimumQuantity,
                    2,
                    ","
                  )}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="ĐVT" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="UnitofMeasureCode"
                  name="UnitofMeasureCode"
                  value={itemSelect.UnitofMeasureCode}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Loại Quà Tặng" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="GifType"
                  name="GifType"
                  value={itemSelect.GifTypeDesc}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Quà Tặng" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input id="GifCode" name="GifCode" value={itemSelect.GifCode} />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên Quà Tăng" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="FGifName"
                  name="FGifName"
                  value={itemSelect.FGifName}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="SLG Hàng KM" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="GifQuantity"
                  name="GifQuantity"
                  value={AccessData.FormatCurrency(
                    itemSelect.GifQuantity,
                    2,
                    ","
                  )}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="ĐVT" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input id="GifUOM" name="GifUOM" value={itemSelect.GifUOM} />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tỷ Lệ Chiết Khấu" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="LineDiscount"
                  name="LineDiscount"
                  value={AccessData.FormatCurrency(
                    itemSelect.LineDiscount,
                    2,
                    ""
                  )}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="ComBo" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Checkbox value={itemSelect.combo} />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default ReadSalesLineDiscount;
