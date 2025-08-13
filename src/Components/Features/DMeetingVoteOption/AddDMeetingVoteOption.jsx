import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import {
  Label,
  Loading,
  Modal,
  Input,
} from "../../Common";

import moment from "moment";

function AddDMeetingVoteOption({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListItem,
  Page,
  //mainResponsibilityCenter,
  mainNo,
  mainCode,
  UserID,
  setNotic,
  listDef,
}) {
  const initState = {
    // Initialize temp variable
    DocumentNo: mainNo,
    Code: mainCode,
    OptionCode:"",
    OptionName:"",
    PostingDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    LastDateModified: moment(new Date()).format("yyyy-MM-DD HH:mm"),
    LastUserModified: UserID,
    LoginID: UserID,
  };
  const [tbitem, setItem] = useState(initState);

  const [isLoading, setIsLoading] = useState(false);
    
  // const [itemNoSeries, setItemNoSeries] = useState();
  // const [NoSeries, setNoSeries] = useState([]);
  // const [itemCustomer, setItemCustomer] = useState();
  // const [listSelltoCustomer, setListSelltoCustomer] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  

  // const handleSelectNo = (value) => {
  // setItem((pre) => ({
  //   ...pre,
  //   No: NoSeries[value].Code,
  //   LocationCode: NoSeries[value].LocationCode,
  //   ResponsibilityCenter: NoSeries[value].ResponsibilityCenter,
  //   SourceCode: NoSeries[value].SourceCode,
  // }));
  // };

  const handleClear = () => {
    setItem(initState);
    // setItemNoSeries();
    // setItemCustomer();
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    let message = '';
    let result = ''
    // let CheckResult = listDef.filter((item) => {
    //   return item.OptionCode === tbitem.OptionCode
    // });
    // if (CheckResult.length > 0) {
    //   result = "Error";
    //   message += "Mã " + tbitem.OptionCode +  " đã tồn tại!!!.\r\n";
    // }
    if (tbitem.OptionName.trim().length < 1) {
      result = "Error";
      message += "Nội dung phương án biểu quyết chưa nhập!!!.\r\n";

    }
    if (!moment(tbitem.PostingDate).isValid()) {
      result = "Error";
      message += "Lỗi định dạng thời gian biểu quyết!!!.\r\n";
    }

   
    if (result !== "") {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message
      });
      return
    }
    //validate
    else {
      let strcolin =
        "[DocumentNo],[Code],[OptionCode],[OptionName],[PostingDate],[LastDateModified],[LastUserModified],[LoginID]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "DMeetingVoteOption",
        strcolin
      );

      if (H) {
        let so = await AccessData.GenerateOrderNo(idsql, pwsql, 'DMeetingVoteOption', '');            
        let strSql = H.value[0];
        strSql = strSql.replaceAll("_0DocumentNo0_", AccessData.IsDBNULL(tbitem.DocumentNo,""));
        strSql = strSql.replaceAll("_0Code0_", AccessData.IsDBNULL(tbitem.Code,""));
        strSql = strSql.replaceAll("_0OptionCode0_", AccessData.IsDBNULL(so,""));
        strSql = strSql.replaceAll("_0OptionName0_",  AccessData.IsDBNULL(tbitem.OptionName,""));
        strSql = strSql.replaceAll("_0PostingDate0_",  moment(tbitem.PostingDate).format("yyyy-MM-DD HH:mm"));
        strSql = strSql.replaceAll(
          "_0LastDateModified0_",
          moment(tbitem.LastDateModified).format("yyyy-MM-DD HH:mm")
        );
        strSql = strSql.replaceAll(
          "_0LastUserModified0_",
          tbitem.LastUserModified
        );
        strSql = strSql.replaceAll("_0LoginID0_", tbitem.LoginID);

        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);

        if (pC.value[0].toString() === "success") {
          ResetValueColumn();
          await GetListItem(Page, mainNo,mainCode);
          setNotic({
            result: "success",
            message: `Bạn đã thêm mới thành công!!!`,
          });
          handleClear();
          setIsLoading(false);
          return { status: "success" };
        } else {
          setNotic({
            result: "error",
            message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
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
          title={<FaPlus size={18} color="#fff" title="Thêm mới phương án biểu quyết" />}
          opens="add-sales-order-line-001-shop"
        ></Modal.Open>
        <Modal.Body
          name="add-sales-order-line-001-shop"
          title="Thêm mới phương án biểu quyết"
          closeBtn
          titleBtn="Thêm mới"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap items-center justify-start w-[800px] max-[799px]:w-full px-1">
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã phương án biểu quyết:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="OptionCode"
                  name="OptionCode"
                  value={tbitem.OptionCode}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-3/5 pl-2">
                <Label name="Nội dung phương án biểu quyết:" required/>
              </div>
              <div className="w-4/5 border-[#d6d6d6] border-b-[1px]">
                <Input
                  id="OptionName"
                  name="OptionName"
                  value={tbitem.OptionName}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày tạo:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PostingDate"
                  type="datetime-local"
                  name="PostingDate"
                  value={tbitem.PostingDate}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
          </div>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}

export default AddDMeetingVoteOption;
