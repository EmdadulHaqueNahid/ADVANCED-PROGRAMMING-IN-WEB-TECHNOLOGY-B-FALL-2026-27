import { getStrength } from "../validate";

const barStyles = {
  weak: "h-full w-1/3 rounded-full bg-red-500",
  medium: "h-full w-2/3 rounded-full bg-yellow-400",
  strong: "h-full w-full rounded-full bg-green-500",
};

const textStyles = {
  weak: "mt-1 text-xs text-red-600",
  medium: "mt-1 text-xs text-yellow-600",
  strong: "mt-1 text-xs text-green-600",
};

export default function StrengthMeter({ password }: { password: string }) {
  if (password === "") return null;

  const strength = getStrength(password);

  return (
    <div className="mt-2">
      <div className="h-2 w-full rounded-full bg-gray-200">
        <div className={barStyles[strength]} />
      </div>
      <p className={textStyles[strength]}>Strength: {strength}</p>
    </div>
  );
}