import { useEffect, useState } from "react";
import moment from "moment";
import { Select } from "antd";
import * as IconsRi from "react-icons/ri";
import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import { Label, Loading, Modal, Input } from "../../Common";

function UpdateSalesCreditMemoHeader({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListDef,
  PageF,
  itemSelect,
  ReloadDataSelected,
  setNotic,
}) {
  const [item, setItem] = useState(itemSelect);
  // const [itemDocNo, setItemDocNo] = useState();
  // const [listAppliestoDocNo, setListAppliestoDocNo] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  
  // const handleCheckbox = (name) => {
  //   setItem((pre) => ({
  //     ...pre,
  //     [name]: pre[name] === 1 ? 0 : 1,
  //   }));
  // };

  // const handleSelect = (name, value) => {
  //   setItem((pre) => ({
  //     ...pre,
  //     [name]: value,
  //   }));
  // };

  
  const handleClear = () => {
    setItem(itemSelect);
    // setItemCustomer(itemSelect.SelltoCustomerNo);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    let strSql = "UPDATE [Sales Header] set ";
    strSql += "[Posting Date] = N'" + item.PostingDate + "',";
    strSql += "[Posting Description] = N'" + item.PostingDescription + "',";
    strSql += "[External Document No_] = N'" + item.ExternalDocumentNo + "',";
    strSql +=
      "[Document Date] = N'" +
      moment(item.DocumentDate).format("yyyy-MM-DD") +
      "'";
    strSql += " WHERE [RowID] = " + item.RowID;

    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      await ReloadDataSelected(item.No);
      setIsLoading(false);
      setNotic({
        result: "success",
        message: `Bạn đã cập nhật đơn hàng ${item.No} thành công!!!`,
      });
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
      });
      setIsLoading(false);
    }
  };


  useEffect(() => {
    setItem(itemSelect);
  }, [itemSelect?.No]);

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
          opens="edit-sales-order-header-001-shop"
        ></Modal.Open>
        <Modal.Body
          name="edit-sales-order-header-001-shop"
          title="Chỉnh sửa dữ liệu"
          closeBtn
          titleBtn="Cập nhật"
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
           <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">  
           <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày Ghi Số" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PostingDate"
                  name="PostingDate"
                  type="date"
                  value={moment(item.PostingDate).format("yyyy-MM-DD")}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Diễn Giải" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PostingDescription"
                  name="PostingDescription"
                  value={item.PostingDescription}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Chứng Từ Ngoại" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="ExternalDocumentNo"
                  name="ExternalDocumentNo"
                  value={item.ExternalDocumentNo}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
           
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày HĐ" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="DocumentDate"
                  name="DocumentDate"
                  type="date"
                  value={moment(item.DocumentDate).format("yyyy-MM-DD")}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>           
      
          </div>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}

export default UpdateSalesCreditMemoHeader;
