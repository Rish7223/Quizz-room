import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines and merges Tailwind CSS classes using clsx and tailwind-merge
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Generates a random room code of specified length
 */
export function generateRoomCode(length: number = 6): string {
  const characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let result = "";

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    result += characters.charAt(randomIndex);
  }

  return result;
}

/**
 * Calculates score based on time remaining and max possible points
 */
export function calculateScore(
  timeRemaining: number,
  maxTime: number,
  maxPoints: number
): number {
  // Score is proportional to time remaining, with minimum 50% of max points for correct answers
  const minPoints = maxPoints * 0.5;
  const timeRatio = timeRemaining / maxTime;
  return Math.round(minPoints + (maxPoints - minPoints) * timeRatio);
}

/**
 * Formats time in seconds to MM:SS format
 */
export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs
    .toString()
    .padStart(2, "0")}`;
}
