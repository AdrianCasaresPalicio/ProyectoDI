  import Header from "./components/Header";
  import AssistanceCard from "./components/AssistanceCard";
  import SearchBar from "./components/SearchBar";
  import StudentCard from "./components/StudentCard";
  import { useState } from "react";
  import studentsData from "./Data/studentsData.js";

  function App() {

    const [students, setStudents] = useState(
      studentsData.map(student => ({
        ...student,
        status: null
      }))
    );

    const totalPresent = students.filter(s => s.status === "present").length;
    const totalAbsent = students.filter(s => s.status === "absent").length;
    const totalLate = students.filter(s => s.status === "late").length;

    // Actualiza el estado del estudiante con el id indicado
    function updateStudentStatus(id, newStatus) {
      setStudents(prevStudents =>
        prevStudents.map(student =>
          student.id === id
            ? { ...student, status: newStatus }
            : student
        )
      );
    }

    return (
      /* Tarjetas de estadísticas */
      <div className="min-h-screen bg-slate-100">
        <Header />
        <div className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <AssistanceCard label="Total Students" value={students.length} color="text-slate-900" />
            <AssistanceCard label="Present" value={totalPresent} color="text-green-600" />
            <AssistanceCard label="Absent" value={totalAbsent} color="text-red-600" />
            <AssistanceCard label="Late" value={totalLate} color="text-yellow-500" />
          </div>

      
      
        {/* Barra de búsqueda */}
          <div className="flex justify-end mb-6">
            <SearchBar />
          </div>


          
          {/*Listado de tarjetas de estudiantes*/}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
            {students.map(student => (
              <StudentCard
                key={student.id}
                id={student.id}
                name={student.name}
                email={student.email}
                image={student.image}
                status={student.status}
                onStatusChange={updateStudentStatus}
              />
            ))}
          </div>

        </div>
      </div>
    );
  }

  export default App;
