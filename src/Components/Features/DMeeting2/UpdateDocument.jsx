import InputContainer from "../../Container/InputContainer";
import { Label, Modal, Input, SelectList } from "../../Common";

import { strSQLCategoryCode } from "../../../SQLQueries/DMeetingDocumentEntry";
import InputFile from "../../Common/InputFile";

import { MdOutlineEdit } from "react-icons/md";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { checkFileExisted } from "../../../Services/DocumentEntry.service";
import { useAppContext } from "../../../Context/AppProvider";
import AccessData from "../../../AccessData/AccessData";
import moment from "moment";

function UpdateDocument({ itemSelect, reloadData, DMeetingCode }) {
  const {
    id,
    pw,
    UserID,
    UploadFile: PathUploadFile,
  } = useLocation().state.params.tb[0];
  const { setNotic, setLoading } = useAppContext();
  const [document, setDocument] = useState({});
  const [file, setFile] = useState([]);

  const handleClear = () => {
    setDocument(itemSelect);
    setFile([{ name: itemSelect.name.file }]);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDocument((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleInputChange = (fileObjs) => {
    setFile([fileObjs]);
  };

  const handleSubmit = async () => {
    setLoading(true);
    const fileUpload = file[0];
    if (fileUpload.name !== itemSelect.name.file) {
      // file có thay đổi
      const fileExisted = await checkFileExisted(id, pw, fileUpload.name);

      if (fileExisted.value[0][0].fileCount > 0) {
        setNotic({
          result: "error",
          message: "File " + fileUpload.name + " đã tồn tại!!!",
        });
        setLoading(false);
        return;
      }

      try {
        await AccessData.UploadFileServer(
          id,
          pw,
          `${PathUploadFile}Files/`,
          fileUpload.name,
          fileUpload.base64URL
        );
      } catch (err) {
        setNotic({
          result: "error",
          message: "Xảy ra lỗi khi tải file",
        });
        setLoading(false);
        return;
      }
    }

    let sqlInsert = `UPDATE [Document Entry] SET 
        [Attach File] = N'${fileUpload.name}',
        [User ID] = N'${UserID}',
        [Description] = N'${document.description}',
        [Category Code] = N'${document.category.code}',
        [Last Date Modified] = '" +moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}',
        [Last User Modified] = '${UserID}'
        WHERE [Attach File] = '${document.name.file}' AND [Document No_] = '${DMeetingCode}';
        UPDATE [DMeetingDocumentEntry] SET 
        [AttachFile] = N'${fileUpload.name}',
        [UserID] = N'${UserID}',
        [Description] = N'${document.description}',
        [CategoryCode] = N'${document.category.code}',
        [LastDateModified] = '" +moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}',
        [LastUserModified] = '${UserID}'
        WHERE [RowID] = '${document.key}';
        `;

    let pC = await AccessData.SetDatabase(id, pw, sqlInsert);
    if (pC.value[0].toString() === "success") {
      await reloadData();
      setLoading(false);
      setNotic({
        result: "success",
        message: `Bạn đã cập nhật thông tin văn bản, tài liệu ${document.key} thành công!!!`,
      });
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
      });
      setLoading(false);
    }
  };

  useEffect(() => {
    setDocument(itemSelect);
    setFile([{ name: itemSelect.name?.file }]);
  }, [itemSelect?.key]);

  return (
    <Modal>
      <Modal.Open
        title={
          <MdOutlineEdit
            size={20}
            className="hover:bg-stone-100 text-orange-500"
          />
        }
        opens="update-document-dmt2"
      ></Modal.Open>
      <Modal.Body
        name="update-document-dmt2"
        title="Cập nhật văn bản, tài liệu"
        closeBtn
        titleBtn="Cập nhật"
        typeBtn="success"
        handleSubmit={handleSubmit}
        handleClear={handleClear}
      >
        <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
          <InputContainer type={"file"}>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Tệp tin đính kèm" required />
            </div>
            <div className="w-3/4 border-[#d6d6d6] flex items-center">
              <InputFile
                name="AttachFile"
                files={file}
                onAddFile={handleInputChange}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Ghi chú nội dung" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="description"
                name="description"
                value={document.description}
                onChange={handleChange}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Mã loại văn bản, tài liệu" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <SelectList
                value={document.category?.code}
                onChange={(value) => {
                  setDocument((pre) => ({
                    ...pre,
                    category: {
                      code: value,
                    },
                  }));
                }}
                strSQL={strSQLCategoryCode}
              />
            </div>
          </InputContainer>
        </div>
      </Modal.Body>
    </Modal>
  );
}

export default UpdateDocument;
