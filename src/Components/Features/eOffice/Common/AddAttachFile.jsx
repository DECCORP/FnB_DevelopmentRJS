import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../Context/AppProvider";
import { InputFile } from "../../../Common";
import UploadFileServices from "../../../../Services/UploadFile.service";
import EOfficeDocumentEntryServices from "../../../../Services/EOfficeDocumentEntry.service";
import AccessData from "../../../../AccessData/AccessData";
import { getSQLInsertDE } from "../../../../Services/DocumentEntry.service";

function AddAttachFile({ parentCode, GetListDocumentEntry }) {
  const { setLoading, setNotic } = useAppContext();
  const {
    id: idsql,
    pw: pwsql,
    UserID,
    UploadFile,
  } = useLocation().state.params.tb[0];

  const handleAddFile = async (file) => {
    /*
            2. Upload file to server
            3. Upload data to db
        */
    setLoading(true);
    //1
    // const isExistingFile = await UploadFileServices.getCountFile({
    //     idsql,
    //     pwsql,
    //     filename: file.name
    // });

    // if (isExistingFile > 0) {
    //     setNotic({
    //         result: "error",
    //         message: "Tệp tin: " + file.name + " đã tồn tại!!!",
    //     })
    //     setLoading(false);
    //     return;
    // }
    //2
    let filename = "";
    try {
      filename = await UploadFileServices.UploadSingleFile({
        idsql,
        pwsql,
        UploadFileLocation: `${UploadFile}Files/`,
        file,
      });
    } catch (err) {
      setNotic({
        result: "error",
        message: `Đã xảy ra lỗi! ${err.message}`,
      });
      setLoading(false);
      return;
    }

    //3 [EOfficeDocumentEntry], [Document Entry]
    const objData = {
      TableName: "RequirementDocument",
      AttachFile: filename,
      DocumentNo: parentCode,
      LoginID: UserID,
    };

    const [sqlEOfficeDocumentEntry, sqlDocumentEntry] = await Promise.all([
      EOfficeDocumentEntryServices.getSQLInsert({ idsql, pwsql, objData }),
      getSQLInsertDE({ idsql, pwsql, objData }),
    ]);

    let pC = await AccessData.SetDatabase(
      idsql,
      pwsql,
      `${sqlEOfficeDocumentEntry};${sqlDocumentEntry}`
    );

    if (pC.value[0].toString() === "success") {
      await GetListDocumentEntry(parentCode);
      setNotic({
        result: "success",
        message: "Thêm mới thành công",
      });
      setLoading(false);
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
      });
      setLoading(false);
    }
  };

  return <InputFile files={[]} name="import" onAddFile={handleAddFile} />;
}

export default AddAttachFile;
