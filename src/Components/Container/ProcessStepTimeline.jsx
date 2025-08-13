import moment from "moment";

function ProcessStepTimeline({ step, first = false, background }) {
  return (
    <div className="flex gap-16">
      <div className="w-64">
        <span className={`${background} text-[#fff] font-bold p-2 rounded-lg`}>
          {step.Description}
        </span>
      </div>

      <div className="border shadow-lg rounded-lg overflow-hidden w-80 h-28 -mt-2">
        <div className={`${background} p-2`}>
          <span
            className={`${background} text-[#fff] font-bold p-2 rounded-lg`}
          >
            {step.ApproverID}
          </span>
        </div>

        <div className="p-2">
          <div className="flex gap-4 font-bold">
            {first ? (
              <span>Người trình: </span>
            ) : (
              <span>Người phê duyệt: </span>
            )}
            <span>{step.ApproverID}</span>
          </div>

          {!first && (
            <div>
              <span>Hạn xử lý: </span>
              <span>
                {moment(step.ExpirationDate).format("DD-MM-YYYY HH:mm:ss")}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProcessStepTimeline;
