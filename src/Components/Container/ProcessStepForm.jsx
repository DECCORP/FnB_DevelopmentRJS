import InputContainer from "./InputContainer";
import { Input, Label, SelectList } from "../Common";
import AddApprover from "../Features/eOffice/Procedure/AddApprover";
import { IoMdPersonAdd } from "react-icons/io";

function ProcessStepForm({
  step,
  setProcessStep,
  individual = false,
  requirementDoc,
}) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProcessStep((pre) =>
      pre.map((item) => {
        if (item.RowID === step.RowID) {
          return { ...item, [name]: value };
        } else return item;
      })
    );
  };

  const handleSelect = (name, value) => {
    setProcessStep((pre) =>
      pre.map((item) => {
        if (item.RowID === step.RowID) {
          return { ...item, [name]: value };
        } else return item;
      })
    );
  };

  const handleAddApprover = (userSelected) => {
    setProcessStep((pre) =>
      pre.map((item) => {
        if (item.RowID === step.RowID) {
          return { ...item, ApproverID: userSelected };
        } else return item;
      })
    );
  };

  return (
    <div className="my-2">
      <h4 className="font-bold p-2">
        Bước {step.OrderNumber}: {step.Description}
      </h4>
      <div className="px-2 pt-4 pb-8 bg-gray-100 rounded-lg">
        <div className="flex gap-4 items-center">
          <InputContainer>
            <Label name="Kiểu:" className="font-bold text-base" />
            <SelectList
              id="ProcessStepTypeNo"
              name="ProcessStepTypeNo"
              value={step.ProcessStepTypeNo || []}
              mode="multiple"
              onChange={handleSelect}
              strSQL={`select No Code, Name Description from ProcessStepType`}
            ></SelectList>
          </InputContainer>
          <InputContainer>
            <Label name="Hạn xử lý:" className="font-bold text-base" />
            <Input
              type="datetime-local"
              id="ExpirationDate"
              name="ExpirationDate"
              value={step.ExpirationDate}
              onChange={handleChange}
            />
          </InputContainer>
          {!individual ? (
            <div className="w-full flex justify-start">
              <InputContainer>
                <div className="ml-20">
                  <AddApprover
                    approver={step.ApproverID}
                    handleAddApprover={handleAddApprover}
                    requirementDoc={requirementDoc}
                  />
                </div>
              </InputContainer>
            </div>
          ) : (
            <InputContainer>
              <div className="ml-20 flex items-center hover:text-blue-500">
                <IoMdPersonAdd />
                <span className="p-2 font-semibold">{individual}</span>
              </div>
            </InputContainer>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProcessStepForm;
