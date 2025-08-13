import { useState } from "react";
import * as IconsMd from "react-icons/md";
import * as IconsIO5 from "react-icons/io5";
import { InputContainer } from "../../Container";
import { Label, ModalImage } from "../../Common";
import moment from "moment";
import { useLocation } from "react-router-dom";
const formatDate = "yyyy-MM-DD HH:mm";

export function InformationDetail({ itemSelect }) {
  const URLQRCode = useLocation().state.params.tb[0].URLQRCode;
  const [openImage, setOpenImage] = useState(null);
  return (
    <>
      <InputContainer type="">
        <div className="w-full border-[#d6d6d6] border-b-[1px] bg-white pt-2">
          <Label className="font-medium text-sm" name={itemSelect.Name} />
        </div>
      </InputContainer>
      <InputContainer type="detail">
        <div className="w-2/5 pl-2">
          <Label name="Người chủ trì" />
        </div>
        <div className="w-3/5 border-[#d6d6d6] border-b-[1px] bg-white">
          <Label className="font-medium" name={itemSelect.HostCode} />
        </div>
      </InputContainer>
      <InputContainer type="detail">
        <div className="w-2/5 pl-2">
          <Label name="Số phiên họp" />
        </div>
        <div className="w-3/5 border-[#d6d6d6] border-b-[1px] bg-white">
          <Label className="font-medium" name={itemSelect.TurnNumber} />
        </div>
      </InputContainer>
      <InputContainer type="detail">
        <div className="w-2/5 pl-2">
          <Label name="Ngày bắt đầu" />
        </div>
        <div className="w-3/5 border-[#d6d6d6] border-b-[1px] bg-white">
          <Label
            className="font-medium"
            name={moment(itemSelect.StartingDate).format(formatDate)}
          />
        </div>
      </InputContainer>
      <InputContainer type="detail">
        <div className="w-2/5 pl-2">
          <Label name="Ngày kết thúc" />
        </div>
        <div className="w-3/5 border-[#d6d6d6] border-b-[1px] bg-white">
          <Label
            className="font-medium"
            name={moment(itemSelect.EndingDate).format(formatDate)}
          />
        </div>
      </InputContainer>
      <InputContainer type="detail">
        <div className="w-2/5 pl-2">
          <Label name="Địa điểm cuộc họp" />
        </div>
        <div className="w-3/5 border-[#d6d6d6] border-b-[1px] bg-white">
          <Label className="font-medium" name={itemSelect.NameLocation} />
        </div>
      </InputContainer>
      <InputContainer type="detail">
        <div className="w-2/5 pl-2">
          <Label name="Phân loại cuộc họp" />
        </div>
        <div className="w-3/5 border-[#d6d6d6] border-b-[1px] bg-white">
          <Label className="font-medium" name={itemSelect.DescriptionT} />
        </div>
      </InputContainer>
      <InputContainer type="detail">
        <div className="w-2/5 pl-2">
          <Label name="Chỉ định người tham dự" />
        </div>
        <div className="w-3/5 border-[#d6d6d6] border-b-[1px] bg-white">
          {parseInt(itemSelect.Ref) === 1 ? (
            <IconsMd.MdOutlineCheckBox
              className="m-auto"
              size={16}
              color="#1c00d4"
            />
          ) : (
            <IconsMd.MdOutlineCheckBoxOutlineBlank
              className="m-auto"
              size={18}
              color="#1c00d4"
            />
          )}
        </div>
      </InputContainer>
      <InputContainer type="detail">
        <div className="w-2/5 pl-2">
          <Label name="Thời hạn hiển thị" />
        </div>
        <div className="w-3/5 border-[#d6d6d6] border-b-[1px] bg-white">
          <Label
            className="font-medium"
            name={moment(itemSelect.FinishDate).format(formatDate)}
          />
        </div>
      </InputContainer>
      <InputContainer type="detail">
        <div className="w-2/5 pl-2">
          <Label name="QR Code cuộc họp" />
        </div>
        <div className="w-3/5 border-[#d6d6d6] border-b-[1px] bg-white flex justify-items-center">
          <Label className="font-medium" name={itemSelect.QRCode} />
          <div className="m-auto cursor-pointer">
            {itemSelect.FileName ? (
              <IconsIO5.IoQrCodeSharp
                size={12}
                onClick={() => {
                  setOpenImage(itemSelect.FileName);
                }}
                color="blue"
              />
            ) : null}
          </div>
        </div>
      </InputContainer>
      <InputContainer type="detail">
        <div className="w-2/5 pl-2">
          <Label name="Đã khóa" />
        </div>
        <div className="w-3/5 border-[#d6d6d6] border-b-[1px] bg-white">
          {parseInt(itemSelect.Blocked) === 1 ? (
            <IconsMd.MdOutlineCheckBox
              className="m-auto"
              size={16}
              color="#1c00d4"
            />
          ) : (
            <IconsMd.MdOutlineCheckBoxOutlineBlank
              className="m-auto"
              size={18}
              color="#1c00d4"
            />
          )}
        </div>
      </InputContainer>
      <InputContainer type="detail">
        <div className="w-2/5 pl-2">
          <Label name="Trạng thái" />
        </div>
        <div className="w-3/5 border-[#d6d6d6] border-b-[1px] bg-white">
          <Label className="font-medium" name={itemSelect.DescriptionS} />
        </div>
      </InputContainer>
      <InputContainer type="detail">
        <div className="w-2/5 pl-2">
          <Label name="Ngày cập nhật" />
        </div>
        <div className="w-3/5 border-[#d6d6d6] border-b-[1px] bg-white">
          <Label
            className="font-medium"
            name={moment(itemSelect.LastDateModified).format(formatDate)}
          />
        </div>
      </InputContainer>
      <InputContainer type="detail">
        <div className="w-2/5 pl-2">
          <Label name="Người cập nhật" />
        </div>
        <div className="w-3/5 border-[#d6d6d6] border-b-[1px] bg-white">
          <Label className="font-medium" name={itemSelect.LastUserModified} />
        </div>
      </InputContainer>
      <InputContainer type="detail">
        <div className="w-2/5 pl-2">
          <Label name="Người tạo" />
        </div>
        <div className="w-3/5 border-[#d6d6d6] border-b-[1px] bg-white">
          <Label className="font-medium" name={itemSelect.LoginID} />
        </div>
      </InputContainer>
      {openImage ? (
        <ModalImage close={setOpenImage} title={itemSelect.Name}>
          <div className={`w-auto h-auto`}>
            {openImage ? (
              <img
                src={`${URLQRCode}${openImage}.png`}
                alt={"QRCode"}
                className="w-auto h-auto mx-auto"
              />
            ) : null}
            <div className="mt-10">
              <div className="flex justify-between">
                <Label name={"Ngày bắt đầu:"}></Label>
                <Label
                  className={"font-bold"}
                  name={moment(itemSelect.StartingDate).format(
                    "DD-MM-YYYY HH:mm:ss"
                  )}
                ></Label>
              </div>
              <div className="flex justify-between">
                <Label name={"Ngày kết thúc:"}></Label>
                <Label
                  className={"font-bold"}
                  name={moment(itemSelect.EndingDate).format(
                    "DD-MM-YYYY HH:mm:ss"
                  )}
                ></Label>
              </div>
              <div className="flex justify-between">
                <Label name={"Người chủ trì:"}></Label>
                <Label
                  className={"font-bold"}
                  name={itemSelect.HostCode}
                ></Label>
              </div>
              <div className="flex justify-between">
                <Label name={"Địa điểm cuộc họp:"}></Label>
                <Label
                  className={"font-bold"}
                  name={itemSelect.NameLocation}
                ></Label>
              </div>
            </div>
          </div>
        </ModalImage>
      ) : null}
    </>
  );
}
