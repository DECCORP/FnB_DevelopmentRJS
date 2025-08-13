import { FaRegClock } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { BsFillTagsFill } from "react-icons/bs";
import moment from "moment";

function MeetingCard({ onOpenDetail, meeting }) {
  const sameDate = moment().isSame(meeting.StartingDate, "day");

  return (
    <div
      className={`w-[340px] rounded-lg border-2 shadow-lg p-2 ${
        sameDate ? "border-yellow-300" : "border-stone-200"
      }`}
    >
      <div className="flex justify-between py-1">
        <div className="inline-block w-4/5">
          <h4 className="max-w-full font-semibold text-wrap">{meeting.Name}</h4>
        </div>
        <BsFillTagsFill
          onClick={() => onOpenDetail(meeting)}
          className="cursor-pointer"
        />
      </div>
      <hr />
      <div className="my-2">
        <div className="flex justify-between items-center my-2">
          <div
            className={`flex gap-1 items-center font-bold p-2 rounded-lg text-white ${
              sameDate ? "bg-yellow-400" : "bg-stone-400"
            } `}
          >
            <FaRegClock />
            <span>
              {moment(meeting.StartingDate).format("HH:mm DD-MM-YYYY")}
            </span>
          </div>

          <div className="flex gap-1 items-center">
            <FaLocationDot
              className={` font-bold ${
                sameDate ? "text-yellow-400" : "text-stone-400"
              }`}
            />

            <span className="font-semibold">{meeting.NameLocation}</span>
          </div>
        </div>
        <div className="flex justify-between">
          <span>Số phiên họp: {meeting.TurnNumber}</span>

          <span>Trạng thái: {meeting.DescriptionS}</span>
        </div>
      </div>
    </div>
  );
}

export default MeetingCard;
