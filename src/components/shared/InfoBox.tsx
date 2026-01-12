interface InfoBoxProps {
  label: string;
  value: string;
}

export function InfoBox({ label, value }: InfoBoxProps) {
  return (
    <div className=" p-4 md:p-5 text-center  ">
      <p className="text-gray-800 font-bold text-base md:text-lg mb-1 leading-tight">
        {value}
      </p>
      <p className="text-gray-600 text-xs md:text-sm leading-tight">{label}</p>
    </div>
  );
}
