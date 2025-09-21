import React from "react";

export default function Leaderboard({ leaderboard, highestScore }) {
    // Helper to format positions
    const formatPosition = (index) => {
        if (index === 0) return "1st";
        if (index === 1) return "2nd";
        if (index === 2) return "3rd";
        return `${index + 1}th`;
    };

    const getPositionIcon = (index) => {
        if (index === 0) return "🥇";
        if (index === 1) return "🥈";
        if (index === 2) return "🥉";
        return "🏅";
    };

    const getPositionStyle = (index) => {
        if (index === 0) return "bg-gradient-to-r from-yellow-400 to-yellow-600 text-black";
        if (index === 1) return "bg-gradient-to-r from-gray-300 to-gray-400 text-black";
        if (index === 2) return "bg-gradient-to-r from-orange-400 to-orange-600 text-white";
        return "bg-white/10 text-white";
    };

    return (
        <div className="w-full lg:w-80 backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-4 lg:p-6 shadow-2xl">
            {/* Header */}
            <div className="text-center mb-6">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent flex items-center justify-center gap-3">
                    <span className="text-4xl">🏆</span>
                    <span>Leaderboard</span>
                </h2>
                <div className="w-full h-1 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full mt-2"></div>
            </div>

            {/* Leaderboard List */}
            <div className="space-y-3 mb-6">
                {leaderboard.slice(0, 10).map((player, index) => (
                    <div
                        key={index}
                        className={`backdrop-blur-sm rounded-xl p-4 transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                            index < 3 ? "border-2 border-white/30" : "border border-white/20"
                        }`}
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${getPositionStyle(index)}`}>
                                    {getPositionIcon(index)}
                                </div>
                                <div>
                                    <div className={`font-bold ${index < 3 ? "text-white" : "text-white/90"}`}>
                                        {player.name}
                                    </div>
                                    <div className="text-sm text-white/60">
                                        {formatPosition(index)} place
                                    </div>
                                </div>
                            </div>
                            <div className={`text-2xl font-bold ${index < 3 ? "text-yellow-400" : "text-white"}`}>
                                {player.score}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Highest Score */}
            <div className="text-center">
                <div className="backdrop-blur-sm bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-400/30 rounded-xl p-4">
                    <div className="text-lg font-bold text-white mb-1">Highest Score</div>
                    <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        {highestScore}
                    </div>
                </div>
            </div>
        </div>
    );
}