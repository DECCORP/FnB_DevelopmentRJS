import { Descriptions, Timeline } from "antd";
import { FaCircleDot } from "react-icons/fa6";
import ProcessStepTimeline from "../../../Container/ProcessStepTimeline";
import { useLocation } from "react-router-dom";
import ProcessStepServices from "../../../../Services/ProcessStep.service";
import ProcessStepApprovalDetail from "../../../../Services/ProcessStepApprovalDetail.service";
import { useEffect, useState } from "react";

function ReportProcedure({ qdqc }) {
    const { id: idsql, pw: pwsql } = useLocation().state.params.tb[0];
    const [processStep, setProcessStep] = useState([]);
    
    const getListProcessStep = async (RequirementTypeNo) => {   
        const response = await ProcessStepServices.getActivedByRequirementType({ idsql, pwsql, RequirementTypeNo });
        const data = await ProcessStepApprovalDetail.getByRequirementDocumentNo({ idsql, pwsql, RequirementDocumentNo : qdqc.No});
        
        if(data.length > 0) {
        for(let i=0; i<data.length; i++) {
            if(data[i].ProcessStepNo === response[i].No) {
                response[i].ApproverID = data[i].ApproverID;
                response[i].ProcessStepTypeNo= data[i].ProcessStepTypeNo;
                response[i].ExpirationDate= data[i].ExpirationDate;
                response[i].RowID = data[i].RowID;
            }
        }
        }
        setProcessStep(response);       
    }  
    useEffect(() => {
        getListProcessStep(qdqc.RequirementTypeNo)
    }, [])
    //console.log(processStep);

    return <>
        <div className="bg-stone-200 p-4 mb-8">
            <span className="bg-blue-500 text-[#fff] rounded-xl p-2 font-semibold">Vòng 1</span>
        </div>



        <Timeline
            className="pl-8"
            items = {[
                {
                            dot: <FaCircleDot size={20} />,
                            color: { className:"statusCompleted"},
                            children: <ProcessStepTimeline 
                            step={{
                                Description: "Gửi yêu cầu phê duyệt",
                                ApproverID: qdqc.LoginID,                                                         
                            }}
                            first={true}
                            />,
                           
                }
                ,...processStep.map((step) => {
                return {
                    dot: <FaCircleDot size={20} className="text-statusProcessing" />,
                    // className: "text-statusCompleted",
                    // color: { className:"statusCompleted"},
                    children: <ProcessStepTimeline step={step}/>,
                }
            })]}
        />
    </>;
}

export default ReportProcedure;