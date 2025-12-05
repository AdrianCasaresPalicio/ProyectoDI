import React from "react";

const StudentCard = ({ id, name, email, image, status, onStatusChange }) => {
  return (
    <div
      className="
        relative
        w-full
        max-w-sm
        mx-auto
        bg-white
        text-black
        rounded-2xl
        border border-gray-200
        shadow-lg
        hover:shadow-xl
        mt-6
        p-4
        grid grid-cols-[70px_1fr]
        gap-4
        items-start
      "
    >
      
      <span
        className="
          absolute top-2 right-2
          px-2 py-0.5 text-[10px]
          rounded-full bg-gray-200 text-gray-600 font-semibold
        "
      >
        {status ?? "No status"}
      </span>

      
      <img
        className="h-12 w-12 sm:h-16 sm:w-16 rounded-full object-cover border border-gray-300"
        src={image}
        alt={name}
      />

      
      <div className="flex flex-col gap-2 text-left mt-1">
         <div>
          <p className="text-sm sm:text-base font-semibold leading-tight">{name}</p>
          <p className="text-xs sm:text-sm text-gray-500 leading-tight">{email}</p>
          <p className="text-xs text-gray-400 leading-tight">ID: {id}</p>
        </div>

        {/* Botones para cambiar el estado del estudiante */}
        <div className="grid grid-cols-3 gap-2 w-full mt-2">
                   

           {/* Presente */}
          <button
            onClick={() => onStatusChange(id, "present")}
            className={`
              text-xs sm:text-sm py-1.5 rounded-full font-semibold
              ${status === "present" ? "bg-cyan-500 text-white" : "bg-gray-200 text-gray-700"}
            `}
          >
            Present
          </button>

         {/* Ausente */}
          <button
            onClick={() => onStatusChange(id, "absent")}
            className={`
              text-xs sm:text-sm py-1.5 rounded-full font-semibold
              ${status === "absent" ? "bg-red-500 text-white" : "bg-gray-200 text-gray-700"}
            `}
          >
            Absent
          </button>



         {/* Tarde */}
          <button
            onClick={() => onStatusChange(id, "late")}
            className={`
              text-xs sm:text-sm py-1.5 rounded-full font-semibold
              ${status === "late" ? "bg-yellow-400 text-black" : "bg-gray-200 text-gray-700"}
            `}
          >
            Late
          </button>

        </div>
      </div>
    </div>
  );
};

export default StudentCard;
