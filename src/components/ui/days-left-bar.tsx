import { cn, getDaysLeftBarClass } from "@/utils";

export type DaysLeftStatus = "none" | "expired" | "longTerm" | "normal";

interface DaysLeftBarProps {
  /** 到期进度条状态 */
  status: DaysLeftStatus;
  /** 剩余比例 0~100,满额度 = 一个计费周期 */
  percentage: number;
  /** 旁注文字,如「余 5 天 / 已过期 / 长期」 */
  text: string | null;
  /** 标签前缀(如「到期:」),可选 */
  label?: string;
  /** 进度条高度,默认 h-1.5(细短) */
  h?: string;
  className?: string;
}

/**
 * 到期剩余时间细短进度条。
 * - 外框固定 100% 宽度,所有卡片视觉等长;仅内部填充长度/颜色随剩余比例变化。
 * - 配色与使用率相反:剩余多=绿,<=30%=红。
 * - 已过期显示空的红条;长期显示满的绿条;未设置(none)不渲染进度条本体。
 */
export const DaysLeftBar = ({
  status,
  percentage,
  text,
  label,
  h = "h-1.5",
  className,
}: DaysLeftBarProps) => {
  const clampedValue = Math.max(0, Math.min(100, percentage));

  // 已过期:始终以红色空条表达;其余按比例配色。
  const barColorClass =
    status === "expired" ? "bg-red-600" : getDaysLeftBarClass(clampedValue);

  return (
    <div className={cn("flex flex-col gap-0.5 w-full", className)}>
      <div className="flex items-center justify-between text-xs leading-none">
        {label && (
          <span className="text-secondary-foreground mr-1">{label}</span>
        )}
        {text && (
          <span
            className={cn(
              "text-right",
              status === "expired" && "text-red-600 font-medium"
            )}>
            {text}
          </span>
        )}
      </div>
      {status !== "none" && (
        <div
          className={cn(
            "w-full bg-(--accent-4)/50 dark:bg-(--accent-a5) rounded-full overflow-hidden",
            h
          )}>
          <div
            className={cn(
              "rounded-full transition-all duration-500",
              h,
              barColorClass
            )}
            style={{ width: `${clampedValue}%` }}></div>
        </div>
      )}
    </div>
  );
};
