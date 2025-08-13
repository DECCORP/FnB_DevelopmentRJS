import InputContainer from "../../Container/InputContainer";
import { FaPlus } from "react-icons/fa";
import Label from "../../Common/Label";

import { useState } from "react";
import Loading from "../../Common/Loading";
import Modal from "../../Common/Modal";
import Input from "../../Common/Input";

import AccessData from "../../../AccessData/AccessData";
import Notic from "../../Common/Notic";

function AddNewRow({
  idsql,
  pwsql,
  initOverDuePeriod,
  ResetValueColumn,
  listDef,
  GetListDef,
  PageF,
}) {
  //const [customer, setCustomer] = useState(initCustomer);
  const [tbOverDuePeriod, setTBOverDuePeriod] = useState(initOverDuePeriod);

  const [isLoading, setIsLoading] = useState(false);
  const [notic, setNotic] = useState(null);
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
      return item.PeriodEnd.toString() === tbOverDuePeriod.PeriodEnd.toString();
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
    }
    else {
      let strcolin = "[Period End],[Description]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "OverDue Period",
        strcolin
      );
      if (H) {
        let strSql = H.value[0];
        strSql = strSql.replaceAll('_0Period End0_', AccessData.IsDBNULL(tbOverDuePeriod.PeriodEnd, ""));
        strSql = strSql.replaceAll('_0Description0_', AccessData.IsDBNULL(tbOverDuePeriod.Description, ''));
       
        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
        if (pC.value[0].toString() === "success") {
          setTBOverDuePeriod(initOverDuePeriod);
          await GetListDef(PageF);
          setNotic({
            result: "success",
            message: `Bạn đã thêm mới ${tbOverDuePeriod.PeriodEnd.toString()} - ${tbOverDuePeriod.Description.toString()} thành công!!!`,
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
          titleBtn={tbOverDuePeriod.PeriodEnd.length < 1 ? null : "Thêm mới"}
          typeBtn="success"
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

export default AddNewRow;
