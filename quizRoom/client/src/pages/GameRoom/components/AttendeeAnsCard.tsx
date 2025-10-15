import Badge from "../../../components/ui/Badge";

function AttendeeAnsCard({ name, answer }: { name: string; answer: string }) {
  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-medium">
          {name?.[0]}
        </div>
        <div>
          <p className="font-medium text-gray-900">{name}</p>
        </div>
      </div>

      <Badge className="bg-yellow-100 text-yellow-700">{answer}</Badge>
    </div>
  );
}

export default AttendeeAnsCard;
