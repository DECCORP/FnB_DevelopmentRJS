import { BsSearch } from "react-icons/bs";
import Modal from "../Common/Modal";
import { TfiFilter } from "react-icons/tfi";

function Filter({ handleFilter, children }) {
  const LoadData = async () => {
  }
  return (
    <Modal>
      <Modal.Open
        className="divbtnFilterH bg-[#fff]"
         title={<TfiFilter size={16} color="#000" title="Lọc dữ liệu" />}
        opens="filter"
      ></Modal.Open>
      <Modal.Body
        name="filter"
        title="Lọc dữ liệu"
        titleBtn="Tìm kiếm"
        typeBtn="success"
        iconBtn={<BsSearch size={16} color="#fff" className="mr-1" />}
        handleSubmit={handleFilter}
        handleLoad={LoadData}
        loadData={true}
      >
        <div className="bodyModal2 flex justify-center items-center max-w-2xl md:w-screen flex-wrap">
          {children}
        </div>
      </Modal.Body>
    </Modal>
  );
}

export default Filter;
