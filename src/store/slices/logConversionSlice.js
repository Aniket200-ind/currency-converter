//! src/store/slices/logConversionSlice.js

export const createLogConversionSlice = (set, get) => ({
  conversionLog: [],

  logConversion(from, to, sendAmount, receiveAmount) {
    const entry = {
      id: crypto.randomUUID(),
      from,
      to,
      sendAmount,
      receiveAmount,
      rate: get().rate,
      timestamp: new Date().toISOString(),
    };
    set({ conversionLog: [entry, ...get().conversionLog] });
  },

  clearLog() {
    set({ conversionLog: [] });
  },

  deleteLogEntry(id) {
    set({
      conversionLog: get().conversionLog.filter((entry) => entry.id !== id),
    });
  },
});
