import { FaSearch } from "react-icons/fa";

type FilterProps = {
  title: string;
  placeholder?: string;
};

function Filter({ title, placeholder }: FilterProps) {
  return (
    <div className="flex flex-col items-center mt-10">
      <p className="font-bold text-[#00a2f7] text-xl">{title}</p>
      <p className="text-sm  text-[#00a2f7]">
        Conteúdo exclusivo todos os dias
      </p>

      <div className="flex gap-2 items-center mt-2">
        <input
          type="text"
          placeholder={placeholder}
          className="bg-white border border-[#f2f2f2] rounded-md w-[615px] h-[35px] text-xs px-2"
        />

        <div className="h-[35px] w-[35px] flex items-center justify-center rounded-sm bg-[#e1f4ff] cursor-pointer">
          <FaSearch size={17} className="text-[#00a2f7] " />
        </div>
      </div>
    </div>
  );
}

export default Filter;
