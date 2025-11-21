import { computed, ref } from "vue";
import { defineStore } from "pinia";
import { useI18nStore } from "~/stores/i18n";

export type PeriodType = "Hour" | "Week" | "Month" | "Year";

const HOURS_PER_WEEK = 40;
const WEEKS_PER_MONTH = 4.33;
const WEEKS_PER_YEAR = 52;

export const useCalculatorStore = defineStore("calculator", () => {
  const i18nStore = useI18nStore();
  const incomeAmount = ref<number | null>(null);
  const periodType = ref<PeriodType>("Month");
  const periodValue = ref<number>(1);
  const itemPrice = ref<number | null>(null);
  const monthlyBudget = ref<number | null>(null);

  const hourlyWage = computed(() => {
    if (!incomeAmount.value || !periodValue.value) return 0;

    const amount = incomeAmount.value;
    const pValue = periodValue.value;

    switch (periodType.value) {
      case "Hour":
        return amount / pValue;
      case "Week":
        return amount / (pValue * HOURS_PER_WEEK);
      case "Month":
        return amount / (pValue * WEEKS_PER_MONTH * HOURS_PER_WEEK);
      case "Year":
        return amount / (pValue * WEEKS_PER_YEAR * HOURS_PER_WEEK);
      default:
        return 0;
    }
  });

  const timeToEarn = computed(() => {
    if (!itemPrice.value || !hourlyWage.value) return null;
    const totalHours = itemPrice.value / hourlyWage.value;
    return formatDuration(totalHours);
  });

  const timeToLiveOffFormatted = computed(() => {
    if (!monthlyBudget.value || !itemPrice.value)
      return i18nStore.t("time.notAvailable");
    if (monthlyBudget.value === 0) return i18nStore.t("time.notAvailable");

    const months = itemPrice.value / monthlyBudget.value;
    return formatCalendarMonths(months);
  });

  function formatDuration(totalHours: number): string {
    if (!isFinite(totalHours) || totalHours < 0)
      return `0 ${formatUnit("minute", 0)}`;
    return formatWorkHours(totalHours);
  }

  function formatWorkHours(totalHours: number): string {
    const Y = 2080;
    const M = 173.2;
    const D = 8;

    const years = Math.floor(totalHours / Y);
    let rem = totalHours % Y;

    const months = Math.floor(rem / M);
    rem %= M;

    const days = Math.floor(rem / D);
    rem %= D;

    const hours = Math.floor(rem);
    const minutes = Math.round((rem - hours) * 60);

    const parts = [];
    if (years > 0) parts.push(`${years} ${formatUnit("year", years)}`);
    if (months > 0) parts.push(`${months} ${formatUnit("month", months)}`);
    if (days > 0) parts.push(`${days} ${formatUnit("day", days)}`);
    if (hours > 0) parts.push(`${hours} ${formatUnit("hour", hours)}`);
    if (minutes > 0) parts.push(`${minutes} ${formatUnit("minute", minutes)}`);

    return parts.length > 0 ? parts.join(", ") : `0 ${formatUnit("minute", 0)}`;
  }

  function formatCalendarMonths(totalMonths: number): string {
    const years = Math.floor(totalMonths / 12);
    const remMonthsTotal = totalMonths % 12;

    const months = Math.floor(remMonthsTotal);
    const remMonthsFrac = remMonthsTotal - months;

    const totalDays = remMonthsFrac * 30;
    const days = Math.floor(totalDays);
    const remDaysFrac = totalDays - days;

    const totalHours = remDaysFrac * 24;
    const hours = Math.floor(totalHours);
    const remHoursFrac = totalHours - hours;

    const minutes = Math.round(remHoursFrac * 60);

    const parts = [];
    if (years > 0) parts.push(`${years} ${formatUnit("year", years)}`);
    if (months > 0) parts.push(`${months} ${formatUnit("month", months)}`);
    if (days > 0) parts.push(`${days} ${formatUnit("day", days)}`);
    if (hours > 0) parts.push(`${hours} ${formatUnit("hour", hours)}`);
    if (minutes > 0) parts.push(`${minutes} ${formatUnit("minute", minutes)}`);

    return parts.length > 0 ? parts.join(", ") : `0 ${formatUnit("minute", 0)}`;
  }

  function formatUnit(
    unit: "year" | "month" | "day" | "hour" | "minute",
    value: number
  ) {
    const suffix = value === 1 ? "one" : "other";
    return i18nStore.t(`time.units.${unit}_${suffix}`);
  }

  return {
    incomeAmount,
    periodType,
    periodValue,
    itemPrice,
    monthlyBudget,
    timeToEarn,
    timeToLiveOffFormatted,
  };
});
