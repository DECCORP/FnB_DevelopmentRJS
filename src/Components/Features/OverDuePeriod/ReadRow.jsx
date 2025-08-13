import Modal from "../../Common/Modal";
import * as Icons from "react-icons/bs";
import InputContainer from "../../Container/InputContainer";
import Label from "../../Common/Label";
import Input from "../../Common/Input";
import SelectList from "../../Common/SelectList";
import moment from "moment";
import { useState, useEffect } from "react";
// import { strSQLDebitCredit, strSQLSourceAccount } from "../../../SQLQueries/SettingParaforTransferQueries";

import Checkbox from "../../Common/Checkbox";
import Loading from "../../Common/Loading";

function ReadRow({ initOverDuePeriod, idsql, pwsql }) {
  const [tbOverDuePeriod, setTBOverDuePeriod] = useState(initOverDuePeriod);
  //const [tbOverDuePeriod, setTBOverDuePeriod] = useState(initOverDuePeriod);

  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    setTBOverDuePeriod(initOverDuePeriod);
  }, [initOverDuePeriod?.RowID]);
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#0F3ED5]"
          title={<Icons.BsInfo size={20} color="#fff" />}
          opens="read-row"
        />
        <Modal.Body
          name="read-row"
          title="Xem thông tin dữ liệu"
          closeBtn
        //   titleBtn="Cập nhật"
        //   typeBtn="update"
        //   handleSubmit={handleSubmit}
        //   handleClear={handleClearCustomer}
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
                  //onChange={handleChange}
                  readOnly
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
                  //onChange={handleChange}
                  readOnly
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

export default ReadRow;
