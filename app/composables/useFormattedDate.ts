import { format } from "date-fns";
import { dateFnsLocales } from "~/configs/dateLocales";

export const useFormattedDate = () => {
  const { locale } = useI18n();
  const dateLocale = computed(
    () => dateFnsLocales[locale.value] || dateFnsLocales["en"],
  );

  const formattedDate = (date: Date | string, dateFormat: string) => {
    const d = typeof date === "string" ? new Date(date) : date;

    return format(d, dateFormat, { locale: dateLocale.value });
  };

  return { formattedDate };
};
