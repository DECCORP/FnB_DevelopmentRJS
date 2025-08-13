import { Badge, Modal as ModalAntd } from "antd";
import { useState } from "react";
import { MdAttachFile } from "react-icons/md";
import { useLocation } from "react-router-dom";
import { isFileExtensionAllowed } from "../Helpers/validateForm";
import { MdOutlineFileDownload } from "react-icons/md";
import DownloadLink from "../Common/DownloadLink";

const resultApproval = {
  1: { text: "Phê duyệt", color: "green" },
  2: { text: "Xin ý kiến nhận xét, đánh giá", color: "yellow" },
  3: { text: "Bổ sung thông tin", color: "blue" },
  4: { text: "Từ chối", color: "red" },
};

function ApprovalHistoryCard({ data }) {
  const { URLUploadFile } = useLocation().state.params.tb[0];
  const [isOpenModal, setIsOpenModal] = useState(false);

  return (
    <>
      <div className="w-[640px] mb-2 bg-gray-100  shadow-md rounded-lg">
        <Badge.Ribbon
          text={resultApproval[data.Result].text}
          color={resultApproval[data.Result].color}
        >
          <div className="p-2">
            <h4 className="font-bold">{data.Name}</h4>
            <div className="flex gap-4">
              <span className="text-gray-500">{data.Approver}</span>
              <span className="text-gray-500 italic">{data.PostingDate}</span>
            </div>
          </div>
        </Badge.Ribbon>
        <div className="p-2">
          <span className="text-wrap">{data.Description}</span>
          {isFileExtensionAllowed(
            ["pdf", "png", "jpg", "jpeg"], // test
            data.AttachFile
          ) ? (
            <div
              className="flex items-center gap-1 font-semibold text-blue-400 mt-2 cursor-pointer hover:underline"
              onClick={() => setIsOpenModal(true)}
            >
              <MdAttachFile />
              <span className="">{data.AttachFile}</span>
            </div>
          ) : data.AttachFile ? (
            <div className="flex items-center gap-1 font-semibold text-blue-400 mt-2 cursor-pointer hover:underline">
              <MdOutlineFileDownload />
              <DownloadLink
                url={`${URLUploadFile}Files/${data.AttachFile}`}
                fileName={data.AttachFile}
              >
                <span className="">{data.AttachFile}</span>
              </DownloadLink>
            </div>
          ) : null}
        </div>
      </div>
      <ModalAntd
        title={data.AttachFile}
        open={isOpenModal}
        onOk={() => setIsOpenModal(false)}
        okType="text"
        onCancel={() => setIsOpenModal(false)}
        cancelText="Đóng"
        width={600}
        style={{ minHeight: "600px" }}
      >
        <iframe
          title={data.AttachFile}
          src={`${URLUploadFile}Files/${data.AttachFile}`}
          frameborder="0"
          className="mx-auto w-full min-h-96 overflow-hidden"
        ></iframe>
      </ModalAntd>
    </>
  );
}

export default ApprovalHistoryCard;
