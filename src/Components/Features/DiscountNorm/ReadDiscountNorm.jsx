import * as Icons from "react-icons/bs";
import Modal from "../../Common/Modal";
import Label from "../../Common/Label";
import Input from "../../Common/Input";
import InputContainer from "../../Container/InputContainer";
import AccessData from "../../../AccessData/AccessData";

function ReadDiscountNorm({ itemSelect, campaignNo }) {
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#0F3ED5]"
          title={<Icons.BsInfo size={20} color="#fff" />}
          opens="read-discount-norm"
        />
        <Modal.Body
          name="read-discount-norm"
          title={`Xem thông tin dữ liệu ${campaignNo}`}
          closeBtn
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input id="No" name="No" value={itemSelect.No} />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="% GGiá" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="SalesoffPercent"
                  name="SalesoffPercent"
                  value={AccessData.FormatCurrency(
                    itemSelect.SalesoffPercent,
                    2,
                    ","
                  )}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Doanh Số Tối Thiểu" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="MinTurnover"
                  name="MinTurnover"
                  value={AccessData.FormatCurrency(
                    itemSelect.MinTurnover,
                    2,
                    ","
                  )}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Doanh Số Tối Đa" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="MaxTurnover"
                  name="MaxTurnover"
                  value={AccessData.FormatCurrency(
                    itemSelect.MaxTurnover,
                    2,
                    ","
                  )}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số Lượng Nhóm" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="QuantityGroup"
                  name="QuantityGroup"
                  value={itemSelect.QuantityGroup}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Loại Quà Tặng" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input id="Type" name="Tyoe" value={itemSelect.TypeDesc} />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Quà Tặng theo mức CK" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input id="GifCode" name="GifCode" value={itemSelect.GifCode} />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên Quà Tặng" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input id="FName" name="FName" value={itemSelect.FName} />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="ĐVT" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="UnitofMeasure"
                  name="UnitofMeasure"
                  value={itemSelect.UnitofMeasure}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="SL Quà Tặng" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="ContractProgress"
                  name="ContractProgress"
                  value={AccessData.FormatCurrency(
                    itemSelect.ContractProgress,
                    2,
                    ","
                  )}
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
                  value={itemSelect.StatusDesc}
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default ReadDiscountNorm;
