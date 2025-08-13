import { Tabs } from "antd";
import QDQCInfo from "./QDQCInfo";
import QDQCAttachDocument from "./QDQCAttachDocument";
import QDQCApprovalProcess from "./QDQCApprovalProcess";
import QDQCProcedure from "./QDQCProcedure";



function QDQCDetail({ qdqc }) {
  const tabList = [
    {
      name: "Thông tin",
      Container: QDQCInfo,
    },
    {
      name: "Tài liệu",
      Container: QDQCAttachDocument
    },
    {
      name: "Quy trình",
      Container: qdqc.Status === 0 ? QDQCApprovalProcess : QDQCProcedure
    },
  ];
  return (
    <Tabs
      className="p-2"
      items={tabList.map((tab, index) => {
        return {
          key: index,
          label: tab.name,
          children: tab.Container ? (
            <tab.Container qdqc={qdqc} />
          ) : (
            `tab ${index}`
          ),
        };
      })}
    />
  );
}

export default QDQCDetail;
