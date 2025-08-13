import { useEffect, useState } from "react";
import ProcessStepServices from "../../../../Services/ProcessStep.service";
import { useLocation } from "react-router-dom";
import ProcessStepForm from "../../../Container/ProcessStepForm";
import { IoSaveOutline } from "react-icons/io5";
import { SaveQDQCAP, SubmitQDQCAP } from "../../../Features/eOffice/RequirementDocumentQDQC/QDQCApprovalProcess";
import ProcessStepApprovalDetail from "../../../../Services/ProcessStepApprovalDetail.service";

function QDQCApprovalProcess({ qdqc }) {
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
    return <>
        {processStep.map((step) => {
            return <ProcessStepForm key={step.RowID} step={step} setProcessStep={setProcessStep}/>
        })}

        <div className="p-4 flex gap-4 justify-end items-center">
            <SubmitQDQCAP
                processStep={processStep}    
                requirement={qdqc}                          
            />
            <SaveQDQCAP
                processStep={processStep}    
                RequirementDocumentNo={qdqc.No}                          
            />          
        </div >
    </>;
}

export default QDQCApprovalProcess;