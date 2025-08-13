import { Timeline } from "antd";
import { FaCircleDot } from "react-icons/fa6";
import ApprovalHistoryCard from "../../../Common/ApprovalHistoryCard";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import moment from "moment";
import FileHelper from "../../../Helpers/fileHelper";
import ApprovalHistoryServices from "../../../../Services/RequirementApprovalHistory.service";
function RequirementDocumentBKTTProcedureHistory({ report,historyTrigger }) {
    const { id, pw } = useLocation().state.params.tb[0];
    const [history, setHistory] = useState([]);

    const getListApprovalHistory = async (requirementDocNo) => {
        const list = await ApprovalHistoryServices.getByRequirementDoc({
            idsql: id,
            pwsql: pw,
            requirementDocNo,
        });

        setHistory(list);
    }

    useEffect(() => {
        getListApprovalHistory(report.No)
    }, [historyTrigger])
    if (history.length === 0) return <div className="w-full p-4">
        <span className="block text-center text-stone-500">
            Tờ trình đang chờ phê duyệt.
        </span>
    </div>
    return <>
        <Timeline
            className="pl-8"
            items={history.map(item => ({
                dot: <FaCircleDot size={20} />,
                color: "#14b8a6",
                children: <ApprovalHistoryCard data={{
                    Name: item.Description,
                    Approver: item.ApproverID,
                    PostingDate: moment(item.LastDateModified).format('HH:mm DD-MM-yyyy'),
                    Description: item.Note,
                    AttachFile: FileHelper.RemoveTimeStamp(item.File),
                    Result: item.Result
                }} />

            }))}
        />
    </>;
}

export default RequirementDocumentBKTTProcedureHistory;