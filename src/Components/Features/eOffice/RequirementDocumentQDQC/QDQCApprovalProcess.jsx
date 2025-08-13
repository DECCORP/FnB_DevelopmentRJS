import { useEffect, useState } from "react";
import AccessData from "../../../../AccessData/AccessData";
import { Label, Modal, Input, InputFile } from "../../../Common";
import { useLocation } from "react-router-dom";

import { useAppContext } from "../../../../Context/AppProvider";
import ProcessStepApprovalDetail from "../../../../Services/ProcessStepApprovalDetail.service";
import { IoSaveOutline } from "react-icons/io5";
import RequirementDocumentService from "../../../../Services/RequirementDocument.service";
import UserSetupServices from "../../../../Services/UserSetup.service";



export function SaveQDQCAP({ processStep, RequirementDocumentNo }) {
    const { setLoading, setNotic } = useAppContext();
    const location = useLocation();
    const { id: idsql, pw: pwsql, UserID: userID } = location.state.params.tb[0];
    const handleSubmit = async () => {
      setLoading(true);
    let checkErrors = false;
    if(processStep){
    for(let i = 0; i <processStep.length; i++) {
      if(!processStep[i].ProcessStepTypeNo || !processStep[i].ApproverID ||!processStep[i].ExpirationDate){     
        checkErrors = true;
        setNotic({
        result: "error",
        message: `Vui lòng điền đầy đủ thông tin cho bước thứ ${i+1}`,
         });
      break;
      }
    }
    if(checkErrors) {     
      setLoading(false);
      return;
    }
        let sqlSave = await ProcessStepApprovalDetail.getSqlSaveApprovalProcess({idsql, pwsql, processStep, RequirementDocumentNo,userID});
      let pC = await AccessData.SetDatabase(idsql, pwsql, sqlSave);
      
      if (pC.value[0].toString() === "success") {
        // ResetValueColumn();
        // await GetListDef();
        setNotic({
          result: "success",
          message: `Bạn đã lưu quy trình thành công`,
        });
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể lưu ${pC.value[0]}`,
        });
      }
      setLoading(false);
    } 
      
};
    return (
      <>
        <Modal>
          <Modal.Open
            className="flex items-center gap-1 p-2 rounded-lg border border-stone-500 hover:border-blue-500 hover:text-blue-500"
            title={<><IoSaveOutline size={18} /><p color="">Lưu</p></>}
            opens="save-qdqc-process"
          />
          <Modal.Body
            name="save-qdqc-process"
            title="Lưu quy trình"
            typeWModal="w"
            closeBtn="d"
            titleBtn="Yes"
            typeBtn="warning"
            handleSubmit={handleSubmit}
          >
            <span className="leading-relaxed">
              Bạn có chắc chắn muốn lưu quy trình không???
            </span>
          </Modal.Body>
        </Modal>
      </>
    );
  }

export function SubmitQDQCAP({ processStep, requirement }) {
    const { setLoading, setNotic } = useAppContext();
    const location = useLocation();
    const { id: idsql, pw: pwsql, UserID: userID } = location.state.params.tb[0];
    const handleSubmit = async () => {
      setLoading(true);
    let checkErrors = false;
    if(processStep){
      let shareApprovers = new Set([]);
    for(let i = 0; i <processStep.length; i++) {
      shareApprovers.add(processStep[i].ApproverID);
      if(!processStep[i].ProcessStepTypeNo || !processStep[i].ApproverID ||!processStep[i].ExpirationDate){     
        checkErrors = true;
        setNotic({
        result: "error",
        message: `Vui lòng điền đầy đủ thông tin cho bước thứ ${i+1}`,
         });
      break;
      }
    }

    if(checkErrors) {     
      setLoading(false);
      return;
    }
    
      let [{strSQLSave, firstCode}, strSQLShareApprover,strSQLUpdateStatus] = await Promise.all([
        ProcessStepApprovalDetail.getSqlSaveApprovalProcess({idsql, pwsql, processStep, RequirementDocumentNo : requirement.No,userID}),
        UserSetupServices.getSqlShareApprovers({idsql, pwsql,shareApprovers, RequirementDocumentNo : requirement.No, userID}),
        RequirementDocumentService.getSqlUpdateStatus({userID, requirement, status : 1, roundNumber : 1}),      
      ])
      let strSQLUpdateStep = await RequirementDocumentService.getSqlUpdateStep({requirement, userID, processStepCode : firstCode})
      let sqlSave = strSQLSave+strSQLShareApprover+strSQLUpdateStatus+strSQLUpdateStep;
      // console.log(sqlSave);
      let pC = await AccessData.SetDatabase(idsql, pwsql, sqlSave);
      
      if (pC.value[0].toString() === "success") {
        // ResetValueColumn();
        // await GetListDef();
        setNotic({
          result: "success",
          message: `Bạn đã trình phê duyệt quy trình thành công`,
        });
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể lưu ${pC.value[0]}`,
        });
      }
      setLoading(false);
    } 
      
};
    return (
      <>
        <Modal>
          <Modal.Open
            className="p-2 rounded-lg bg-blue-600 text-[#fff]"
            title={<p color="">Trình phê duyệt</p>}
            opens="save-qdqc-process"
          />
          <Modal.Body
            name="save-qdqc-process"
            title="Trình phê duyệt quy trình"
            typeWModal="w"
            closeBtn="d"
            titleBtn="Yes"
            typeBtn="warning"
            handleSubmit={handleSubmit}
          >
            <span className="leading-relaxed">
              Bạn có chắc chắn muốn trình phê duyệt quy trình không???
            </span>
          </Modal.Body>
        </Modal>
      </>
    );
  }