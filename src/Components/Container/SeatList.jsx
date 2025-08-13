import SeatRow from "./SeatRow";

const w = 20;
const h = 20;

function SeatList({ listDMeetingLine, setItem, LocationCode, seatCode, type }) {
  const arrayRows = Array.from({ length: h }, (_, index) => index + 1);

  return (
    <div className="w-full mt-4 flex flex-col items-center gap-4 h-[600px]">
      {arrayRows.map((row) => (
        <SeatRow
          key={row}
          length={w}
          rowIndex={row}
          listDMeetingLine={listDMeetingLine}
          setItem={setItem}
          LocationCode={LocationCode}
          type={type}
          seatCode={seatCode}
        />
      ))}
    </div>
  );
}

export default SeatList;
