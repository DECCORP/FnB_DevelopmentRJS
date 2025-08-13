import FileHelper from "../Helpers/fileHelper";
import DownloadLink from "./DownloadLink";
import { MdOutlineFileDownload } from "react-icons/md";

const isFilePDF = (file) => file.endsWith(".pdf");
const isFileImage = (file) => /\.(jpg|jpeg|png)$/i.test(file);

function FileEmbedder({ fileUrl, fileName }) {
  if (isFilePDF(fileUrl)) {
    return (
      <div className="w-full h-[700px]">
        <iframe
          title="Requirement Document"
          width="100%"
          height="100%"
          type="application/pdf"
          src={fileUrl}
        ></iframe>
      </div>
    );
  } else if (isFileImage(fileUrl)) {
    // Handle image embedding
    return (
      <div className="w-full h-auto flex justify-center">
        <img src={fileUrl} alt="Embedded file" className="max-w-full h-auto" />
      </div>
    );
  } else {
    return (
      <div className="p-2 text-center font-semibold text-gray-500">
        <p className="font-semibold">
          Loại tệp tin không được hỗ trợ hiển thị.
        </p>
        <DownloadLink
          url={fileUrl}
          fileName={FileHelper.RemoveTimeStamp(fileName)}
          className="p-2 flex items-center justify-center gap-1 text-blue-500"
        >
          <MdOutlineFileDownload size={18} />
          <p>Tải xuống</p>
          <p>({FileHelper.RemoveTimeStamp(fileName)})</p>
        </DownloadLink>
      </div>
    );
  }
}

export default FileEmbedder;
