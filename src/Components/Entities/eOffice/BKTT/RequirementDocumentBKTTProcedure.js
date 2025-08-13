import { Descriptions, Timeline } from "antd";
import { FaCircleDot } from "react-icons/fa6";
import ProcessStepTimeline from "../../../Container/ProcessStepTimeline";
import { useLocation } from "react-router-dom";
import ProcessStepServices from "../../../../Services/ProcessStep.service";
import ProcessStepApprovalDetail from "../../../../Services/ProcessStepApprovalDetail.service";
import { useEffect, useState } from "react";

function RequirementDocumentBKTTProcedure({ report }) {
    const { id: idsql, pw: pwsql } = useLocation().state.params.tb[0];
    const [processStep, setProcessStep] = useState([]);
    const [stepActive, setStepActive] = useState();
    const getListProcessStep = async (RequirementTypeNo) => {
        const response = await ProcessStepServices.getActivedByRequirementType({ idsql, pwsql, RequirementTypeNo });
        const data = await ProcessStepApprovalDetail.getByRequirementDocumentNo({ idsql, pwsql, RequirementDocumentNo: report.No });

        if (data.length > 0) {
            for (let i = 0; i < data.length; i++) {
                if (data[i].ProcessStepNo === response[i].No) {
                    response[i].ApproverID = data[i].ApproverID;
                    response[i].ProcessStepTypeNo = data[i].ProcessStepTypeNo;
                    response[i].ExpirationDate = data[i].ExpirationDate;
                    response[i].RowID = data[i].RowID;
                    
                    if (data[i].Code === report.CurrentStep) {
                        setStepActive(response[i].OrderNumber)
                    }
                }
            }
        }
        setProcessStep(response);
    }
    const getColorByActive = (orderNumber, stepActive) => {
        if (orderNumber === stepActive) {
            return {
                textColor: 'text-statusProcessing',
                backgroundColor: 'bg-statusProcessing'
            }
        } else if (orderNumber > stepActive) {
            return {
                textColor: 'text-statusNextSteps',
                backgroundColor: 'bg-statusNextSteps'
            }
        } else {
            return {
                textColor: 'text-statusCompleted',
                backgroundColor: 'bg-statusCompleted'
            }
        }
    }
    useEffect(() => {
        getListProcessStep(report.RequirementTypeNo)
    }, [report.CurrentStep])
    //console.log(processStep);

    return <>
        <div className="bg-stone-200 p-4 mb-8">
            <span className="bg-blue-500 text-[#fff] rounded-xl p-2 font-semibold">Vòng 1</span>
        </div>
        <Timeline
            className="pl-8"
            items={[
                {
                    dot: <FaCircleDot size={20}className="text-statusCompleted" />,
                    color: { className: "statusCompleted" },
                    children: <ProcessStepTimeline
                        step={{
                            Description: "Gửi yêu cầu phê duyệt",
                            ApproverID: report.LoginID,
                        }}
                        first={true}
                        background="bg-statusCompleted"
                    />,

                }
                , ...processStep.map((step) => {
                    const { textColor, backgroundColor } = getColorByActive(step.OrderNumber, stepActive);
                    return {    
                        dot: <FaCircleDot size={20} className={textColor} />,
                        // className: "text-statusCompleted",
                        // color: { className:"statusCompleted"},
                        children: <ProcessStepTimeline step={step} background={backgroundColor} />,                    }
                })]}
        />
    </>;
}

export default RequirementDocumentBKTTProcedure;