import { useEffect, useState } from "react";
import ProcessStepServices from "../../../../Services/ProcessStep.service";
import { useLocation } from "react-router-dom";
import ProcessStepForm from "../../../Container/ProcessStepForm";
import { IoSaveOutline } from "react-icons/io5";
//import { SaveQDQCAP, SubmitQDQCAP } from "../../../Features/eOffice/RequirementDocumentQDQC/QDQCApprovalProcess";
import ProcessStepApprovalDetail from "../../../../Services/ProcessStepApprovalDetail.service";
import Save from "../../../Features/eOffice/Procedure/Save";
import Submit from "../../../Features/eOffice/Procedure/Submit";
function ApprovalProcess({ report ,setReport}) {
    const { id: idsql, pw: pwsql } = useLocation().state.params.tb[0];
    const [processStep, setProcessStep] = useState([]);
    //console.log('Hi ',report.RequirementTypeNo)

    const getListProcessStep = async (RequirementTypeNo) => {   
        const response = await ProcessStepServices.getActivedByRequirementType({ idsql, pwsql, RequirementTypeNo });
        const data = await ProcessStepApprovalDetail.getByRequirementDocumentNo({ idsql, pwsql, RequirementDocumentNo : report.No});
        //console.log('Check '+data)
        if(data.length > 0) {
        for(let i=0; i<data.length; i++) {
            if(data[i].ProcessStepNo === response[i].No) {
                response[i].ApproverID = data[i].ApproverID;
                response[i].ProcessStepTypeNo= data[i].ProcessStepTypeNo;
                response[i].ExpirationDate= data[i].ExpirationDate;
                response[i].RowID = data[i].RowID;
                response[i].PASCode = data[i].Code;

            }
        }
        }
        setProcessStep(response);       
    }  
    useEffect(() => {
        getListProcessStep(report.RequirementTypeNo)
    }, [])
    return <>
        {processStep.map((step) => {
            return <ProcessStepForm key={step.RowID} step={step} setProcessStep={setProcessStep}/>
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
            />          
        </div >
    </>;
}

export default ApprovalProcess;