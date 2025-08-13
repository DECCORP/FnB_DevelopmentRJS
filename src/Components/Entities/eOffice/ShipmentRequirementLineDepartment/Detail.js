import { Tabs } from "antd";
//import ReportInfo from "./RequirementDocumentBKTTInfo";
// import ShipmentRequirementLineDepartmentInfo from "./ShipmentRequirementLineDepartmentInfo";
// import ShipmentRequirementLineDepartmentAttachDocument from "./ShipmentRequirementLineDepartmentAttachDocument";
// import ShipmentRequirementLineDepartmentApprovalProcess from "./ShipmentRequirementLineDepartmentApprovalProcess";
// import ShipmentRequirementLineDepartmentProcedure from "./ShipmentRequirementLineDepartmentProcedure";
import { BsBoxArrowInLeft, BsArrowClockwise } from "react-icons/bs";
import AddApproval from "../../../Features/eOffice/ApprovalHistory/AddApproval";
import ProcessStepServices from "../../../../Services/ProcessStep.service";
import ProcessStepApprovalDetail from "../../../../Services/ProcessStepApprovalDetail.service";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Additional from "../../../Features/eOffice/ApprovalHistory/Additional";
import Refuse from "../../../Features/eOffice/ApprovalHistory/Refuse";

import { Info, AttachDocument, ApprovalProcess, Procedure,ProcedureHistory } from ".";
//import ReportAttachDocument from "./RequirementDocumentBKTTAttachDocument";
function Detail({ report,setReport }) {
  //const { id: idsql, pw: pwsql } = useLocation().state.params.tb[0];
  //const [processStep, setProcessStep] = useState([]);
  const tabListPublic = [
    {
      name: "Thông tin",
      Container: Info,
    },
    {
      name: "Tài liệu",
      Container: AttachDocument,
    },
    {
      name: "Quy trình",
      Container: report.Status === 0 ? ApprovalProcess : Procedure
    },
  ];
  const tabListPrivate = [
    {
      name: "Lịch sử xử lý",
      Container: ProcedureHistory,
    },
    // {
    //   name: "Trao đổi",
    //   Container: <span>Trao đổi</span>
    // }
  ];

  let tabList = tabListPublic;
  if (report.Status !== 0 && report.Status !== 404) {
    tabList = [...tabList, ...tabListPrivate];
  }
  // const getListProcessStep = async (RequirementTypeNo) => {
  //   const response = await ProcessStepServices.getActivedByRequirementType({ idsql, pwsql, RequirementTypeNo });
  //   const data = await ProcessStepApprovalDetail.getByRequirementDocumentNo({ idsql, pwsql, RequirementDocumentNo: report.No });

  //   if (data.length > 0) {
  //     for (let i = 0; i < data.length; i++) {
  //       if (data[i].ProcessStepNo === response[i].No) {
  //         response[i].ApproverID = data[i].ApproverID;
  //         response[i].ProcessStepTypeNo = data[i].ProcessStepTypeNo;
  //         response[i].ExpirationDate = data[i].ExpirationDate;
  //         response[i].RowID = data[i].RowID;
  //         response[i].PASCode = data[i].Code;
  //         response[i].Active = data[i].Active;
  //       }
  //     }
  //   }
  //   setProcessStep(response);
  // }

  // useEffect(() => {
  //   getListProcessStep(report.RequirementTypeNo)
  // }, [])
  return (
    <Tabs
      className="p-2 min-h-custom"
      items={tabList.map((tab, index) => {
        return {
          key: index,
          label: tab.name,
          children: <tab.Container report={report} setReport={setReport} />,
        };
      })}
      tabBarExtraContent={report.Status === 1 && <div className="flex gap-2">
           <AddApproval report={report} setReport={setReport} />
        {/* <button>
          <BsBoxArrowInLeft color="red" />
          Từ chối
        </button> */}
        <Refuse report={report} setReport={setReport}/>
        <Additional report={report} setReport={setReport} />
      </div>}
    />
  );
}

export default Detail;
