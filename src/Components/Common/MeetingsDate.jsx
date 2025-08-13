import { MdDateRange } from "react-icons/md";
import { FaAngleUp, FaAngleDown } from "react-icons/fa";
import { useState } from "react";
import MeetingCard from "./MeetingCard";

function MeetingsDate({ onOpenDetail, mDate, meetingOfDay }) {
  const [toggle, setToggle] = useState(true);

  return (
    <div>
      <div className="flex justify-between items-center ">
        <div className="flex justify-between gap-2 py-2">
          <MdDateRange color="#a8a29e" size={24} />
          <span className="text-lg font-semibold text-stone-400">{mDate}</span>
        </div>
        <div className="flex-grow h-[2px] bg-stone-400" />
        <div>
          {toggle ? (
            <FaAngleDown
              onClick={() => setToggle(false)}
              color="#a8a29e"
              className="cursor-pointer"
            />
          ) : (
            <FaAngleUp
              onClick={() => setToggle(true)}
              color="#a8a29e"
              className="cursor-pointer"
            />
          )}
        </div>
      </div>
      {toggle ? (
        <div className="flex flex-wrap gap-8">
          {meetingOfDay.map((meeting) => (
            <MeetingCard
              key={meeting.RowID}
              onOpenDetail={onOpenDetail}
              meeting={meeting}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default MeetingsDate;
