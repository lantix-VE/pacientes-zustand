import { toast } from "react-toastify";
import { usePatientStore } from "../store";
import { Patient } from "../types";
import PatientDetailsItem from "./PatientDetailsItem";

type PatientDetailsProps = {
  patient: Patient;
};
export default function PatientDetails({ patient }: PatientDetailsProps) {
  const { removePatient, getPatientById } = usePatientStore();

  const handleClick = () => {
    removePatient(patient.id);
    toast.error("Paciente Eliminado");
  };

  return (
    <div className="mx-5 my-10 px-5 py-10 bg-white shadow-md rounded-xl">
      <PatientDetailsItem label="ID:" data={patient.id} />
      <PatientDetailsItem label="Nombre:" data={patient.name} />
      <PatientDetailsItem label="Propietario:" data={patient.caretaker} />
      <PatientDetailsItem label="Email:" data={patient.email} />
      <PatientDetailsItem label="Fecha:" data={patient.date.toString()} />
      <PatientDetailsItem label="Síntomas:" data={patient.symptoms} />

      <div className="flex justify-between gap-3 mt-10">
        <button
          className="py-2 px-10 bg-indigo-700 hover:bg-indigo-600 text-white font-bold rounded-lg"
          onClick={() => getPatientById(patient.id)}
        >
          Editar
        </button>
        <button
          className="py-2 px-10 bg-red-700 hover:bg-red-600 text-white font-bold rounded-lg"
          onClick={handleClick}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}
