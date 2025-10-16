import { Trophy, Medal } from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Button } from "./ui/button";

const topPerformers = [
  {
    rank: 1,
    name: "John Smith",
    earnings: 1557,
    referrals: 52,
    avatar: "JS",
  },
  {
    rank: 2,
    name: "Sarah Johnson",
    earnings: 1426,
    referrals: 48,
    avatar: "SJ",
  },
  {
    rank: 3,
    name: "Mike Chen",
    earnings: 1346,
    referrals: 45,
    avatar: "MC",
  },
];

export function TopPerformersWidget() {
  const getMedalColor = (rank: number) => {
    if (rank === 1) return "#f59e0b";
    if (rank === 2) return "#9ca3af";
    if (rank === 3) return "#cd7f32";
    return "#e5e7eb";
  };

  const getPodiumHeight = (rank: number) => {
    if (rank === 1) return "h-32";
    if (rank === 2) return "h-24";
    return "h-20";
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-[#f59e0b]" />
          <h3 className="text-[#0E274D]">Top Affiliates This Month</h3>
        </div>
        <Button variant="link" className="text-[#3b82f6] p-0 h-auto">
          View All
        </Button>
      </div>

      {/* Podium Display */}
      <div className="flex items-end justify-center gap-4 mb-8">
        {/* 2nd Place */}
        <div className="flex flex-col items-center">
          <Avatar className="h-12 w-12 mb-2 bg-[#8b5cf6]">
            <AvatarFallback className="bg-[#8b5cf6] text-white">
              {topPerformers[1].avatar}
            </AvatarFallback>
          </Avatar>
          <Medal
            className="w-6 h-6 mb-2"
            style={{ color: getMedalColor(2) }}
            fill={getMedalColor(2)}
          />
          <div
            className={`w-20 ${getPodiumHeight(
              2
            )} bg-[#9ca3af]/20 rounded-t-lg flex flex-col items-center justify-center`}
          >
            <p className="text-2xl">2</p>
          </div>
        </div>

        {/* 1st Place */}
        <div className="flex flex-col items-center">
          <Avatar className="h-14 w-14 mb-2 bg-[#3b82f6]">
            <AvatarFallback className="bg-[#3b82f6] text-white">
              {topPerformers[0].avatar}
            </AvatarFallback>
          </Avatar>
          <Medal
            className="w-8 h-8 mb-2"
            style={{ color: getMedalColor(1) }}
            fill={getMedalColor(1)}
          />
          <div
            className={`w-20 ${getPodiumHeight(
              1
            )} bg-[#f59e0b]/20 rounded-t-lg flex flex-col items-center justify-center`}
          >
            <p className="text-3xl">1</p>
          </div>
        </div>

        {/* 3rd Place */}
        <div className="flex flex-col items-center">
          <Avatar className="h-12 w-12 mb-2 bg-[#10b981]">
            <AvatarFallback className="bg-[#10b981] text-white">
              {topPerformers[2].avatar}
            </AvatarFallback>
          </Avatar>
          <Medal
            className="w-6 h-6 mb-2"
            style={{ color: getMedalColor(3) }}
            fill={getMedalColor(3)}
          />
          <div
            className={`w-20 ${getPodiumHeight(
              3
            )} bg-[#cd7f32]/20 rounded-t-lg flex flex-col items-center justify-center`}
          >
            <p className="text-2xl">3</p>
          </div>
        </div>
      </div>

      {/* Details List */}
      <div className="space-y-3">
        {topPerformers.map((performer) => (
          <div
            key={performer.rank}
            className="flex items-center justify-between p-3 bg-[#EDF4F3] rounded-lg"
          >
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">#{performer.rank}</span>
              <div>
                <p className="text-sm text-[#0E274D]">{performer.name}</p>
                <p className="text-xs text-gray-500">
                  {performer.referrals} referrals
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-[#10b981]">
                ${performer.earnings.toLocaleString()}
              </p>
              <p className="text-xs text-gray-500">earned</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
