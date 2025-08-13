import { useEffect, useState } from "react";
import Modal from "../../Common/Modal";
import { RiEdit2Line } from "react-icons/ri";
import Input from "../../Common/Input";
import Label from "../../Common/Label";
import InputContainer from "../../Container/InputContainer";
import SelectList from "../../Common/SelectList";
import Loading from "../../Common/Loading";
import AccessData from "../../../AccessData/AccessData";
import { isExistCode } from "../../Helpers/validateForm";

const strSQLAllowTerritoryPrice = `SELECT e.[Code] ,e.[Description] FROM [DataIntLookup] e 
Where e.[Type] = 10 AND e.[YourReference] = 'atprice' ORDER BY e.[Code]`;

function UpdateRow({
  idsql,
  pwsql,
  currentRow,
  GetListDef,
  ResetValueColumn,
  listDef,
  PageF,
  userID,
  setNotic,
}) {
  const [rowData, setRowData] = useState(currentRow);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setRowData(currentRow);
  }, [currentRow?.RowID]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRowData((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleSelect = (name, value) => {
    setRowData((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleClearCustomer = () => {
    setRowData(currentRow);
  };

  const handleSubmit = async () => {
    setIsLoading(true);

    //validate
    if (
      !rowData.Code ||
      isExistCode(
        rowData.Code,
        listDef.map((item) =>
          item.Code !== currentRow.Code ? item.Code : null
        )
      )
    ) {
      setNotic({
        result: "error",
        message: "Bạn chưa điền mã nhóm hoặc mã nhóm đã tồn tại!",
      });
      setIsLoading(false);
      return;
    } else {
      let strSql = `UPDATE [Customer Price Group] set 
          [Allow Territory Price] = N'${rowData.AllowTerritoryPrice}',
          [Code] = N'${rowData.Code}',
          [Description] = N'${rowData.Description}',
          [Item Profit %] = N'${rowData.ItemProfit}'
          WHERE [RowID] = ${rowData.RowID};`;
      let pC = await AccessData.SetDatabase(idsql, idsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setIsLoading(false);
        setNotic({
          result: "success",
          message: `Bạn đã cập nhật ${rowData.Code} - ${rowData.Description} thành công!!!`,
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
        />
        <Modal.Body
          name="edit-row"
          title="Chỉnh sửa dữ liệu"
          closeBtn
          titleBtn="Cập nhật"
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClearCustomer}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhóm giá bán mặc định" />
              </div>
             <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  defaultValue={rowData.AllowTerritoryPrice?.toString()}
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
                  value={rowData.Code}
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
                  value={rowData.Description}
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
                  value={rowData.ItemProfit}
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

export default UpdateRow;
