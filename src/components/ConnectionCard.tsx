import { Button } from "@/components/ui/button"

export default function ConnectionCard({ data }: any) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition w-[330px]">
      <img
        src={data.image}
        className="h-44 w-full object-cover rounded-t-xl"
      />

      <div className="p-6 text-center">
        <h4 className="font-semibold text-lg">{data.name}</h4>
        <p className="text-gray-500 text-sm mb-4">{data.role}</p>

        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {data.skills.map((s: string) => (
            <span
              key={s}
              className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-full"
            >
              {s}
            </span>
          ))}
        </div>

        <p className="text-sm mb-4">📍 {data.distance}</p>

        <div className="flex gap-3">
          <Button className="flex-1 bg-green-500 hover:bg-green-600">
            🤝 Hire
          </Button>
          <Button variant="outline" className="flex-1">
            👁 View Details
          </Button>
        </div>
      </div>
    </div>
  )
}
