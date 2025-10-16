import { useState, useEffect } from "react";
import { ShoppingCart, Key, DollarSign, UserPlus } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";

interface Activity {
  id: string;
  type: "purchase" | "license" | "withdrawal" | "signup";
  description: string;
  amount?: string;
  time: string;
}

const initialActivities: Activity[] = [
  {
    id: "1",
    type: "purchase",
    description: "New purchase: Fusion Panther",
    amount: "$299",
    time: "2 min ago",
  },
  {
    id: "2",
    type: "license",
    description: "License activated by john@example.com",
    time: "5 min ago",
  },
  {
    id: "3",
    type: "withdrawal",
    description: "Withdrawal processed for Sarah J.",
    amount: "$750",
    time: "8 min ago",
  },
  {
    id: "4",
    type: "signup",
    description: "New user registered",
    time: "12 min ago",
  },
  {
    id: "5",
    type: "purchase",
    description: "New purchase: Alpha Wolf",
    amount: "$399",
    time: "15 min ago",
  },
  {
    id: "6",
    type: "license",
    description: "License activated by mike@example.com",
    time: "18 min ago",
  },
  {
    id: "7",
    type: "signup",
    description: "New user registered",
    time: "22 min ago",
  },
  {
    id: "8",
    type: "purchase",
    description: "New purchase: Quantum Eagle",
    amount: "$499",
    time: "25 min ago",
  },
];

export function LiveActivityFeed() {
  const [activities, setActivities] = useState<Activity[]>(initialActivities);
  const [isLive, setIsLive] = useState(true);

  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      // Simulate new activity
      const newActivity: Activity = {
        id: Date.now().toString(),
        type: ["purchase", "license", "withdrawal", "signup"][
          Math.floor(Math.random() * 4)
        ] as Activity["type"],
        description: "New activity detected",
        amount: Math.random() > 0.5 ? `$${Math.floor(Math.random() * 500)}` : undefined,
        time: "Just now",
      };

      setActivities((prev) => [newActivity, ...prev.slice(0, 9)]);
    }, 10000); // New activity every 10 seconds

    return () => clearInterval(interval);
  }, [isLive]);

  const getActivityIcon = (type: Activity["type"]) => {
    switch (type) {
      case "purchase":
        return <ShoppingCart className="w-4 h-4" />;
      case "license":
        return <Key className="w-4 h-4" />;
      case "withdrawal":
        return <DollarSign className="w-4 h-4" />;
      case "signup":
        return <UserPlus className="w-4 h-4" />;
    }
  };

  const getActivityColor = (type: Activity["type"]) => {
    switch (type) {
      case "purchase":
        return "text-[#3b82f6] bg-[#3b82f6]/10";
      case "license":
        return "text-[#8b5cf6] bg-[#8b5cf6]/10";
      case "withdrawal":
        return "text-[#10b981] bg-[#10b981]/10";
      case "signup":
        return "text-[#f59e0b] bg-[#f59e0b]/10";
    }
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 className="text-[#0E274D]">Live Activity</h3>
          {isLive && (
            <Badge className="bg-[#ef4444] text-white animate-pulse">
              Live
            </Badge>
          )}
        </div>
        <Button variant="link" className="text-[#3b82f6] p-0 h-auto">
          View All
        </Button>
      </div>

      <ScrollArea className="h-[400px]">
        <div className="space-y-3">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start gap-3 p-3 bg-[#EDF4F3] rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${getActivityColor(
                  activity.type
                )}`}
              >
                {getActivityIcon(activity.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-[#0E274D] truncate">
                  {activity.description}
                </p>
                <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
              </div>
              {activity.amount && (
                <span className="text-sm text-[#10b981]">
                  {activity.amount}
                </span>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
