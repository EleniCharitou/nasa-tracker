export const useFormatters = () => {
  // Format date: "2024-05-20T12:00:00Z" -> "20 May 2024"
  const formatDate = (dateString: string | undefined | null): string => {
    if (!dateString) return "Date unavailable";

    try {
      const date = new Date(dateString);

      if (Number.isNaN(date.getTime())) return "Invalid Date";

      return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    } catch (error) {
      console.error("Date Formatting exception:", error);
      return "Date Format Error";
    }
  };

  const truncateText = (text: string, limit: number): string => {
    if (text.length <= limit) return text;
    return text.substring(0, limit) + "...";
  };

  return {
    formatDate,
    truncateText,
  };
};
