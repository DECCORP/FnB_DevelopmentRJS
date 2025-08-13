import { useEffect, useState } from "react";
import Modal from "../../Common/Modal";
import { RiEdit2Line } from "react-icons/ri";
import Input from "../../Common/Input";
import Label from "../../Common/Label";
import InputContainer from "../../Container/InputContainer";
import Loading from "../../Common/Loading";
import AccessData from "../../../AccessData/AccessData";

function UpdateRow({
  idsql,
  pwsql,
  initOverDuePeriod,
  listDef,
  GetListDef,
  setNotic,
  ResetValueColumn,
  PageF,
  userID,
}) {
  const [tbOverDuePeriod, setTBOverDuePeriod] = useState(initOverDuePeriod);
  const [isLoading, setIsLoading] = useState(false);
  //const [notic, setNotic] = useState(null);

  useEffect(() => {
    setTBOverDuePeriod(initOverDuePeriod);
  }, [initOverDuePeriod?.RowID]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTBOverDuePeriod((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleSelect = (name, value) => {
    setTBOverDuePeriod((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleCheckbox = (name) => {
    setTBOverDuePeriod((pre) => ({
      ...pre,
      [name]: pre[name] === 1 ? 0 : 1,
    }));
  };

  const handleClearCustomer = () => {
    setTBOverDuePeriod(initOverDuePeriod);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    let message = '';
    let result = ''
    let CheckResult = listDef.filter((item) => {
      return item.PeriodEnd.toString() === tbOverDuePeriod.PeriodEnd &&parseInt(item.RowID) !== parseInt(tbOverDuePeriod.RowID);
    });
    if (CheckResult.length > 0) {
      result = "Error";
      message += "Mã " + tbOverDuePeriod.PeriodEnd + " đã tồn tại!!!.\r\n ";
    }
    if (tbOverDuePeriod.PeriodEnd.length < 1) {
      result = "Error";
      message += "Bạn chưa nhập kỳ quá hạn!!!.\r\n";

    }
   
    if (result !== "") {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message
      });
      return
    } else {
      let strSql = `UPDATE [OverDue Period] set [Period End] = N'${AccessData.IsDBNULL(tbOverDuePeriod.PeriodEnd, "")}',[Description] = N'${AccessData.IsDBNULL(tbOverDuePeriod.Description, "")}'
        WHERE [RowID] = ${tbOverDuePeriod.RowID};`;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setIsLoading(false);
        setNotic({
          result: "success",
          message: `Bạn đã cập nhật ${tbOverDuePeriod.PeriodEnd} - ${tbOverDuePeriod.Description} thành công!!!`,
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
          titleBtn={tbOverDuePeriod.PeriodEnd.length < 1 ? null : "Cập nhật"}
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClearCustomer}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
          
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Kỳ Quá Hạn:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  type="number"
                  id="PeriodEnd"
                  name="PeriodEnd"
                  value={tbOverDuePeriod.PeriodEnd}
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
                  //type="date"
                  id="Description"
                  name="Description"
                  value={tbOverDuePeriod.Description}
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

export default UpdateRow;
