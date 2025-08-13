import { useState } from "react";
import InputContainer from "../../Container/InputContainer";
import { FaPlus } from "react-icons/fa";
import Label from "../../Common/Label";
import Loading from "../../Common/Loading";
import Modal from "../../Common/Modal";
import Input from "../../Common/Input";
import AccessData from "../../../AccessData/AccessData";
import Notic from "../../Common/Notic";
import SelectList from "../../Common/SelectList";
import { isExistCode } from "../../Helpers/validateForm";

const strSQLAllowTerritoryPrice = `SELECT e.[Code] ,e.[Description] FROM [DataIntLookup] e 
Where e.[Type] = 10 AND e.[YourReference] = 'atprice' ORDER BY e.[Code]`;

function AddNewRow({
  idsql,
  pwsql,
  init,
  ResetValueColumn,
  listDef,
  GetListDef,
  PageF,
}) {
  const [state, setState] = useState(init);
  const [isLoading, setIsLoading] = useState(false);
  const [notic, setNotic] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleSelect = (name, value) => {
    setState((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleClear = () => {
    setState(init);
  };

  const handleSubmit = async () => {
    setIsLoading(true);

    if (
      !state.Code ||
      isExistCode(
        state.Code,
        listDef.map((item) => item.Code)
      )
    ) {
      setNotic({
        result: "error",
        message: "Bạn chưa điền mã nhóm hoặc mã nhóm đã tồn tại!",
      });
      setIsLoading(false);
      return;
    }

    let strcolin =
      "[Allow Territory Price], [Code], [Description], [Item Profit %]";
    let H = await AccessData.GetListColumnTableDatabase(
      idsql,
      pwsql,
      "Customer Price Group",
      strcolin
    );

    if (H) {
      let strSql = H.value[0];
      strSql = strSql.replaceAll(
        "_0Allow Territory Price0_",
        state.AllowTerritoryPrice
      );
      strSql = strSql.replaceAll("_0Code0_", state.Code);
      strSql = strSql.replaceAll(
        "_0Description0_",
        AccessData.IsDBNULL(state.Description, "")
      );
      strSql = strSql.replaceAll(
        "_0Item Profit %0_",
        AccessData.IsDBNULL(state.ItemProfit, "")
      );

      let pC = await AccessData.SetDatabase(idsql, idsql, strSql);

      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Bạn đã thêm mới ${state.Code} - ${state.Description} thành công!!!`,
        });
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
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhóm giá bán mặc định" />
              </div>
             <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={state.AllowTerritoryPrice}
                  name={"AllowTerritoryPrice"}
                  onChange={handleSelect}
                  loading={setIsLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLAllowTerritoryPrice}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã Nhóm" required />
              </div>
             <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Code"
                  name="Code"
                  value={state.Code}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên nhóm" />
              </div>
             <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Description"
                  name="Description"
                  value={state.Description}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhóm" />
              </div>
             <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="ItemProfit"
                  name="ItemProfit"
                  value={state.ItemProfit}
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

export default AddNewRow;
