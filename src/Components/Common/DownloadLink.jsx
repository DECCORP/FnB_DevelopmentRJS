import React from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../../Context/AppProvider";

const DownloadLink = ({ url, fileName, children, ...props }) => {
  const { setNotic } = useAppContext();
  const handleDownload = (e) => {
    e.preventDefault();
    fetch(url)
      .then((response) => response.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(new Blob([blob]));
        const link = document.createElement("a");
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      })
      .catch((error) => {
        setNotic({
          result: "error",
          message: "Xảy ra lỗi khi tải file " + fileName,
        });
      });
  };

  return (
    <Link to={url} onClick={(e) => handleDownload(e)} {...props}>
      {children}
    </Link>
  );
};

export default DownloadLink;
