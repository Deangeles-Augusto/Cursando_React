import { useState } from "react";

import { FaLock } from "react-icons/fa";
import { BiSolidMoviePlay } from "react-icons/bi";

const Info = () => {
  const [show, setShow] = useState(false);

  return (
    <div className="mt-6 flex w-full justify-between">
      <div className="flex flex-col gap-2 text-[#00a2f7]">
        <p className="font-bold">Pratique com projetos reais</p>
        <p className="w-[700px] text-sm">
          Em vez de apenas ensinar teoria, focamos em código real para inspirar,
          seu próximo projeto.
        </p>
        <div className="flex items-center gap-4">
          <button
            className="w-[190px] h-8 bg-[#00a2f7] text-white rounded-md cursor-pointer flex justify-center items-center gap-2 hover:opacity-90"
            onClick={() => setShow(!show)}
          >
            <FaLock size={16} />
            {show ? "Bloquear aula" : "Desbloquear aula"}
          </button>

          {show && (
            <p className="flex items-center gap-2 cursor-pointer">
              <BiSolidMoviePlay />
              Clique aqui para assistir sua aula
            </p>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-1 text-[#00a2f7] bg-white rounded-md p-2">
        <p className="font-bold text-md">Curso rápido</p>
        <p className="text-sm">Cursos práticos de curta duração</p>
        <button className="w-36 border py-1 rounded-md cursor-pointer">
          Assistir
        </button>
      </div>
    </div>
  );
};

export default Info;
