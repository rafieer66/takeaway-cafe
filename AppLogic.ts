export const TakeTimeEngine = {
  // محاسبه فاکتور نهایی (۱۰۰٪ + ۵٪)
  calculateTotal: (basePrice: number) => {
    const fee = Math.round(basePrice * 0.05);
    return { base: basePrice, platformFee: fee, total: basePrice + fee };
  },

  // بررسی بازه طلایی (T-2 تا T+3)
  isOrderInReadyWindow: (scheduledTime: Date) => {
    const now = new Date().getTime();
    const target = new Date(scheduledTime).getTime();
    const diff = (now - target) / 60000; // تبدیل به دقیقه
    return diff >= -2 && diff <= 3;
  }
}