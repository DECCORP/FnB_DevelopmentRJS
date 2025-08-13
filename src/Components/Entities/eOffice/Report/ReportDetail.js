import { Tabs } from "antd";
import ReportInfo from "./ReportInfo";
import ReportAttachDocument from "./ReportAttachDocument";
import ReportApprovalProcess from "./ReportApprovalProcess";
import ReportProcedureHistory from "./ReportProcedureHistory";
import ReportProcedure from "./ReportProcedure";
import AddApproval from "../../../Features/eOffice/ApprovalHistory/AddApproval";
import Additional from "../../../Features/eOffice/ApprovalHistory/Additional";
import Refuse from "../../../Features/eOffice/ApprovalHistory/Refuse";
import { useEffect, useState } from "react";
import ProcessStepApprovalDetail from "../../../../Services/ProcessStepApprovalDetail.service";
import { useLocation } from "react-router-dom";
import Review from "../../../Features/eOffice/ApprovalHistory/Review";
import ProcessStepTypeServices from "../../../../Services/ProcessStepType.service";
import Summary from "../../../Features/eOffice/ApprovalHistory/Summary";
import ChatContainer from "../Common/ChatContainer";

function ReportDetail({ report, setReport }) {
  const { id, pw } = useLocation().state.params.tb[0];
  const [actions, setActions] = useState([]);
  const [userStrigger, setUserTrigger] = useState();
  const [historyTrigger, setHistoryTrigger] = useState();
  const tabListPublic = [
    {
      name: "Thông tin",
      Container: ReportInfo,
    },
    {
      name: "Tài liệu",
      Container: ReportAttachDocument,
    },
    {
      name: "Quy trình",
      Container: report.Status === 0 ? ReportApprovalProcess : ReportProcedure
    },
  ];

  const tabListPrivate = [
    {
      name: "Lịch sử xử lý",
      Container: ReportProcedureHistory,
    },
    {
      name: "Trao đổi",
      Container: ChatContainer
    }
  ];

  let tabList = tabListPublic;
  if (report.Status !== 0 && report.Status !== 404) {
    tabList = [...tabList, ...tabListPrivate];
  }

  const getActions = async (listNo) => {
    try {
      const response = await ProcessStepTypeServices.getNameByListNo({ idsql: id, pwsql: pw, listNo })

      setActions(response.map(item => item.Name));
    }
    catch (error) { console.log(error.message); }
  }

  useEffect(() => {
    getActions(report.ProcessStepTypeNo);
  }, [userStrigger])

  return (
    <Tabs
      className="p-2 min-h-custom"
      items={tabList.map((tab, index) => {
        return {
          key: index,
          label: tab.name,
          children: <tab.Container
            report={report}
            setReport={setReport}
            actions={actions}
            userStrigger={userStrigger}
            setUserTrigger={setUserTrigger}
            historyTrigger={historyTrigger}
            setHistoryTrigger={setHistoryTrigger}
          />,
        };
      })}
      tabBarExtraContent={report.Status === 1 && <TabBarFeature report={report} setReport={setReport} setHistoryTrigger={setHistoryTrigger} actions={actions} />}
    />
  );
}

function TabBarFeature({ report, setReport, actions, setHistoryTrigger }) {
  const {
    id: idsql,
    pw: pwsql,
    UserID,
  } = useLocation().state.params.tb[0];
  const [currentStep, setCurrentStep] = useState({});

  const getCurrentStepApproval = async (requirementDocNo, currentStepCode) => {
    try {
      const response = await ProcessStepApprovalDetail.getCurrentStep({ idsql, pwsql, requirementDocNo, currentStepCode })

      setCurrentStep(response);
    }
    catch (error) { console.log(error); }
  }

  useEffect(() => {
    if (report.CurrentStep) {
      getCurrentStepApproval(report.No, report.CurrentStep);
    }
    else {
      setCurrentStep({ ApproverID: null });
    }
  }, [report.CurrentStep])

  if (UserID !== currentStep.ApproverID || report.Status !== 1) return null;

  return <div className="flex gap-2">
    {actions.includes('Phê duyệt') && <AddApproval report={report} setReport={setReport} setHistoryTrigger={setHistoryTrigger} />}
    {actions.includes('Tổng hợp ý kiến') && <Summary report={report} setReport={setReport} />}
    {actions.includes('Từ chối') && <Refuse report={report} setReport={setReport} />}
    {actions.includes('Yêu cầu bổ sung') && <Additional report={report} setReport={setReport} />}
    <Review report={report} setReport={setReport} />
  </div>
}

export default ReportDetail;
