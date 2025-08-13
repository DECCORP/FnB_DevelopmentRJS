import { useState } from "react";
import AccessData from "../../AccessData/AccessData";

function UploadFileTest({ idsql, pwsql, path }) {
  const [fileUpload, setFileUpload] = useState({
    fileName: null,
    base64URL: "",
  });

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      let baseURL = "";
      let reader = new FileReader();

      reader.readAsDataURL(file);

      reader.onload = () => {
        baseURL = reader.result.split(";base64,")[1];
        resolve(baseURL);
      };

      reader.onerror = () => {
        reject(reader.error);
      };
    });
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];

    convertToBase64(file)
      .then((result) => {
        setFileUpload((pre) => ({
          ...pre,
          base64URL: result,
          fileName: file.name,
        }));
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleSubmit = async () => {
    const response = await AccessData.UploadFileServer(
      idsql,
      pwsql,
      path,
      fileUpload.fileName,
      fileUpload.base64URL
    );

    if (response.value[0][0] === "success") {
      alert("Upload file thành công");
    } else {
      alert(response.value[0][0]);
    }
  };

  return (
    <>
      <input type="file" name="file" onChange={handleFileInputChange} />
      <button onClick={handleSubmit}>Submit</button>
    </>
  );
}

export default UploadFileTest;
