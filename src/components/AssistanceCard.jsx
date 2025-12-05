const AssistanceCard = ({ label, value, color }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
      <p className="text-gray-500 text-sm">{label}</p>
      <h2 className={`text-3xl font-semibold mt-2 ${color}`}>
        {value}
      </h2>
    </div>
  );
};

export default AssistanceCard;