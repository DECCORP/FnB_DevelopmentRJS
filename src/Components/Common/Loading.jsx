import Loading2 from "../Assets/Loading2.gif";

function Loading() {
  return (
    <>
      <div className="modal bg-[#00000030]" id="md3">
        <div className="flex h-12 w-12 bg-white rounded-full items-center justify-center" id="md3">
          <img src={Loading2} alt="loadingImage" className="w-10 h-10" />
        </div>
      </div>
      <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
    </>
  );
}

export default Loading;
