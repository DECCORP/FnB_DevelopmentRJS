import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import { Label, Loading, Modal, Input, Notic } from "../../Common";
import moment from "moment";

function AddOrganization({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListDef,
  listDef,
  PageF,
  userID,
}) {
  const initState = {
    OrganizationCode: "",
    OrganizationName: "",
    Address: "",
    Taxno: "",
    PhoneNumber: "",
    Fax: "",
  };

  const [item, setItem] = useState(initState);
  const [isLoading, setIsLoading] = useState(false);
  const [notic, setNotic] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleClear = () => {
    setItem(initState);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    //validate    
    let result = "";
    let message = "";
    if (!item.OrganizationCode.trim()) {
      result = "Error";
      message += "Bạn chưa nhập mã Chi, Đảng bộ!!!.\r\n";
    }
    const CodePattern = /^[A-Za-z0-9]+$/;
    if (!CodePattern.test(item.OrganizationCode)) {
      result = "Error";
      message += "Mã chỉ được nhập các ký tự [A-z 0-9]!!!.\r\n";
    }
    else {
      let CheckResult = listDef.filter((item) => {
        return item.Code === item.OrganizationCode;
      });
      if (CheckResult.length > 0) {
        result = "Error";
        message += "Mã " + item.OrganizationCode + " đã tồn tại!!!.\r\n ";
      }
    }
    if (result!=="") {
      setNotic({
        result: result,
        message: message,
      });
      setIsLoading(false);
      return;
    } else {
      let strcolin =
        "[OrganizationCode], [OrganizationName], [Address], [Taxno], [PhoneNumber], [Fax], [LastDateModified], [LastUserModified], [LoginID]";

      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "Organization",
        strcolin
      );

      if (H) {
        let strSql = H.value[0];
        strSql = strSql.replaceAll(
          "_0OrganizationCode0_",
          item.OrganizationCode
        );

        strSql = strSql.replaceAll(
          "_0OrganizationName0_",
          item.OrganizationName
        );
        strSql = strSql.replaceAll("_0Address0_", item.Address);
        strSql = strSql.replaceAll("_0Taxno0_", item.Taxno);
        strSql = strSql.replaceAll("_0PhoneNumber0_", item.PhoneNumber);
        strSql = strSql.replaceAll("_0Fax0_", item.Fax);
        strSql = strSql.replaceAll(
          "_0LastDateModified0_",
          moment(new Date()).format("yyyy-MM-DD HH:mm:ss")
        );
        strSql = strSql.replaceAll("_0LastUserModified0_", "");
        strSql = strSql.replaceAll("_0LoginID0_", userID);

        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);

        if (pC.value[0].toString() === "success") {
          ResetValueColumn();
          await GetListDef(PageF);
          setNotic({
            result: "success",
            message: "Bạn đã thêm mới Chi, Đảng bộ thành công!!!",
          });
          handleClear();
          setIsLoading(false);
          return { status: "success" };
        } else {
          setNotic({
            result: "error",
            message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
            // message: "Đã xảy ra lỗi! Vui lòng thử lại!",
          });
          setIsLoading(false);
        }
      }
    }
  };

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#02c41c] hover:bg-green-600"
          title={<FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />}
          opens="add-organization"
        ></Modal.Open>
        <Modal.Body
          name="add-organization"
          title="Thêm mới Chi, Đảng bộ"
          closeBtn
          titleBtn="Thêm mới"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap items-center justify-start w-[800px] max-[799px]:w-full px-1">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="OrganizationCode"
                  name="OrganizationCode"
                  value={item.OrganizationCode}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="OrganizationName"
                  name="OrganizationName"
                  value={item.OrganizationName}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Địa chỉ" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Address"
                  name="Address"
                  value={item.Address}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số Tax" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Taxno"
                  name="Taxno"
                  value={item.Taxno}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số điện thoại" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PhoneNumber"
                  name="PhoneNumber"
                  value={item.PhoneNumber}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số fax" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Fax"
                  name="Fax"
                  value={item.Fax}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
      {notic?.result ? (
        <>
          <div className="modal" id="md1">
            <div className="modaldiv2">
              <Notic
                type={0}
                title={notic.result === "success" ? "Thành công" : "Lỗi"}
                content={notic.message}
                typeW={notic.result === "success" ? "s" : "e"}
                clear={() => setNotic(null)}
              />
            </div>
          </div>
          <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
        </>
      ) : null}
    </>
  );
}

export default AddOrganization;
