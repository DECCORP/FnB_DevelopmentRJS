function SeatPicker({ status, seatItem, setItem }) {
  const handleSelect = () => {
    if (status === "" || status === "selected") {
      // notic
      return;
    }
    //set location code
    setItem((pre) => ({
      ...pre,
      LocationCode: seatItem.Code,
    }));
  };

  return (
    <div
      className={`flex items-center justify-center cursor-pointer w-6 h-6 rounded-md ${
        status === "active"
          ? "bg-[#d6efff] border border-[#ccebff] text-xs text-[#bbc0c4] hover:bg-[#ffe6e7]"
          : status === "selected"
          ? "bg-[#dbdbdb] border border-[#bababa] text-[#fff] text-xs"
          : status === "select" //selecting
          ? "bg-red-600 text-slate-50  text-xs"
          : "bg-[#fff] border border-solid border-[#fff]"
      } overflow-hidden`}
      onClick={handleSelect}
    >
      {status ? seatItem.Name : ""}
    </div>
  );
}

export default SeatPicker;
