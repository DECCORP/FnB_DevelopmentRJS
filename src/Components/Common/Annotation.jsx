function Annotation() {
  return (
    <div className="flex justify-between gap-4">
      <div className="flex gap-1">
        <div className="w-6 h-6 rounded-md bg-[#d6efff] border border-[#ccebff] text-xs text-[#bbc0c4] mx-auto"></div>
        <span>Ghế còn trống</span>
      </div>

      <div className="flex gap-1">
        <div className="w-6 h-6 rounded-md bg-[#dbdbdb] border border-[#bababa] text-[#fff] text-xs mx-auto"></div>
        <span>Ghế đã được chọn</span>
      </div>

      <div className="flex gap-1">
        <div className="w-6 h-6 rounded-md bg-red-600 text-slate-50  text-xs mx-auto"></div>
        <span>Ghế đang chọn</span>
      </div>
    </div>
  );
}

export default Annotation;
