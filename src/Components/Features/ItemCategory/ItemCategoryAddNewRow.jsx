import InputContainer from "../../Container/InputContainer";
import Label from "../../Common/Label";
import SelectList from "../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';

import { useState } from "react";
import Loading from "../../Common/Loading";
import Modal from "../../Common/Modal";
import Input from "../../Common/Input";
import Checkbox from "../../Common/Checkbox";
import AccessData from "../../../AccessData/AccessData";
import Notic from "../../Common/Notic";

import {strSQLInventoryPostingGroup, strSQLVATProductPostingGroup, strSQLCostingMethod} from "../../../SQLQueries/ItemCategory"
import { FaPlus } from "react-icons/fa";

function ItemCategoryAddNewRow({
  idsql,
  pwsql,
  initItemCategory,
 // ResetValueColumn,
  listDef,
  GetListDef,
  PageF,
}) {
  //const [customer, setCustomer] = useState(initCustomer);
  const [tbItemCategory, setTBItemCategory] = useState(initItemCategory);

  const [isLoading, setIsLoading] = useState(false);
  const [notic, setNotic] = useState(null);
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

    if (tbItemCategory.Code.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập Mã!!!.\r\n";

    }
    const CodePattern = /^[A-Za-z0-9]+$/;
    if (!CodePattern.test(tbItemCategory.Code)) {
      result = "Error";
      message += "Mã chỉ được nhập các ký tự [A-z 0-9]!!!.\r\n";
    }
    else {
      let CheckResult = listDef.filter((item) => {
        return item.Code === tbItemCategory.Code;
      });
      if (CheckResult.length > 0) {
        result = "Error";
        message += "Mã " + tbItemCategory.Code + " đã tồn tại!!!.\r\n ";
      }
    }

    if (tbItemCategory.InventoryPostingGroup.length < 1) {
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

    if (result) {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message
      });
      return
    }
    else {
      let strcolin = "[Code],[Description],[Inventory Posting Group],[Check Apply],[Costing Method],[VAT Prod_ Posting Group],[Class],[Statistics Group]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "Item Category",
        strcolin
      );
      if (H) {
        let strSql = H.value[0];
        strSql = strSql.replaceAll('_0Code0_', AccessData.IsDBNULL(tbItemCategory.Code, ''));
        strSql = strSql.replaceAll('_0Description0_', AccessData.IsDBNULL(tbItemCategory.Description, ''));
        strSql = strSql.replaceAll('_0Inventory Posting Group0_', AccessData.IsDBNULL(tbItemCategory.InventoryPostingGroup, ''));
        strSql = strSql.replaceAll('_0Check Apply0_', AccessData.IsDBNULL(tbItemCategory.CheckApply, 0));
        strSql = strSql.replaceAll('_0Costing Method0_', AccessData.IsDBNULL(tbItemCategory.CostingMethod, ''));
        strSql = strSql.replaceAll('_0VAT Prod_ Posting Group0_', AccessData.IsDBNULL(tbItemCategory.VATProd_PostingGroup, ''));
        strSql = strSql.replaceAll('_0Class0_', AccessData.IsDBNULL(tbItemCategory.Class, ''));
        strSql = strSql.replaceAll('_0Statistics Group0_', AccessData.IsDBNULL(tbItemCategory.StatisticsGroup, ''));
        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);

        if (pC.value[0].toString() === "success") {
          //ResetValueColumn();
          setTBItemCategory(initItemCategory)
          await GetListDef(PageF);
          setNotic({
            result: "success",
            message: `Bạn đã thêm mới ${tbItemCategory.Description.toString()} thành công!!!`,
          });
          setIsLoading(false);
          return { status: "success" };
        } else {
          setNotic({
            result: "success",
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
          title={<FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />}
          opens="add-row"
        ></Modal.Open>
        <Modal.Body
          name="add-row"
          title="Thêm mới dữ liệu"
          closeBtn
          titleBtn="Thêm mới"
          typeBtn="success"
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
          <div className="opacity-70 fixed inset-0 z-40"></div>
        </>
      ) : null}
    </>
  );
}

export default ItemCategoryAddNewRow;
