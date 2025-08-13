import { useEffect, useState } from "react";
import ProcessStepServices from "../../../../Services/ProcessStep.service";
import { useLocation } from "react-router-dom";
import ProcessStepForm from "../../../Container/ProcessStepForm";
import Save from "../../../Features/eOffice/Procedure/Save";
import Submit from "../../../Features/eOffice/Procedure/Submit";
import ProcessStepApprovalDetail from "../../../../Services/ProcessStepApprovalDetail.service";

function ReportApprovalProcess({ report, setReport, userStrigger, setUserTrigger }) {
    const { id: idsql, pw: pwsql, UserID } = useLocation().state.params.tb[0];
    const [processStep, setProcessStep] = useState([]);

    const getListProcessStep = async (RequirementTypeNo) => {
        const response = await ProcessStepServices.getActivedByRequirementType({ idsql, pwsql, RequirementTypeNo });

        const data = await ProcessStepApprovalDetail.getByRequirementDocumentNo({ idsql, pwsql, RequirementDocumentNo: report.No });

        if (data.length > 0) {
            for (let i = 0; i < data.length; i++) {
                if (data[i].ProcessStepNo === response[i].No) {
                    response[i].ApproverID = data[i].ApproverID;
                    response[i].ProcessStepTypeNo = data[i].ProcessStepTypeNo.split(',');
                    response[i].ExpirationDate = data[i].ExpirationDate;
                    response[i].RowID = data[i].RowID;
                }
            }
        }

        response[2].ApproverID = UserID; // hash code for 'Tong hop noi dung'

        setProcessStep(response);
    }

    useEffect(() => {
        getListProcessStep(report.RequirementTypeNo)
    }, [userStrigger])

    return <>
        {processStep.map((step, index) => {
            // step.ProcessStepTypeNo = step.ProcessStepTypeNo?.split(',');
            return <ProcessStepForm
                key={step.RowID}
                requirementDoc={report}
                step={step}
                setProcessStep={setProcessStep}
                individual={index === 2 ? UserID : false}
            />
        })}

        <div className="p-4 flex gap-4 justify-end items-center">
            <Submit
                processStep={processStep}
                requirement={report}
                setRequirement={setReport}
            />
            <Save
                processStep={processStep}
                RequirementDocumentNo={report.No}
                setUserTrigger={setUserTrigger}
            />
        </div>
    </>;
}

export default ReportApprovalProcess;