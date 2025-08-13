import { useEffect, useState } from "react";
import Modal from "../../Common/Modal";
import { RiEdit2Line } from "react-icons/ri";
import Input from "../../Common/Input";
import Label from "../../Common/Label";
import InputContainer from "../../Container/InputContainer";
import SelectList from "../../Common/SelectList";
import Checkbox from "../../Common/Checkbox";
import Loading from "../../Common/Loading";
import AccessData from "../../../AccessData/AccessData";
//import Notic from "../../Common/Notic";

import {strSQLInventoryPostingGroup, strSQLVATProductPostingGroup, strSQLCostingMethod} from "../../../SQLQueries/ItemCategory"

function ItemCategoryUpdateRow({
  idsql,
  pwsql,
  initItemCategory,
  listDef,
  GetListDef,
  ResetValueColumn,
  setNotic,
  PageF,
  userID,
}) {
  const [tbItemCategory, setTBItemCategory] = useState(initItemCategory);
  const [isLoading, setIsLoading] = useState(false);
  //const [notic, setNotic] = useState(null);

  useEffect(() => {
    setTBItemCategory(initItemCategory);
  }, [initItemCategory?.RowID]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBItemCategory((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  
  const handleSelect = (name, value) => {
    setTBItemCategory((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleCheckbox = (name) => {
    setTBItemCategory((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };

  const handleClearItemCategory = () => {
    setTBItemCategory(initItemCategory);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    let message = '';
    let result = ''
    // if (AccessData.CheckValidString(tbFinancial.Code) !== true) {
    //   result = "Error";
    //   message += "Mã " + tbFinancial.Code + " không đúng!!!.\r\n";
    // }
    if (tbItemCategory.Code.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập Mã!!!.\r\n";

    }

    if (tbItemCategory.inventoryPostingGroup.length < 1) {
      result = "Error";
      message += "Bạn chưa chọn Nhóm ĐK Tồn Kho !!!.\r\n";

    }

    if (tbItemCategory.CostingMethod.length < 1) {
      result = "Error";
      message += "Bạn chưa chọn Phương Thức Tính Tồn Kho !!!.\r\n";

    }

    if (tbItemCategory.VATProd_PostingGroup.length < 1) {
      result = "Error";
      message += "Bạn chưa chọn Nhóm ĐK Thuế GTGT !!!.\r\n";

    }
    if (result !== "") {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message
      });
      return
    } else {
      let strSql = `UPDATE [Item Category] set 
          [Code] = N'${AccessData.IsDBNULL(tbItemCategory.Code, "")}'
          ,[Description] = N'${AccessData.IsDBNULL(tbItemCategory.Description, "")}'
          ,[Inventory Posting Group] = N'${AccessData.IsDBNULL(tbItemCategory.InventoryPostingGroup, "")}'
          ,[Check Apply] = N'${AccessData.IsDBNULL(tbItemCategory.CheckApply, "")}'
          ,[Costing Method] = N'${AccessData.IsDBNULL(tbItemCategory.CostingMethod, "")}'
          ,[VAT Prod_ Posting Group] = N'${AccessData.IsDBNULL(tbItemCategory.VATProd_PostingGroup, "")}'
          ,[Class] = N'${AccessData.IsDBNULL(tbItemCategory.Class, "")}'
          ,[Statistics Group] = N'${AccessData.IsDBNULL(tbItemCategory.StatisticsGroup, "")}'
          WHERE [RowID] = ${tbItemCategory.RowID};`;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
         ResetValueColumn();
        await GetListDef(PageF);
        setIsLoading(false);
        setNotic({
          result: "success",
          message: `Bạn đã cập nhật ${tbItemCategory.Description} thành công!!!`,
        });
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
        });
        setIsLoading(false);
      }
    }
  };

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
          opens="edit-row"
        //   handleData={() => {
        //     setCustomer(itemSelect);
        //   }}
        />
        <Modal.Body
          name="edit-row"
          title="Chỉnh sửa dữ liệu"
          closeBtn
          titleBtn="Cập nhật"
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClearItemCategory}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
          <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã:" required/>
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  //type="number"
                  id="Code"
                  name="Code"
                  value={tbItemCategory.Code}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Diễn Giải:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  //type="number"
                  id="Description"
                  name="Description"
                  value={tbItemCategory.Description}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhóm ĐK Tồn Kho:" required={true} />
              </div>

              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={tbItemCategory.InventoryPostingGroup}
                  name={"InventoryPostingGroup"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLInventoryPostingGroup}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="HH Không Số Lô/HSD" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={tbItemCategory.CheckApply}
                  onChange={() => handleCheckbox("CheckApply")}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Phương thức tính Tồn Kho:" required={true} />
              </div>

              <div className="w-3/4 max-[599px]:w-full">
                <SelectList 
                    defaultValue={tbItemCategory.CostingMethod}
                    name={"CostingMethod"}
                    onChange={handleSelect}
                    loading={setIsLoading}
                    idsql={idsql}
                    pwsql={pwsql}
                    strSQL={strSQLCostingMethod}
                    
                    >
                    
                  </SelectList>
                
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhóm ĐK Thuế GTGT:" required={true} />
              </div>

              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={tbItemCategory.VATProd_PostingGroup}
                  name={"VATProd_PostingGroup"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLVATProductPostingGroup}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Phân Loại:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  //type="number"
                  id="Class"
                  name="Class"
                  value={tbItemCategory.Class}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhóm Thống Kê:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  //type="number"
                  id="StatisticsGroup"
                  name="StatisticsGroup"
                  value={tbItemCategory.StatisticsGroup}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
      {/* {notic?.result ? (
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
          <div className="opacity-70 fixed inset-0 z-40"></div>
        </>
      ) : null} */}
    </>
  );
}

export default ItemCategoryUpdateRow;
